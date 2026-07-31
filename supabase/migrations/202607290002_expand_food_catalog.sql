alter table public.craving_sessions
  drop constraint if exists craving_sessions_food_id_check;

alter table public.craving_sessions
  add constraint craving_sessions_food_id_format_check
  check (food_id ~ '^[a-z0-9_-]{1,50}$');
