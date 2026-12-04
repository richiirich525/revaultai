/*
  2026-12-04  A rejection carries a reason.

  Until now rejecting a submission was one click that set premium_status to
  'Rejected' and told the creator nothing. Nineteen people have submitted work
  to RevaultAI; any of them who were turned down heard silence and had no idea
  whether the problem was the film, the production note, or the resolution.

  A person reviewing every film and saying why is the one thing RevaultAI can
  offer that an algorithmic platform structurally cannot. It was a sentence on
  the about page rather than a feature. This is the column that makes it real.

  Safe to run twice. Reports what it changed.
*/

create temp table if not exists mig_log (n int, step text, detail text) on commit drop;

-- 1. The column.
do $$
begin
  if not exists (
    select 1 from information_schema.columns
     where table_schema = 'public' and table_name = 'creations' and column_name = 'review_note'
  ) then
    alter table public.creations add column review_note text;
    insert into mig_log values (1, 'column', 'creations.review_note added');
  else
    insert into mig_log values (1, 'column', 'creations.review_note already present, left alone');
  end if;
end $$;

-- 2. Keep it sane. A review note is a sentence or two, not an essay, and an
--    empty string is a lie that reads as "we gave you a reason".
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'creations_review_note_length'
  ) then
    alter table public.creations
      add constraint creations_review_note_length
      check (review_note is null or (length(btrim(review_note)) between 1 and 1000));
    insert into mig_log values (2, 'constraint', 'review_note must be null or 1 to 1000 characters');
  else
    insert into mig_log values (2, 'constraint', 'length constraint already present');
  end if;
end $$;

-- 3. Structural proof, so a silent failure cannot pass as success.
do $$
begin
  if not exists (
    select 1 from information_schema.columns
     where table_schema = 'public' and table_name = 'creations' and column_name = 'review_note'
  ) then
    raise exception 'creations.review_note is not present after creating it';
  end if;
  insert into mig_log values (3, 'verified', 'column exists and is readable');
end $$;

-- 4. Where things stand.
insert into mig_log
select 4, 'submissions',
       (select count(*) from public.creations)::text || ' submissions, '
    || (select count(*) from public.creations where premium_status = 'Rejected')::text || ' rejected, '
    || (select count(*) from public.creations where review_note is not null)::text || ' with a reason on file';

select n, step, detail from mig_log order by n, step;
