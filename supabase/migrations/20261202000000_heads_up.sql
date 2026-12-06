-- Heads-up push (#128): claim_due_notifications() gets a third branch, and the check runs every minute.
-- The first two branches are the same as 20261109000000_nudge_gap.sql.
-- Heads-up: a block of today's Day plan (weekday block on a Plan day, minus skips, plus one-date blocks)
-- whose start is within heads_up_minutes ahead of the user's local now. The window ends at the start,
-- so a block added later gets none. Quiet hours are ignored on purpose. about = '<block id>/<local date>'.
create or replace function public.claim_due_notifications(p_now timestamptz default now())
returns setof public.notifications_sent
language sql security definer set search_path = '' as $$
  with due as (
    select s.user_id,
           'review_reminder'::public.notification_kind as kind,
           date_trunc('week', l.local)::date::text as about
    from public.settings s
    cross join lateral (select p_now at time zone s.time_zone as local) l
    where s.time_zone is not null
      and extract(isodow from l.local) = 7
      and l.local::time >= time '19:00'
    union all
    select s.user_id,
           'nudge'::public.notification_kind,
           to_char(g.gap_start at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"+00:00"')
    from public.settings s
    cross join lateral (select p_now at time zone s.time_zone as local) l
    cross join lateral (select max(e.ended_at) as gap_start from public.entries e where e.user_id = s.user_id) g
    where s.time_zone is not null
      and g.gap_start is not null
      and g.gap_start <= p_now - make_interval(hours => s.nudge_gap_hours)
      and exists (select 1 from public.push_subscriptions p where p.user_id = s.user_id)
      and not (case
        when s.quiet_start > s.quiet_end then l.local::time >= s.quiet_start or l.local::time < s.quiet_end
        else l.local::time >= s.quiet_start and l.local::time < s.quiet_end
      end)
    union all
    select s.user_id,
           'heads_up'::public.notification_kind,
           b.id::text || '/' || l.local::date::text
    from public.settings s
    cross join lateral (select p_now at time zone s.time_zone as local) l
    join public.plan_blocks b on b.user_id = s.user_id
    where s.time_zone is not null
      and s.heads_up_minutes > 0
      and exists (select 1 from public.push_subscriptions p where p.user_id = s.user_id)
      and (
        b.on_date = l.local::date
        or (b.weekday = extract(isodow from l.local)
            and extract(isodow from l.local)::smallint = any (s.plan_weekdays)
            and not exists (select 1 from public.plan_skips k where k.block_id = b.id and k.on_date = l.local::date))
      )
      and l.local >= l.local::date + b.starts - make_interval(mins => s.heads_up_minutes)
      and l.local < l.local::date + b.starts
  )
  insert into public.notifications_sent (user_id, kind, about, sent_at)
  select d.user_id, d.kind, d.about, p_now from due d
  on conflict do nothing
  returning *;
$$;

revoke execute on function public.claim_due_notifications(timestamptz) from public, anon, authenticated;
grant execute on function public.claim_due_notifications(timestamptz) to service_role;

-- Every minute, so a 5-minute heads-up isn't up to 5 minutes late. Scheduling by name replaces the job.
select cron.schedule('notification-check', '* * * * *', $$select public.post_job('send_notifications_url')$$);
