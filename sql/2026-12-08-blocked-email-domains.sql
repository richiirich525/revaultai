/*
  2026-12-08  A domain blocklist on signup.

  Thirty-seven accounts arrived from euploading.com inside sixty-seven
  minutes, every one confirming its email, and between them they spent 564
  credits before anyone noticed. Deleting them took one statement and did
  nothing at all about the script, which was still running when we deleted.

  That only became worth a spammer's time this week: 143 real signups in
  three days made the site visible, and every new account carries 60 free
  credits, which is a vending machine if you can automate the handle.

  Two decisions worth stating, because both could have gone the other way.

  It FAILS OPEN. If the table is missing, a permission changes or the address
  is malformed, the trigger returns and the signup proceeds. A blocklist that
  breaks registration for everybody is a far worse outage than the spam it
  was written to stop, and this product has just learned what an outage costs
  on a good traffic day.

  It matches the domain and its subdomains, not a substring. "euploading.com"
  blocks mail.euploading.com and does not block noteuploading.com.br, which a
  LIKE '%...%' would have caught along with anyone unlucky enough to share
  the letters.

  Adding one later is an INSERT, not a deploy:

      insert into public.blocked_email_domains (domain, reason)
      values ('example.com', 'why');

  Safe to run twice. Reports what it changed.

  RUN THIS IN FOUR PIECES in the Supabase SQL editor, not as one script: the
  table, then the function, then the trigger, then the seed. Pasted whole it
  fails with "relation public.blocked_email_domains does not exist" on the
  final insert, even though the table was created at the top. The editor does
  not execute this the way psql does, and the symptom points at the wrong
  statement, which cost twenty minutes on 2026-12-08. Verified afterward with:

      select
        (select count(*) from public.blocked_email_domains) as domains_listed,
        (select t.tgenabled from pg_trigger t
          where t.tgrelid = 'auth.users'::regclass
            and t.tgname = 'reject_blocked_email_domain') as trigger_state;

  Expect 26 and O. A trigger_state of D is disabled, null is absent.
*/

create temp table if not exists mig_log (n int, step text, detail text) on commit drop;

-- 1. The list.
create table if not exists public.blocked_email_domains (
  domain   text primary key,
  reason   text,
  added_at timestamptz not null default now(),
  constraint blocked_domain_shape
    check (domain = lower(btrim(domain)) and domain not like '%@%' and position('.' in domain) > 0)
);

do $$
begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'blocked_email_domains') then
    raise exception 'blocked_email_domains was not created';
  end if;
  insert into mig_log values (1, 'table', 'public.blocked_email_domains ready');
end $$;

-- 2. The guard.
create or replace function public.reject_blocked_email_domain()
returns trigger
language plpgsql
security definer
set search_path = public
as $fn$
declare
  addr_domain text;
  blocked     boolean := false;
begin
  -- Everything that could go wrong is inside this block, and anything that
  -- does go wrong lets the signup through. See the note at the top.
  begin
    -- Everything after the LAST @, not the second field. split_part(email,'@',2)
    -- reads 'bar' out of "foo@bar"@euploading.com and so misses the real domain.
    -- That address shape is rejected upstream today, but the list should not
    -- depend on an upstream validator elsewhere staying as strict as it is now.
    --
    -- Done by reversing rather than with substring(... from '[^@]+' || chr(36)).
    -- A regex end-anchor inside this body is a literal dollar sign, and the
    -- Supabase SQL editor reads that as the start of a dollar-quoted string,
    -- then reports the whole function as unterminated. The reverse/split/reverse
    -- form has no dollar sign in it, and is cheaper besides.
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
  exception when others then
    return new;
  end;

  if blocked then
    raise exception 'Email domain not accepted: %', addr_domain
      using errcode = 'check_violation';
  end if;

  return new;
end
$fn$;

insert into mig_log values (2, 'function', 'reject_blocked_email_domain() created, fails open');

-- 3. Before the row exists, so nothing is written for a blocked address.
drop trigger if exists reject_blocked_email_domain on auth.users;
create trigger reject_blocked_email_domain
  before insert on auth.users
  for each row execute function public.reject_blocked_email_domain();

do $$
declare state char;
begin
  select t.tgenabled into state
  from pg_trigger t
  where t.tgrelid = 'auth.users'::regclass and t.tgname = 'reject_blocked_email_domain';
  if state is null then raise exception 'trigger is not present on auth.users'; end if;
  if state = 'D'   then raise exception 'trigger exists but is disabled'; end if;
  insert into mig_log values (3, 'trigger', 'before insert on auth.users, enabled');
end $$;

-- 4. What we have seen so far.
insert into public.blocked_email_domains (domain, reason) values
  ('euploading.com', '37 signups in 67 minutes, 2026-12-08'),
  ('kruat.com',      'same wave'),
  ('telegmail.com',  'known disposable'),
  ('meetincome.com', 'same wave'),
  ('mitsibishi.com', 'typo-squat of mitsubishi.com'),
  ('grokbot.com',    'bot mail host'),
  ('gmail.co',       'typo-squat of gmail.com')
on conflict (domain) do nothing;

-- Second wave, same evening. Guerrilla Mail rotates across a published family
-- of domains, so blocking the one you happen to see is a game you lose every
-- round. The whole family goes on at once. Both spellings: the canonical name
-- carries two r's, and the single-r variants are registered typo-squats that
-- behave the same way.
insert into public.blocked_email_domains (domain, reason) values
  ('guerrillamail.com',      'Guerrilla Mail, 2026-12-08'),
  ('guerrillamail.net',      'Guerrilla Mail, 2026-12-08'),
  ('guerrillamail.org',      'Guerrilla Mail, 2026-12-08'),
  ('guerrillamail.biz',      'Guerrilla Mail, 2026-12-08'),
  ('guerrillamail.de',       'Guerrilla Mail, 2026-12-08'),
  ('guerrillamail.info',     'Guerrilla Mail, 2026-12-08'),
  ('guerrillamailblock.com', 'Guerrilla Mail, 2026-12-08'),
  ('sharklasers.com',        'Guerrilla Mail, same inboxes'),
  ('grr.la',                 'Guerrilla Mail, same inboxes'),
  ('pokemail.net',           'Guerrilla Mail, same inboxes'),
  ('spam4.me',               'Guerrilla Mail, same inboxes'),
  ('guerillamail.com',       'single-r variant'),
  ('guerillamail.net',       'single-r variant'),
  ('guerillamail.org',       'single-r variant'),
  ('guerillamail.biz',       'single-r variant'),
  ('guerillamail.de',        'single-r variant'),
  ('guerillamail.info',      'single-r variant'),
  ('guerillamailblock.com',  'single-r variant'),
  ('yaho.pk',                'typo-squat of yahoo.com')
on conflict (domain) do nothing;

insert into mig_log
select 4, 'seeded', count(*)::text || ' domains on the list' from public.blocked_email_domains;

select n, step, detail from mig_log order by n;
