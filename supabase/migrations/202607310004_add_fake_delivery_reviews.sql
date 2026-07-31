create table public.fake_delivery_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  store_id text not null check (char_length(store_id) between 1 and 50),
  store_name text not null check (char_length(store_name) between 1 and 40),
  food_id text not null check (char_length(food_id) between 1 and 50),
  food_label text not null check (char_length(food_label) between 1 and 30),
  reason text not null check (char_length(reason) between 1 and 180),
  nickname text not null check (char_length(nickname) between 1 and 30),
  created_at timestamptz not null default now()
);

create index fake_delivery_reviews_created_at_idx
  on public.fake_delivery_reviews (created_at desc);

alter table public.fake_delivery_reviews enable row level security;

create policy "Everyone can read fake delivery reviews"
on public.fake_delivery_reviews for select
to anon, authenticated
using (true);

create policy "Users can publish their own fake delivery reviews"
on public.fake_delivery_reviews for insert
to authenticated
with check ((select auth.uid()) = user_id);

grant select on public.fake_delivery_reviews to anon, authenticated;
grant insert on public.fake_delivery_reviews to authenticated;

create table public.fake_delivery_review_reactions (
  review_id uuid not null references public.fake_delivery_reviews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (review_id, user_id)
);

create index fake_delivery_review_reactions_review_idx
  on public.fake_delivery_review_reactions (review_id);

alter table public.fake_delivery_review_reactions enable row level security;

create policy "Everyone can read fake delivery reactions"
on public.fake_delivery_review_reactions for select
to anon, authenticated
using (true);

create policy "Users can add their own fake delivery reactions"
on public.fake_delivery_review_reactions for insert
to authenticated
with check ((select auth.uid()) = user_id);

grant select on public.fake_delivery_review_reactions to anon, authenticated;
grant insert on public.fake_delivery_review_reactions to authenticated;

create table public.fake_delivery_review_reports (
  review_id uuid not null references public.fake_delivery_reviews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (reason in ('personal_info', 'harassment', 'hate', 'spam', 'other')),
  created_at timestamptz not null default now(),
  primary key (review_id, user_id)
);

create index fake_delivery_review_reports_review_idx
  on public.fake_delivery_review_reports (review_id);

alter table public.fake_delivery_review_reports enable row level security;

create policy "Authenticated users can read fake delivery report counts"
on public.fake_delivery_review_reports for select
to authenticated
using (true);

create policy "Users can report fake delivery reviews once"
on public.fake_delivery_review_reports for insert
to authenticated
with check ((select auth.uid()) = user_id);

grant select, insert on public.fake_delivery_review_reports to authenticated;
