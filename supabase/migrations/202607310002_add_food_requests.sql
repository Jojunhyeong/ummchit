create table public.food_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  food_name text not null check (char_length(food_name) between 1 and 30),
  status text not null default 'pending'
    check (status in ('pending', 'added', 'dismissed')),
  reviewer_note text check (
    reviewer_note is null or char_length(reviewer_note) <= 240
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index food_requests_status_created_at_idx
  on public.food_requests (status, created_at desc);

create trigger food_requests_set_updated_at
before update on public.food_requests
for each row execute function public.set_updated_at();

alter table public.food_requests enable row level security;

create policy "Users can submit food requests"
on public.food_requests for insert
to authenticated
with check ((select auth.uid()) = user_id and status = 'pending');

create policy "Users can read their own food requests"
on public.food_requests for select
to authenticated
using ((select auth.uid()) = user_id);

revoke all on public.food_requests from anon;
grant select, insert on public.food_requests to authenticated;

-- 상태 점수를 받지 않는 세션은 0으로 저장한다.
alter table public.craving_sessions
  drop constraint if exists craving_sessions_hunger_before_check;

alter table public.craving_sessions
  add constraint craving_sessions_hunger_before_check
  check (hunger_before between 0 and 10);

alter table public.craving_sessions
  drop constraint if exists craving_sessions_craving_before_check;

alter table public.craving_sessions
  add constraint craving_sessions_craving_before_check
  check (craving_before between 0 and 10);
