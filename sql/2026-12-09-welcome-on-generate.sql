/*
  Welcome credits on first use, not on signup
  2026-12-09

  WHY

  492 accounts were holding 29,789 credits and roughly 86 percent of signups
  never generate anything, so most of that balance belonged to people who were
  never going to touch it. Worse, the spam waves of 2026-12-08 each walked away
  with 60 credits a head simply for existing. Granting at the moment somebody
  opens the generator costs the same for every real user and nothing at all for
  everyone else.

  THREE PARTS, AND THE ORDER MATTERS

  1. Every existing account gets a welcome row written into credit_transactions.
     They already have their credits; this records that the grant happened, so
     the new route can never give them a second 60. This is the part that makes
     the rest safe, and it has to run BEFORE the route is deployed.
  2. A partial unique index, so one account can hold exactly one welcome grant
     however many times anything asks for it. add_credits only dedupes on
     stripe_session_id, which a welcome grant does not have, so without this
     index a retry would grant twice.
  3. The column default drops to 0, so new signups arrive with nothing.

  NOBODY LOSES CREDITS. No balance is changed by this file.

  Safe to run twice. The backfill skips accounts that already have a row.
*/

-- 1. Record the grant that existing accounts have already had.
insert into public.credit_transactions (user_id, amount, reason, created_at)
select p.id, 60, 'welcome', now()
from public.profiles p
where not exists (
  select 1 from public.credit_transactions t
   where t.user_id = p.id and t.reason = 'welcome'
);

-- 2. One welcome grant per account, enforced by the index rather than by code.
create unique index if not exists credit_transactions_one_welcome
  on public.credit_transactions (user_id)
  where reason = 'welcome';

-- 3. New accounts start empty.
alter table public.profiles alter column credits set default 0;

select
  (select count(*) from public.credit_transactions where reason = 'welcome') as accounts_marked_granted,
  (select count(*) from public.profiles)                                     as accounts_total,
  (select column_default from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles'
      and column_name = 'credits')                                           as new_signup_default,
  (select coalesce(sum(credits), 0) from public.profiles)                    as credits_outstanding_unchanged;
