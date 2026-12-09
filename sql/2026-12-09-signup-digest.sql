/*
  signup_digest — RevaultAI
  2026-12-09

  WHAT THIS IS
  One function that answers the morning's questions in a single call, so
  api/daily-digest.js does no arithmetic of its own. The definitions of
  "activated" and "a domain we have not seen before" live here, next to the
  hand-run versions in sql/signup-health.sql, rather than drifting apart in
  JavaScript.

  WHY IT EXISTS
  Signup notifications are one email per account. That works at ten a day. At
  a hundred a day you finish reading and know every address and nothing about
  the wave. This replaces them with one email that answers: is the number up,
  did anybody pay, did anybody generate, and is it real.

  READ-ONLY. Nothing here writes a row.

  HOW TO RUN IT
  Paste the whole thing into the Supabase SQL editor at once. There is no temp
  table in this one, so unlike the blocklist migration it does not need to be
  split into pieces.

  Deliberately no dollar signs anywhere inside the function body. The Supabase
  editor's parser treats one as the start of a dollar-quoted string and then
  reports the whole function as unterminated, which cost us a round trip on
  2026-12-08. The domain is taken with reverse/split_part/reverse rather than
  a regex end-anchor for exactly that reason.

  VERIFY AFTER RUNNING
      select public.signup_digest();
  You should get one JSON object back. On a quiet day most of the numbers are
  zero and the arrays are empty, which is correct, not a failure.
*/

create or replace function public.signup_digest()
returns jsonb
language plpgsql
security definer
set search_path = public
as $fn$
declare
  since  timestamptz := now() - interval '24 hours';
  result jsonb;
begin
  with recent as (
    select
      u.id,
      u.confirmed_at,
      lower(reverse(split_part(reverse(coalesce(u.email, '')), '@', 1))) as domain
    from auth.users u
    where u.created_at > since
  ),
  -- Anyone who has ever generated. Used to decide whether a new account did
  -- anything at all, which is the single best signal that a wave is people
  -- rather than a script: a script that wanted the welcome credits would have
  -- spent them.
  ever_generated as (
    select distinct g.user_id from public.generations g where g.user_id is not null
  ),
  -- Domains with no account older than the window. A familiar domain
  -- reappearing is not news; a new one with a double-digit count is.
  seen_before as (
    select distinct lower(reverse(split_part(reverse(coalesce(u.email, '')), '@', 1))) as domain
    from auth.users u
    where u.created_at <= since
  ),
  -- Gmail ignores dots in the local part and everything after a plus sign, so
  -- these three are one mailbox: j.smith@, js.mith@, jsmith+3@. Across all
  -- time rather than the window, because the accounts of one farmer arrive
  -- over days, not hours.
  aliases as (
    select
      lower(split_part(replace(split_part(u.email, '@', 1), '.', ''), '+', 1)) as inbox,
      count(*) as accounts
    from auth.users u
    where lower(reverse(split_part(reverse(coalesce(u.email, '')), '@', 1)))
          in ('gmail.com', 'googlemail.com')
    group by 1
    having count(*) > 1
  )
  select jsonb_build_object(
    'signups',       (select count(*) from recent),
    'confirmed',     (select count(*) from recent where confirmed_at is not null),
    'pct_confirmed', (select coalesce(round(100.0 * count(*) filter (where confirmed_at is not null)
                                            / nullif(count(*), 0), 0), 0) from recent),
    'activated',     (select count(*) from recent r where r.id in (select user_id from ever_generated)),
    'pct_activated', (select coalesce(round(100.0 * count(*) filter (where r.id in (select user_id from ever_generated))
                                            / nullif(count(*), 0), 0), 0) from recent r),

    -- Every generation in the window, by anybody, not just new accounts. This
    -- is the fal burn, and the reason it is here is that an account running
    -- dry overnight is what took the site down on 2026-12-08.
    'credits_spent', (select coalesce(sum(g.credits_spent), 0)
                        from public.generations g where g.created_at > since),

    'purchases',     (select count(*) from public.credit_transactions t
                       where t.created_at > since and t.reason = 'purchase'),
    'credits_sold',  (select coalesce(sum(t.amount), 0) from public.credit_transactions t
                       where t.created_at > since and t.reason = 'purchase'),

    'top_domains',   (select coalesce(jsonb_agg(x order by x.accounts desc), '[]'::jsonb)
                        from (select domain, count(*) as accounts
                                from recent group by 1 order by 2 desc limit 8) x),

    'new_domains',   (select coalesce(jsonb_agg(d.domain), '[]'::jsonb)
                        from (select distinct domain from recent
                               where domain <> '' and domain not in (select domain from seen_before)
                               limit 15) d),

    'alias_hits',    (select coalesce(jsonb_agg(a order by a.accounts desc), '[]'::jsonb)
                        from (select inbox, accounts from aliases order by accounts desc limit 10) a),

    'total_users',          (select count(*) from auth.users),
    'credits_outstanding',  (select coalesce(sum(p.credits), 0) from public.profiles p)
  )
  into result;

  return result;
end
$fn$;

-- The digest route authenticates as the service role. Nobody signed in to the
-- site has any business reading the whole platform's numbers.
revoke all on function public.signup_digest() from public, anon, authenticated;
grant execute on function public.signup_digest() to service_role;

select public.signup_digest();
