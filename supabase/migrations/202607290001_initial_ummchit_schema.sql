-- 음칫 MVP schema
-- Eating is never modeled as a failed outcome. All outcome values are neutral.

create extension if not exists pgcrypto;

create type public.craving_outcome as enum ('eat', 'passed', 'unsure');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  timezone text not null default 'Asia/Seoul',
  locale text not null default 'ko-KR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  quiet_mode boolean not null default false,
  reduced_motion boolean not null default false,
  haptics_enabled boolean not null default true,
  sound_enabled boolean not null default false,
  scale_mode text not null default 'five_step'
    check (scale_mode in ('five_step', 'ten_step')),
  reminder_enabled boolean not null default false,
  reminder_time time,
  disabled_filters text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.craving_sessions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  food_id text not null
    check (food_id in (
      'chicken',
      'tteokbokki',
      'pizza',
      'ramyeon',
      'burger',
      'dessert',
      'snack',
      'icecream',
      'other'
    )),
  food_label text not null check (char_length(food_label) between 1 and 30),
  hunger_before smallint not null check (hunger_before between 1 and 10),
  craving_before smallint not null check (craving_before between 1 and 10),
  hunger_after smallint check (hunger_after between 1 and 10),
  craving_after smallint check (craving_after between 1 and 10),
  context text check (
    context is null or context in (
      '스트레스',
      '심심함',
      '습관',
      '피곤함',
      '잘 모르겠음'
    )
  ),
  outcome public.craving_outcome not null,
  intervention_seconds smallint not null default 0
    check (intervention_seconds between 0 and 90),
  distortion_preset text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, client_id),
  check (
    (hunger_after is null and craving_after is null)
    or
    (hunger_after is not null and craving_after is not null)
  )
);

create index craving_sessions_user_created_at_idx
  on public.craving_sessions (user_id, created_at desc);

create table public.intervention_cards (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 80),
  body text not null check (char_length(body) between 1 and 240),
  action_type text not null
    check (action_type in ('water', 'breath', 'walk', 'brush', 'notice')),
  context_tags text[] not null default '{}',
  weight smallint not null default 10 check (weight between 1 and 100),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.intervention_cards (title, body, action_type, context_tags)
values
  (
    '물 한 컵을 천천히',
    '차갑거나 미지근한 물을 몇 모금 마시며 몸의 느낌을 살펴보세요.',
    'water',
    array['스트레스', '습관']
  ),
  (
    '창문 쪽으로 다섯 걸음',
    '잠깐 다른 공기를 느껴보세요. 돌아와도 먹고 싶다면 먹어도 괜찮아요.',
    'walk',
    array['심심함', '피곤함']
  ),
  (
    '감정에 이름 붙이기',
    '지금 마음이 피곤한지, 답답한지, 심심한지 조용히 확인해보세요.',
    'notice',
    array['스트레스', '잘 모르겠음']
  );

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger preferences_set_updated_at
before update on public.user_preferences
for each row execute function public.set_updated_at();

create trigger craving_sessions_set_updated_at
before update on public.craving_sessions
for each row execute function public.set_updated_at();

create trigger intervention_cards_set_updated_at
before update on public.intervention_cards
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id);

  insert into public.user_preferences (user_id)
  values (new.id);

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.craving_sessions enable row level security;
alter table public.intervention_cards enable row level security;

create policy "Users can read their own profile"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

create policy "Users can update their own profile"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "Users can read their own preferences"
on public.user_preferences for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can update their own preferences"
on public.user_preferences for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can read their own sessions"
on public.craving_sessions for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can insert their own sessions"
on public.craving_sessions for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own sessions"
on public.craving_sessions for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own sessions"
on public.craving_sessions for delete
to authenticated
using ((select auth.uid()) = user_id);

create policy "Everyone can read active intervention cards"
on public.intervention_cards for select
to anon, authenticated
using (is_active = true);

revoke all on public.profiles from anon;
revoke all on public.user_preferences from anon;
revoke all on public.craving_sessions from anon;

grant select, update on public.profiles to authenticated;
grant select, update on public.user_preferences to authenticated;
grant select, insert, update, delete on public.craving_sessions to authenticated;
grant select on public.intervention_cards to anon, authenticated;
