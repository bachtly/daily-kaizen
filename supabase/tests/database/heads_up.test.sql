begin;
create extension if not exists pgtap with schema extensions;
select plan(11);

insert into auth.users (id) values ('00000000-0000-0000-0000-0000000000a1');
select seed_account('00000000-0000-0000-0000-0000000000a1');
update settings set time_zone = 'UTC', heads_up_minutes = 10;
insert into push_subscriptions (user_id, endpoint, p256dh, auth) values
  ('00000000-0000-0000-0000-0000000000a1', 'https://push/a1', 'k', 'a');

-- 2026-11-30 is a Monday. b1: every Monday 09:00 block; b2: Only 2026-12-01 10:00.
insert into plan_blocks (id, user_id, text, starts, ends, weekday, on_date) values
  ('00000000-0000-0000-0000-00000000b001', '00000000-0000-0000-0000-0000000000a1', 'Deep', '09:00', '11:00', 1, null),
  ('00000000-0000-0000-0000-00000000b002', '00000000-0000-0000-0000-0000000000a1', 'One-off', '10:00', '11:00', null, '2026-12-01');

-- AC6: N = 10, block at 09:00
select is_empty($$select * from claim_due_notifications('2026-11-30 08:49+00')$$, '08:49: too early');
select results_eq($$select kind::text, about from claim_due_notifications('2026-11-30 08:50+00')$$,
  $$values ('heads_up', '00000000-0000-0000-0000-00000000b001/2026-11-30')$$, '08:50: heads-up');
-- AC7
select is_empty($$select * from claim_due_notifications('2026-11-30 08:55+00')$$, 'second call claims nothing');
delete from notifications_sent;
select results_eq($$select count(*)::int from claim_due_notifications('2026-11-30 08:59+00')$$, $$values (1)$$, '08:59: still in the window');
delete from notifications_sent;
select is_empty($$select * from claim_due_notifications('2026-11-30 09:00+00')$$, '09:00: block started, no push (AC8)');

-- Quiet hours are ignored
update settings set quiet_start = '08:00', quiet_end = '10:00';
select results_eq($$select count(*)::int from claim_due_notifications('2026-11-30 08:50+00')$$, $$values (1)$$, 'inside Quiet hours still pushes');
delete from notifications_sent;

-- AC9: Off
update settings set heads_up_minutes = 0;
select is_empty($$select * from claim_due_notifications('2026-11-30 08:55+00')$$, 'Off sends nothing');
update settings set heads_up_minutes = 10;

-- A skipped date
insert into plan_skips (user_id, block_id, on_date) values
  ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-00000000b001', '2026-11-30');
select is_empty($$select * from claim_due_notifications('2026-11-30 08:55+00')$$, 'skipped date sends nothing');

-- A one-date block
select results_eq($$select about from claim_due_notifications('2026-12-01 09:55+00')$$,
  $$values ('00000000-0000-0000-0000-00000000b002/2026-12-01')$$, 'one-date block');

-- DST: Europe/Berlin springs forward 2027-03-28 (Sunday) at 02:00; make Sunday a Plan day and plan 03:30.
update settings set time_zone = 'Europe/Berlin', plan_weekdays = '{1,2,3,4,5,7}';
insert into plan_blocks (id, user_id, text, starts, ends, weekday) values
  ('00000000-0000-0000-0000-00000000b003', '00000000-0000-0000-0000-0000000000a1', 'Early', '03:30', '04:00', 7);
select results_eq($$select about from claim_due_notifications('2027-03-28 01:20+00')$$,
  $$values ('00000000-0000-0000-0000-00000000b003/2027-03-28')$$, 'DST day: 03:20 local (01:20 UTC) is 10 min before 03:30');

select * from finish();
rollback;
