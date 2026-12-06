begin;
create extension if not exists pgtap with schema extensions;
select plan(36);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-0000000000a1'), ('00000000-0000-0000-0000-0000000000a2');
select seed_account('00000000-0000-0000-0000-0000000000a1');
select seed_account('00000000-0000-0000-0000-0000000000a2');

-- Fixtures as postgres. 2026-11-30 is a Monday.
-- a1: b1 Mon Standup, b2 Mon Deep, b3 Sat Run, b5 Tue Review. a2: b4 Mon Theirs.
insert into plan_blocks (id, user_id, text, starts, ends, weekday) values
  ('00000000-0000-0000-0000-00000000b001', '00000000-0000-0000-0000-0000000000a1', 'Standup', '09:00', '09:15', 1),
  ('00000000-0000-0000-0000-00000000b002', '00000000-0000-0000-0000-0000000000a1', 'Deep', '10:00', '12:00', 1),
  ('00000000-0000-0000-0000-00000000b003', '00000000-0000-0000-0000-0000000000a1', 'Run', '08:00', '09:00', 6),
  ('00000000-0000-0000-0000-00000000b004', '00000000-0000-0000-0000-0000000000a2', 'Theirs', '09:00', '10:00', 1),
  ('00000000-0000-0000-0000-00000000b005', '00000000-0000-0000-0000-0000000000a1', 'Review', '14:00', '15:00', 2);

-- checks (as postgres)
select throws_ok($$insert into plan_blocks (user_id, text, starts, ends, weekday) values ('00000000-0000-0000-0000-0000000000a1', '  ', '09:00', '10:00', 1)$$,
  '23514', 'new row for relation "plan_blocks" violates check constraint "plan_text_empty"', 'empty text');
select throws_ok($$insert into plan_blocks (user_id, text, starts, ends, weekday) values ('00000000-0000-0000-0000-0000000000a1', 'x', '10:00', '10:00', 1)$$,
  '23514', 'new row for relation "plan_blocks" violates check constraint "plan_end_not_after_start"', 'end not after start');
select throws_ok($$insert into plan_blocks (user_id, text, starts, ends) values ('00000000-0000-0000-0000-0000000000a1', 'x', '09:00', '10:00')$$,
  '23514', 'new row for relation "plan_blocks" violates check constraint "plan_weekday_xor_date"', 'neither weekday nor date');
select throws_ok($$insert into plan_blocks (user_id, text, starts, ends, weekday, on_date) values ('00000000-0000-0000-0000-0000000000a1', 'x', '09:00', '10:00', 1, '2026-11-30')$$,
  '23514', 'new row for relation "plan_blocks" violates check constraint "plan_weekday_xor_date"', 'both weekday and date');
select throws_ok($$insert into plan_blocks (user_id, text, starts, ends, weekday) values ('00000000-0000-0000-0000-0000000000a1', 'x', '09:00', '10:00', 8)$$,
  '23514', 'new row for relation "plan_blocks" violates check constraint "plan_weekday_range"', 'weekday 8');

-- settings defaults and checks
select is((select plan_weekdays from settings where user_id = '00000000-0000-0000-0000-0000000000a1'), '{1,2,3,4,5}'::smallint[], 'Plan days default to Mon-Fri');
select is((select heads_up_minutes from settings where user_id = '00000000-0000-0000-0000-0000000000a1'), 10::smallint, 'heads-up defaults to 10');
select throws_ok($$update settings set heads_up_minutes = 7 where user_id = '00000000-0000-0000-0000-0000000000a1'$$,
  '23514', 'new row for relation "settings" violates check constraint "heads_up_out_of_range"', 'heads-up 7 refused');
select throws_ok($$update settings set plan_weekdays = '{1,8}' where user_id = '00000000-0000-0000-0000-0000000000a1'$$,
  '23514', 'new row for relation "settings" violates check constraint "plan_weekdays_invalid"', 'weekday 8 refused');

-- anon cannot execute
set local role anon;
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b001', '2026-11-30', 'x', '09:00', '10:00', 'day')$$, '42501', null, 'anon cannot edit');
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);

-- RLS
select is((select count(*) from plan_blocks), 4::bigint, 'a1 sees only own blocks');
select is((select count(*) from plan_blocks where user_id = '00000000-0000-0000-0000-0000000000a2'), 0::bigint, 'a2 blocks are invisible');
select lives_ok($$insert into plan_blocks (id, text, starts, ends, on_date) values ('00000000-0000-0000-0000-00000000b006', 'Dentist', '15:00', '16:00', '2026-12-01')$$, 'a1 adds a one-date block');
select throws_ok($$insert into plan_blocks (id, user_id, text, starts, ends, weekday) values ('00000000-0000-0000-0000-00000000b007', '00000000-0000-0000-0000-0000000000a2', 'x', '09:00', '10:00', 1)$$,
  '42501', null, 'a1 cannot add a block for a2');
select is((with u as (update plan_blocks set text = 'x' where id = '00000000-0000-0000-0000-00000000b004' returning 1) select count(*) from u), 0::bigint, 'a1 cannot update a2 block');

-- edit, only this day (AC3)
select is((select edit_plan_block('00000000-0000-0000-0000-00000000b001', '2026-11-30', 'Standup moved', '09:30', '09:45', 'day') -> 'block' ->> 'on_date'),
  '2026-11-30', 'day edit returns a one-date block');
select is((select text from plan_blocks where id = '00000000-0000-0000-0000-00000000b001'), 'Standup', 'weekly block is unchanged');
select is((select count(*) from plan_skips where block_id = '00000000-0000-0000-0000-00000000b001' and on_date = '2026-11-30'), 1::bigint, 'that Monday is skipped');
select is((select count(*) from plan_skips where block_id = '00000000-0000-0000-0000-00000000b001' and on_date = '2026-12-07'), 0::bigint, 'next Monday is not skipped');
select is((select count(*) from plan_blocks where on_date = '2026-11-30' and text = 'Standup moved' and starts = '09:30'), 1::bigint, 'one-date copy has the new values');

-- edit, every
select lives_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b002', '2026-11-30', 'Deep work', '10:00', '12:30', 'every')$$, 'every edit');
select is((select text || ends::text from plan_blocks where id = '00000000-0000-0000-0000-00000000b002'), 'Deep work12:30:00', 'weekly block changed');

-- delete, only this day (AC4)
select lives_ok($$select delete_plan_block('00000000-0000-0000-0000-00000000b002', '2026-11-30', 'day')$$, 'day delete');
select is((select count(*) from plan_skips where block_id = '00000000-0000-0000-0000-00000000b002' and on_date = '2026-11-30'), 1::bigint, 'that date is hidden');
select is((select count(*) from plan_blocks where id = '00000000-0000-0000-0000-00000000b002'), 1::bigint, 'the weekly block stays');

-- plan_day_off and not found
select throws_ok($$select delete_plan_block('00000000-0000-0000-0000-00000000b002', '2026-12-01', 'day')$$, 'P0001', 'plan_day_off', 'delete on the wrong weekday');
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b003', '2026-12-05', 'Run', '08:00', '09:00', 'every')$$, 'P0001', 'plan_day_off', 'Saturday is not a Plan day');
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b005', '2026-11-30', 'Review', '14:00', '15:00', 'day')$$, 'P0001', 'plan_day_off', 'date is not a Tuesday');
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b004', '2026-11-30', 'x', '09:00', '10:00', 'every')$$, 'P0001', 'plan_block_not_found', 'a2 block looks missing');
select throws_ok($$select delete_plan_block('00000000-0000-0000-0000-00000000b004', '2026-11-30', 'every')$$, 'P0001', 'plan_block_not_found', 'a2 block cannot be deleted');
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b005', '2026-12-01', ' ', '14:00', '15:00', 'every')$$, '23514', null, 'empty text through the RPC');
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b005', '2026-12-01', 'Review', '15:00', '14:00', 'every')$$, '23514', null, 'end before start through the RPC');
select throws_ok($$select edit_plan_block('00000000-0000-0000-0000-00000000b005', '2026-12-01', 'Review', '14:00', '15:00', 'week')$$, 'P0001', 'plan_scope_invalid', 'unknown scope');

-- delete, every: the block and its skips go
select lives_ok($$select delete_plan_block('00000000-0000-0000-0000-00000000b002', '2026-11-30', 'every')$$, 'every delete');
select is((select count(*) from plan_blocks where id = '00000000-0000-0000-0000-00000000b002') + (select count(*) from plan_skips where block_id = '00000000-0000-0000-0000-00000000b002'), 0::bigint, 'block and skips are gone');

-- a one-date block is deleted outright
select lives_ok($$select delete_plan_block('00000000-0000-0000-0000-00000000b006', '2026-12-01', 'day')$$, 'delete one-date block');

select * from finish();
rollback;
