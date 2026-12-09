/*
  RevaultAI Festivals, schema
  2026-12-09

  For the Hollywood AI Shorts night on 13 February 2027. An outside organizer
  hosts a festival here, their finalists are shown under their branding, and
  their audience votes.

  WHAT IS DIFFERENT ABOUT THIS FROM EVERYTHING ELSE IN THIS DATABASE

  The signup triggers fail OPEN: turning away a real person costs more than
  letting one spam account through. Voting is the opposite and the triggers
  below fail CLOSED. A vote that should not have counted is worse than a vote
  refused, because a result the host cannot defend is worth nothing to them,
  and the whole product here is a number an organizer will read out on a
  stage.

  FOUR TABLES

  festivals            one per event, with its branding and its rules
  festival_finalists   the films, in the order the host wants them
  festival_votes       one row per vote, uniqueness enforced by index
  festival_vote_log    IP and user agent, never publicly readable

  HOW THE TWO VOTE RULES ARE BOTH ENFORCED IN THE DATABASE

  A partial unique index cannot read a column on another table, so it cannot
  look at the festival to find out which rule applies. The rule is therefore
  copied onto each vote row by the trigger, and two partial unique indexes
  then do the work. Enforced in the index rather than in a check, so two
  simultaneous taps on a phone cannot both land.

  RESULTS IN REVEAL MODE ARE HIDDEN FROM THE API TOO

  festival_votes has no public select policy. A voter can read their own vote
  and nothing else, which is enough to show "you voted for this" on the grid
  and not enough to count anybody else's. Totals come only from
  festival_results(), which refuses to return them in reveal mode until the
  reveal has happened.

  VOTES ARE WRITTEN BY THE SERVER, NOT THE BROWSER

  There is deliberately no insert policy for signed-in users. Votes arrive
  through api/festival-vote.js, which holds the service role, so the IP and
  user agent can be logged and the rate limit counted in the same request.

  HOW TO RUN IT
  Paste the whole thing into the Supabase SQL editor. No temp tables, so it
  does not need splitting, and no dollar signs inside any function body,
  because the editor reads one as the start of a dollar-quoted string.

  Safe to run twice. Creates nothing that already exists and deletes nothing.
*/

-- ---------------------------------------------------------------- festivals
create table if not exists public.festivals (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  name             text not null,
  host_name        text,
  host_logo_url    text,
  accent_color     text,
  description      text,
  voting_opens_at  timestamptz,
  voting_closes_at timestamptz,
  results_mode     text not null default 'reveal',
  vote_rule        text not null default 'per_festival',
  allow_change     boolean not null default false,
  status           text not null default 'draft',
  is_demo          boolean not null default false,
  revealed_at      timestamptz,
  created_at       timestamptz not null default now(),

  constraint festival_slug_shape
    check (slug = lower(btrim(slug)) and slug <> '' and slug not like '% %'),
  constraint festival_results_mode
    check (results_mode in ('live', 'reveal')),
  constraint festival_vote_rule
    check (vote_rule in ('per_festival', 'per_film')),
  constraint festival_status
    check (status in ('draft', 'voting_open', 'voting_closed', 'results_revealed')),
  constraint festival_window_ordered
    check (voting_opens_at is null or voting_closes_at is null
           or voting_closes_at > voting_opens_at),
  -- A host accent color is rendered against our dark page. Anything that is
  -- not a hex value is refused here rather than being sanitized later in a
  -- style attribute, where it would be an injection point.
  constraint festival_accent_shape
    check (accent_color is null
           or (length(accent_color) = 7 and accent_color like '#%'))
);

-- --------------------------------------------------------------- finalists
create table if not exists public.festival_finalists (
  id              uuid primary key default gen_random_uuid(),
  festival_id     uuid not null references public.festivals (id) on delete cascade,
  creation_id     uuid references public.creations (id) on delete set null,
  external_url    text,
  title           text not null,
  creator_name    text,
  poster_url      text,
  runtime_seconds integer,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),

  -- Exactly one source. A finalist that is both a RevaultAI film and an
  -- outside link has two players and no answer about which one is the film.
  constraint finalist_one_source
    check ((creation_id is not null) <> (external_url is not null)),

  -- YouTube and Vimeo embeds only, decided 2026-12-08. Arbitrary direct video
  -- links are a fifth playback path on a page that already has four, and the
  -- film page has an open black-player bug in one of them.
  constraint finalist_external_host
    check (external_url is null
           or external_url like 'https://www.youtube.com/%'
           or external_url like 'https://youtube.com/%'
           or external_url like 'https://youtu.be/%'
           or external_url like 'https://vimeo.com/%'
           or external_url like 'https://player.vimeo.com/%'),

  constraint finalist_runtime_sane
    check (runtime_seconds is null or (runtime_seconds > 0 and runtime_seconds < 36000))
);

create index if not exists festival_finalists_by_festival
  on public.festival_finalists (festival_id, sort_order);

-- ------------------------------------------------------------------- votes
create table if not exists public.festival_votes (
  id          uuid primary key default gen_random_uuid(),
  festival_id uuid not null references public.festivals (id) on delete cascade,
  finalist_id uuid not null references public.festival_finalists (id) on delete cascade,
  user_id     uuid not null,
  -- Copied from the festival by the trigger below. Denormalized on purpose:
  -- the partial unique indexes need it on this row.
  vote_rule   text not null default 'per_festival',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create unique index if not exists festival_votes_one_per_festival
  on public.festival_votes (festival_id, user_id)
  where vote_rule = 'per_festival';

create unique index if not exists festival_votes_one_per_film
  on public.festival_votes (festival_id, user_id, finalist_id)
  where vote_rule = 'per_film';

create index if not exists festival_votes_tally
  on public.festival_votes (festival_id, finalist_id);

-- --------------------------------------------------------------- vote log
create table if not exists public.festival_vote_log (
  id          uuid primary key default gen_random_uuid(),
  festival_id uuid not null references public.festivals (id) on delete cascade,
  user_id     uuid,
  finalist_id uuid,
  ip          text,
  user_agent  text,
  outcome     text,
  created_at  timestamptz not null default now()
);

create index if not exists festival_vote_log_recent
  on public.festival_vote_log (festival_id, created_at desc);

-- ------------------------------------------------------- the voting guard
create or replace function public.festival_vote_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $fn$
declare
  f        record;
  verified timestamptz;
begin
  select * into f from public.festivals where id = new.festival_id;
  if not found then
    raise exception 'No such festival' using errcode = 'check_violation';
  end if;

  -- Fails CLOSED. Anything unexpected here refuses the vote.
  if f.status <> 'voting_open' then
    raise exception 'Voting is not open' using errcode = 'check_violation';
  end if;
  if f.voting_opens_at is not null and now() < f.voting_opens_at then
    raise exception 'Voting has not opened yet' using errcode = 'check_violation';
  end if;
  if f.voting_closes_at is not null and now() > f.voting_closes_at then
    raise exception 'Voting has closed' using errcode = 'check_violation';
  end if;

  select u.confirmed_at into verified from auth.users u where u.id = new.user_id;
  if verified is null then
    raise exception 'Confirm your email address before voting'
      using errcode = 'check_violation';
  end if;

  if not exists (
    select 1 from public.festival_finalists fl
     where fl.id = new.finalist_id and fl.festival_id = new.festival_id
  ) then
    raise exception 'That film is not a finalist in this festival'
      using errcode = 'check_violation';
  end if;

  new.vote_rule := f.vote_rule;
  new.updated_at := now();
  return new;
end
$fn$;

drop trigger if exists festival_vote_guard on public.festival_votes;
create trigger festival_vote_guard
  before insert or update on public.festival_votes
  for each row execute function public.festival_vote_guard();

-- Changing a vote is allowed only where the festival says so.
create or replace function public.festival_vote_change_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $fn$
declare
  changeable boolean;
begin
  select allow_change into changeable from public.festivals where id = new.festival_id;
  if not coalesce(changeable, false) and new.finalist_id <> old.finalist_id then
    raise exception 'This festival does not allow changing your vote'
      using errcode = 'check_violation';
  end if;
  return new;
end
$fn$;

drop trigger if exists festival_vote_change_guard on public.festival_votes;
create trigger festival_vote_change_guard
  before update on public.festival_votes
  for each row execute function public.festival_vote_change_guard();

-- ----------------------------------------------------------------- results
create or replace function public.festival_results(p_slug text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $fn$
declare
  f      record;
  hidden boolean;
  out    jsonb;
begin
  select * into f from public.festivals where slug = p_slug;
  if not found or f.status = 'draft' then
    return null;
  end if;

  -- In reveal mode the totals do not leave this function until the reveal has
  -- happened. This is the API-level half of that promise: there is no select
  -- policy on festival_votes, so there is no other route to the numbers.
  hidden := (f.results_mode = 'reveal' and f.revealed_at is null);

  select jsonb_build_object(
    'slug',       f.slug,
    'name',       f.name,
    'status',     f.status,
    'mode',       f.results_mode,
    'revealed',   not hidden,
    'total_votes', case when hidden then null
                        else (select count(*) from public.festival_votes v
                               where v.festival_id = f.id) end,
    'tally', case when hidden then null else (
      select coalesce(jsonb_agg(t order by t.votes desc), '[]'::jsonb) from (
        select fl.id, fl.title, fl.creator_name, fl.sort_order,
               (select count(*) from public.festival_votes v
                 where v.finalist_id = fl.id) as votes
          from public.festival_finalists fl
         where fl.festival_id = f.id
      ) t) end
  ) into out;

  return out;
end
$fn$;

revoke all on function public.festival_results(text) from public;
grant execute on function public.festival_results(text) to anon, authenticated, service_role;

-- --------------------------------------------------------------------- RLS
alter table public.festivals          enable row level security;
alter table public.festival_finalists enable row level security;
alter table public.festival_votes     enable row level security;
alter table public.festival_vote_log  enable row level security;

drop policy if exists "anyone reads published festivals" on public.festivals;
create policy "anyone reads published festivals"
  on public.festivals for select
  using (status <> 'draft');

drop policy if exists "anyone reads finalists of published festivals" on public.festival_finalists;
create policy "anyone reads finalists of published festivals"
  on public.festival_finalists for select
  using (exists (select 1 from public.festivals f
                  where f.id = festival_id and f.status <> 'draft'));

-- A voter sees their own vote and nobody else's. This is what lets the grid
-- say "you voted for this" without letting the page count the room.
drop policy if exists "voters read their own vote" on public.festival_votes;
create policy "voters read their own vote"
  on public.festival_votes for select
  using (user_id = auth.uid());

-- No insert, update or delete policy anywhere above, and none on the vote
-- log at all. Writes come through the service role in api/festival-vote.js,
-- which is also the only place that can see an IP.

select
  (select count(*) from information_schema.tables
    where table_schema = 'public'
      and table_name in ('festivals','festival_finalists','festival_votes','festival_vote_log')) as tables_created,
  (select count(*) from pg_indexes
    where schemaname = 'public'
      and indexname in ('festival_votes_one_per_festival','festival_votes_one_per_film')) as vote_rule_indexes,
  (select count(*) from pg_proc
    where proname in ('festival_vote_guard','festival_vote_change_guard','festival_results')) as functions_created;
