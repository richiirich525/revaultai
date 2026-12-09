/*
  signup velocity — RevaultAI
  2026-12-09

  WHY
  The blocklist works, and it will always be one step behind. On the evening of
  2026-12-08 three mailinator.com accounts arrived inside ten minutes, two of
  them confirming their address four and six seconds after signing up, which is
  not a speed a person reads email at. mailinator.com went on the list. Three
  minutes later the same wave arrived from linshiyou.com, a domain neither of
  us had ever heard of.

  That is the shape of the problem: naming a domain costs us a query and an
  evening, and costs them one line of configuration. Anyone can point a new
  domain at Mailinator's IP, and hundreds of alternates already exist.

  So this stops counting on knowing the name. A domain nobody has ever seen
  that produces nine accounts in an hour is refused on the ninth, whether or
  not it is on any list, and whether or not it existed yesterday.

  WHAT IT DOES NOT DO
  It does not stop one account per domain across many domains. Nothing short
  of a captcha does, and a captcha is the real answer. This buys the time to
  put one in.

  THE CARVE-OUT, AND WHY IT IS A TABLE
  Nine an hour is nothing for gmail.com on a good day, so the big consumer
  providers are exempt. They live in a table rather than in the function
  because the next exemption is predictable and is not a provider at all: a
  class of fifteen students signing up in one period, all on one school
  domain, is precisely the pattern this rule looks for. When a school comes
  on board, add its domain here before the lesson, not after.

  FAILS OPEN, like the blocklist. Anything that goes wrong inside lets the
  signup through. A rule that turns away real people when it breaks is worse
  than the spam it was written for.

  HOW TO RUN IT
  Paste the whole file into the Supabase SQL editor. No temp tables, so it
  does not need splitting. No dollar signs inside the function body, because
  the editor reads one as the start of a dollar-quoted string.

  VERIFY
      select domain from public.trusted_email_domains order by domain;
      select tgenabled from pg_trigger
       where tgrelid = 'auth.users'::regclass
         and tgname = 'reject_blocked_email_domain';
  Expect 18 rows and O.
*/

-- 1. Domains the velocity rule never applies to.
create table if not exists public.trusted_email_domains (
  domain   text primary key,
  note     text,
  added_at timestamptz not null default now(),
  constraint trusted_domain_shape
    check (domain = lower(btrim(domain)) and domain not like '%@%' and position('.' in domain) > 0)
);

insert into public.trusted_email_domains (domain, note) values
  ('gmail.com',       'consumer provider'),
  ('googlemail.com',  'consumer provider'),
  ('yahoo.com',       'consumer provider'),
  ('yahoo.co.in',     'consumer provider'),
  ('yahoo.co.uk',     'consumer provider'),
  ('hotmail.com',     'consumer provider'),
  ('hotmail.co.uk',   'consumer provider'),
  ('outlook.com',     'consumer provider'),
  ('live.com',        'consumer provider'),
  ('msn.com',         'consumer provider'),
  ('aol.com',         'consumer provider'),
  ('icloud.com',      'consumer provider'),
  ('me.com',          'consumer provider'),
  ('proton.me',       'consumer provider'),
  ('protonmail.com',  'consumer provider'),
  ('rediffmail.com',  'consumer provider, large in India'),
  ('yandex.com',      'consumer provider'),
  ('zoho.com',        'consumer provider')
on conflict (domain) do nothing;

-- 2. The trigger function, now doing two jobs.
create or replace function public.reject_blocked_email_domain()
returns trigger
language plpgsql
security definer
set search_path = public
as $fn$
declare
  addr_domain  text;
  blocked      boolean := false;
  trusted      boolean := false;
  recent_count integer := 0;
  -- Ninth in an hour from one unknown domain. Deliberately generous: a real
  -- small company onboarding its team should never reach it, and a farm
  -- reaches it in under a minute.
  velocity_cap constant integer := 8;
begin
  begin
    -- Everything after the LAST @. split_part(email, '@', 2) reads the wrong
    -- field out of an address carrying two of them.
    if position('@' in coalesce(new.email, '')) = 0 then
      return new;   -- OAuth signups arrive without an address
    end if;
    addr_domain := lower(btrim(reverse(split_part(reverse(new.email), '@', 1))));
    if addr_domain = '' then
      return new;
    end if;

    select true into blocked
      from public.blocked_email_domains b
     where addr_domain = b.domain
        or addr_domain like '%.' || b.domain
     limit 1;

    if not coalesce(blocked, false) then
      select true into trusted
        from public.trusted_email_domains t
       where addr_domain = t.domain
          or addr_domain like '%.' || t.domain
       limit 1;

      if not coalesce(trusted, false) then
        select count(*) into recent_count
          from auth.users u
         where u.created_at > now() - interval '1 hour'
           and lower(btrim(reverse(split_part(reverse(coalesce(u.email, '')), '@', 1)))) = addr_domain;
      end if;
    end if;
  exception when others then
    return new;
  end;

  if coalesce(blocked, false) then
    raise exception 'Email domain not accepted: %', addr_domain
      using errcode = 'check_violation';
  end if;

  if recent_count >= velocity_cap then
    raise exception 'Too many accounts from % in a short time', addr_domain
      using errcode = 'check_violation';
  end if;

  return new;
end
$fn$;

-- 3. The trigger itself is unchanged, recreated only so a fresh database gets
--    it from this file alone.
drop trigger if exists reject_blocked_email_domain on auth.users;
create trigger reject_blocked_email_domain
  before insert on auth.users
  for each row execute function public.reject_blocked_email_domain();

select
  (select count(*) from public.trusted_email_domains) as trusted_domains,
  (select count(*) from public.blocked_email_domains) as blocked_domains,
  (select t.tgenabled from pg_trigger t
    where t.tgrelid = 'auth.users'::regclass
      and t.tgname = 'reject_blocked_email_domain') as trigger_state;
