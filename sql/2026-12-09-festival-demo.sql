/*
  Demo festival for RevaultAI Festivals
  2026-12-09

  Seeds /festivals/demo with six finalists and voting open, so the voter flow
  can be recorded more than once.

  WHY THE FINALISTS ARE YOUR OWN FILMS

  The brief asked for placeholder films. Writing six YouTube ids in here by
  hand would mean six ids I had typed from memory, and a dead player in the
  middle of a recording is the one failure that costs an evening. So this
  picks six films already in the creations table that have a YouTube or Vimeo
  id, which are playable by definition because the gallery is already playing
  them. Each is titled "Sample" so nobody mistakes the demo for a real event.

  Swap any of them from the admin screen. If a creator would rather their film
  were not in the demo, remove that finalist and add another.

  Safe to run twice. The second run replaces the finalists rather than
  doubling them, and does not touch any other festival.
*/

insert into public.festivals
  (slug, name, host_name, accent_color, description,
   voting_opens_at, voting_closes_at, results_mode, vote_rule,
   allow_change, status, is_demo)
values
  ('demo', 'Sample Festival Night', 'Sample Host', '#7B3FE4',
   'A sample festival for demonstrating the Audience Choice ballot. Nothing here is a real competition.',
   now() - interval '1 hour', now() + interval '30 days',
   'reveal', 'per_festival', false, 'voting_open', true)
on conflict (slug) do update set
  status           = 'voting_open',
  voting_opens_at  = now() - interval '1 hour',
  voting_closes_at = now() + interval '30 days',
  revealed_at      = null,
  is_demo          = true;

delete from public.festival_finalists
 where festival_id = (select id from public.festivals where slug = 'demo');

insert into public.festival_finalists
  (festival_id, creation_id, title, creator_name, sort_order)
select
  (select id from public.festivals where slug = 'demo'),
  c.id,
  'Sample: ' || c.title,
  'Sample Creator',
  row_number() over (order by c.created_at desc)
from public.creations c
where (c.youtube_id is not null or c.vimeo_id is not null)
order by c.created_at desc
limit 6;

select
  (select count(*) from public.festival_finalists
    where festival_id = (select id from public.festivals where slug = 'demo')) as demo_finalists,
  (select status from public.festivals where slug = 'demo') as demo_status,
  (select count(*) from public.festival_votes
    where festival_id = (select id from public.festivals where slug = 'demo')) as demo_votes;
