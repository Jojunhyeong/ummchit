alter table public.craving_sessions
  add column if not exists order_amount integer
    check (order_amount between 0 and 10000000),
  add column if not exists avoided_amount integer
    check (avoided_amount between 0 and 10000000);

comment on column public.craving_sessions.order_amount is
  'User-entered actual order amount when outcome is eat.';

comment on column public.craving_sessions.avoided_amount is
  'App example price recorded when outcome is passed; an estimate, not verified savings.';
