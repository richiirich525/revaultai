/*
  signup-health — RevaultAI
  Read-only. Nothing here changes a row. Safe to run any time.

  Written on 2026-12-08, the day 143 signups arrived in 72 hours and it took
  most of an evening to work out that almost all of them were real. The slow
  part was not the answer, it was having no standing way to ask the question.
  This is that way.

  Run them in order. Each one says underneath it what a healthy answer looks
  like, because a number on its own tells you nothing if you have never seen
  a normal day.

  The one that matters most is 2. Every other signal here can be explained
  away by a genuine wave of real people. Two accounts resolving to the same
  inbox cannot.
*/


-- 1. THE SHAPE OF THE LAST 24 HOURS
-- --------------------------------------------------------------------------
select
  count(*)                                             as signups,
  count(*) filter (where confirmed_at is not null)     as confirmed,
  count(distinct lower(reverse(split_part(reverse(email), '@', 1)))) as domains,
  round(100.0 * count(*) filter (where confirmed_at is not null)
        / nullif(count(*), 0), 1)                      as pct_confirmed
from auth.users
where created_at > now() - interval '24 hours';

-- Healthy: pct_confirmed somewhere in the 60s to 80s. A cold signup funnel
-- loses a chunk of people to unopened mail, so a rate near 100 means the
-- addresses are being watched by whoever made them, and a rate near 0 means
-- throwaway inboxes nobody ever opens. Both are worth a look.


-- 2. ONE INBOX WEARING MANY HATS            <-- the decisive one
-- --------------------------------------------------------------------------
-- Gmail ignores dots in the local part and everything after a plus sign, so
-- j.smith@, js.mith@ and jsmith+3@ are one mailbox and three accounts. This
-- collapses them back together.
select
  lower(split_part(replace(split_part(email, '@', 1), '.', ''), '+', 1)) as inbox,
  count(*)         as accounts,
  min(created_at)  as first_signup,
  max(created_at)  as last_signup
from auth.users
where lower(reverse(split_part(reverse(email), '@', 1))) in ('gmail.com', 'googlemail.com')
group by 1
having count(*) > 1
order by accounts desc
limit 50;

-- Healthy: no rows. Any row is one person holding several accounts, and the
-- account count is how many times they have claimed the welcome credits.


-- 3. WHERE THEY CAME FROM
-- --------------------------------------------------------------------------
select
  lower(reverse(split_part(reverse(u.email), '@', 1)))  as domain,
  count(distinct u.id)                                  as accounts,
  count(distinct g.user_id)                             as generated,
  coalesce(sum(g.credits_spent), 0)                     as credits_spent,
  max(u.created_at)                                     as last_seen
from auth.users u
left join public.generations g on g.user_id = u.id
where u.created_at > now() - interval '48 hours'
group by 1
order by accounts desc;

-- count(distinct) on both sides deliberately. A plain count(*) across this
-- join multiplies each user by their number of generations and inflates the
-- busiest, most genuine accounts the most.
--
-- Healthy: a long tail of one-offs, led by the big consumer providers. One
-- unfamiliar domain with a double-digit count is the shape spam arrives in.


-- 4. ARRIVING TOO FAST TO BE PEOPLE
-- --------------------------------------------------------------------------
select
  date_trunc('hour', created_at)
    + interval '10 min' * floor(extract(minute from created_at) / 10) as ten_minutes,
  count(*)                                                            as signups,
  count(distinct lower(reverse(split_part(reverse(email), '@', 1))))  as domains
from auth.users
where created_at > now() - interval '48 hours'
group by 1
having count(*) >= 5
order by signups desc
limit 20;

-- Healthy: the busy buckets have nearly as many domains as signups. A bucket
-- with 20 signups across 1 domain is a script. A bucket with 20 signups
-- across 18 domains is a link doing well somewhere, and you should go and
-- find out where.


-- 5. SIGNED UP AND NEVER CAME BACK
-- --------------------------------------------------------------------------
select
  count(*) filter (where g.user_id is not null) as generated,
  count(*)                                      as accounts,
  round(100.0 * count(*) filter (where g.user_id is not null)
        / nullif(count(*), 0), 1)               as pct_activated
from auth.users u
left join (select distinct user_id from public.generations) g on g.user_id = u.id
where u.created_at > now() - interval '48 hours';

-- Healthy for this site, as of 2026-12-08: around 20 percent. Spam waves sit
-- near zero, because a script that wanted the credits would have spent them.
-- A number far above 20 is worth reading twice: it can mean the traffic is
-- unusually good, and it can mean somebody is farming the welcome credits.


-- 6. MANY ACCOUNTS, ONE MACHINE
-- --------------------------------------------------------------------------
-- Supabase logs an IP against each auth event. This is the strongest signal
-- available and also the least portable: the table is GoTrue's, not ours, and
-- its shape is theirs to change. If it errors, skip it, the others stand on
-- their own.
select
  ip_address,
  count(*)        as events,
  min(created_at) as first_seen,
  max(created_at) as last_seen
from auth.audit_log_entries
where created_at > now() - interval '48 hours'
  and payload ->> 'action' = 'user_signedup'
group by 1
having count(*) > 2
order by events desc
limit 25;

-- Healthy: an empty result, or a couple of 3s from shared office networks and
-- mobile carrier gateways, which do legitimately put many real people behind
-- one address. A single IP with 30 signups is one person.
