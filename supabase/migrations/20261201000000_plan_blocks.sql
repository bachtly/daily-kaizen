-- Plan your day (#128): plan_blocks, plan_skips, two settings columns, the heads_up notification kind
-- and the edit/delete RPCs with a scope ('day' = only this date, 'every' = every such weekday).
-- The heads_up claim branch and the every-minute cron come in a later migration.

-- Only the value here: a new enum value cannot be used in the transaction that adds it.
alter type public.notification_kind add value if not exists 'heads_up';

create table public.plan_blocks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  text text not null,
  starts time not null,
  ends time not null,
  weekday smallint,
  on_date date,
  created_at timestamptz not null default now(),
  constraint plan_text_empty check (btrim(text) <> ''),
  constraint plan_end_not_after_start check (ends > starts),
  constraint plan_weekday_range check (weekday is null or weekday between 1 and 7),
  constraint plan_weekday_xor_date check ((weekday is null) <> (on_date is null))
);
create index plan_blocks_user_weekday_idx on public.plan_blocks (user_id, weekday);
create index plan_blocks_user_date_idx on public.plan_blocks (user_id, on_date);

-- A weekly block hidden on one date.
create table public.plan_skips (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  block_id uuid not null references public.plan_blocks (id) on delete cascade,
  on_date date not null,
  primary key (block_id, on_date)
);
create index plan_skips_user_idx on public.plan_skips (user_id);

alter table public.plan_blocks enable row level security;
alter table public.plan_skips enable row level security;

-- Blocks: the phone reads, adds, edits and deletes its own. Skips are written by the RPCs only.
grant select, delete on public.plan_blocks to authenticated;
grant insert (id, text, starts, ends, weekday, on_date) on public.plan_blocks to authenticated;
grant update (text, starts, ends) on public.plan_blocks to authenticated;
grant select on public.plan_skips to authenticated;

create policy plan_blocks_select on public.plan_blocks for select to authenticated using (user_id = auth.uid());
create policy plan_blocks_insert on public.plan_blocks for insert to authenticated with check (user_id = auth.uid());
create policy plan_blocks_update on public.plan_blocks for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy plan_blocks_delete on public.plan_blocks for delete to authenticated using (user_id = auth.uid());
create policy plan_skips_select on public.plan_skips for select to authenticated using (user_id = auth.uid());

-- Settings: Plan days (ISO weekdays, Mon-Fri by default) and the heads-up lead time (0 = Off).
alter table public.settings
  add column plan_weekdays smallint[] not null default '{1,2,3,4,5}',
  add column heads_up_minutes smallint not null default 10,
  add constraint plan_weekdays_invalid check (plan_weekdays <@ array[1,2,3,4,5,6,7]::smallint[]),
  add constraint heads_up_out_of_range check (heads_up_minutes in (0, 5, 10, 15, 30));

grant update (plan_weekdays, heads_up_minutes) on public.settings to authenticated;

-- Edit a block. 'every': change the block itself. 'day' on a weekly block: hide it on p_date and add a
-- one-date copy with the new values, in one transaction. A one-date block is changed in place.
-- Raises plan_day_off when the weekday being changed is not one of the Plan days.
create function public.edit_plan_block(
  p_id uuid, p_date date, p_text text, p_starts time, p_ends time, p_scope text
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  b public.plan_blocks;
  v_days smallint[];
  v_new public.plan_blocks;
begin
  if p_scope is null or p_scope not in ('day', 'every') then
    raise exception 'plan_scope_invalid';
  end if;
  select * into b from public.plan_blocks x where x.id = p_id and x.user_id = uid for update;
  if not found then
    raise exception 'plan_block_not_found';
  end if;
  select s.plan_weekdays into v_days from public.settings s where s.user_id = uid;
  v_days := coalesce(v_days, '{1,2,3,4,5}');

  if b.weekday is not null and p_scope = 'day' then
    if extract(isodow from p_date)::smallint <> b.weekday or not (b.weekday = any (v_days)) then
      raise exception 'plan_day_off';
    end if;
    insert into public.plan_skips (user_id, block_id, on_date) values (uid, p_id, p_date)
      on conflict do nothing;
    insert into public.plan_blocks (user_id, text, starts, ends, on_date)
      values (uid, p_text, p_starts, p_ends, p_date)
      returning * into v_new;
  else
    if not (coalesce(b.weekday, extract(isodow from b.on_date)::smallint) = any (v_days)) then
      raise exception 'plan_day_off';
    end if;
    update public.plan_blocks x set text = p_text, starts = p_starts, ends = p_ends
      where x.id = p_id and x.user_id = uid
      returning * into v_new;
  end if;

  return jsonb_build_object('block', jsonb_build_object(
    'id', v_new.id, 'text', v_new.text, 'starts', v_new.starts, 'ends', v_new.ends,
    'weekday', v_new.weekday, 'on_date', v_new.on_date));
end $$;

-- Delete a block. 'every' (or a one-date block): delete it, its skips go with it. 'day' on a weekly
-- block: hide it on p_date only. Deleting is allowed on a day that is no longer a Plan day.
create function public.delete_plan_block(p_id uuid, p_date date, p_scope text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  b public.plan_blocks;
begin
  if p_scope is null or p_scope not in ('day', 'every') then
    raise exception 'plan_scope_invalid';
  end if;
  select * into b from public.plan_blocks x where x.id = p_id and x.user_id = uid for update;
  if not found then
    raise exception 'plan_block_not_found';
  end if;

  if b.weekday is not null and p_scope = 'day' then
    if extract(isodow from p_date)::smallint <> b.weekday then
      raise exception 'plan_day_off';
    end if;
    insert into public.plan_skips (user_id, block_id, on_date) values (uid, p_id, p_date)
      on conflict do nothing;
  else
    delete from public.plan_blocks x where x.id = p_id and x.user_id = uid;
  end if;
end $$;

revoke execute on function public.edit_plan_block(uuid, date, text, time, time, text) from public, anon;
revoke execute on function public.delete_plan_block(uuid, date, text) from public, anon;
grant execute on function public.edit_plan_block(uuid, date, text, time, time, text) to authenticated;
grant execute on function public.delete_plan_block(uuid, date, text) to authenticated;
