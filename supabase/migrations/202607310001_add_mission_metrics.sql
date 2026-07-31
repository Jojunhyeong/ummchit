alter table public.craving_sessions
  drop constraint if exists craving_sessions_intervention_seconds_check;

alter table public.craving_sessions
  add constraint craving_sessions_intervention_seconds_check
  check (intervention_seconds between 0 and 21600);

alter table public.craving_sessions
  add column if not exists mission_rounds smallint not null default 0
  check (mission_rounds between 0 and 99);
