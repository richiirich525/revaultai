/*
  One Gmail mailbox, one account
  2026-12-09

  WHY

  Gmail ignores dots in the local part and everything after a plus sign, so
  j.smith@, js.mith@ and jsmith+7@ are three addresses and one inbox. On
  2026-12-09 three mailboxes were found holding two accounts each, with the
  dots scattered at random and random plus tags attached:

      ne.al.i.s.hol.zha.uer966+g67u0e@googlemail.com
      ne.a.lish.olzh.auer.96.6+g9fqnhtmd@gmail.com

  No person types that. One of the pair was created eight hours after
  Turnstile went live, so it was solved by hand, which is the only part of
  this the captcha cannot stop.

  WHAT IT COSTS

  A person who genuinely keeps two accounts on one Gmail, a personal one and
  one for a production company, is refused the second. That is a real cost
  and it was accepted deliberately: a site handing out credits cannot also
  treat one mailbox as many people.

  SCOPE

  Gmail and googlemail only. No other provider treats dots as insignificant,
  and applying this to a domain that does not would refuse unrelated people
  who happen to have similar names.

  FAILS OPEN, like the rest of the signup guard. A scan that errors lets the
  signup through.

  PERFORMANCE: this scans auth.users on each signup, which is fine at 814
  accounts and will want revisiting somewhere north of a hundred thousand.
  auth.users belongs to GoTrue, so an index on it is not ours to add.
*/

create or replace function public.reject_blocked_email_domain()
returns trigger
language plpgsql
security definer
set search_path = public
as $fn$
declare
  addr_domain  text;
  addr_local   text;
  inbox        text;
  blocked      boolean := false;
  trusted      boolean := false;
  twin         boolean := false;
  recent_count integer := 0;
  velocity_cap constant integer := 8;
begin
  begin
    if position('@' in coalesce(new.email, '')) = 0 then
      return new;   -- OAuth signups arrive without an address
    end if;
    addr_domain := lower(btrim(reverse(split_part(reverse(new.email), '@', 1))));
    if addr_domain = '' then
      return new;
    end if;
    addr_local := left(new.email, length(new.email) - length(addr_domain) - 1);

    select true into blocked
      from public.blocked_email_domains b
     where addr_domain = b.domain
        or addr_domain like '%.' || b.domain
     limit 1;

    if not coalesce(blocked, false) then
      /*
        The mailbox behind the address. Dots removed, everything from the
        plus sign onward dropped, which is exactly what Gmail does when it
        decides where to deliver.
      */
      if addr_domain in ('gmail.com', 'googlemail.com') then
        inbox := lower(split_part(replace(addr_local, '.', ''), '+', 1));
        select true into twin
          from auth.users u
         where lower(btrim(reverse(split_part(reverse(coalesce(u.email, '')), '@', 1))))
               in ('gmail.com', 'googlemail.com')
           and lower(split_part(replace(
                 left(u.email, length(u.email)
                      - length(reverse(split_part(reverse(u.email), '@', 1))) - 1),
                 '.', ''), '+', 1)) = inbox
         limit 1;
      end if;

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

  if coalesce(twin, false) then
    raise exception 'An account already exists for this mailbox'
      using errcode = 'check_violation';
  end if;

  if recent_count >= velocity_cap then
    raise exception 'Too many accounts from % in a short time', addr_domain
      using errcode = 'check_violation';
  end if;

  return new;
end
$fn$;

drop trigger if exists reject_blocked_email_domain on auth.users;
create trigger reject_blocked_email_domain
  before insert on auth.users
  for each row execute function public.reject_blocked_email_domain();

select
  (select count(*) from public.blocked_email_domains)                        as blocked_domains,
  (select count(*) from public.trusted_email_domains)                        as trusted_domains,
  (select position('inbox' in prosrc) > 0 from pg_proc
    where proname = 'reject_blocked_email_domain')                           as gmail_rule_live,
  (select t.tgenabled from pg_trigger t
    where t.tgrelid = 'auth.users'::regclass
      and t.tgname = 'reject_blocked_email_domain')                          as trigger_state;
