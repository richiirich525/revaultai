/*
  mux_signed — RevaultAI
  2026-12-09

  Marks a film whose Mux playback id carries a signed policy and therefore
  needs a token to play.

  WHY A COLUMN RATHER THAN ASKING MUX

  The player has to know before it renders. Asking Mux on every film page
  would be a round trip in front of every play button, and guessing from
  is_premium alone would break the moment a premium film has not been flipped
  yet. This is written by the flip itself, so the database and the Mux account
  cannot disagree about which films need a token.

  THE ORDER THIS GOES IN, WHICH MATTERS

  1. This column, defaulting to false. Nothing changes.
  2. Deploy the player and token code, which handles both kinds of asset.
  3. Only then flip the premium assets to signed.

  Done the other way round, every premium film goes black for the people who
  have actually paid for it, which is the worst possible audience for an
  outage.
*/

alter table public.creations
  add column if not exists mux_signed boolean not null default false;

select
  count(*) filter (where mux_signed)                         as signed_films,
  count(*) filter (where is_premium)                         as premium_films,
  count(*) filter (where is_premium and mux_playback_id is not null) as premium_on_mux
from public.creations;
