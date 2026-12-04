/*
  internalAccounts — RevaultAI

  Accounts that belong to us rather than to a creator, kept out of the public
  lists. A test account sitting on /creators costs more than it looks: the
  creator count is one of the few credibility signals this site has, and a
  stranger deciding whether to submit a film reads that list before they read
  anything else.

  Ids rather than usernames, because a username can be changed from Settings
  and an id cannot, and a filter that a rename can defeat is not a filter.

  Deliberately NOT a database column. is_test on profiles would be the tidier
  answer and it is probably where this ends up, but it is a migration, and a
  migration is Richard's call rather than a tidiness decision. This covers the
  handful of accounts that exist today with no schema change, and the call
  sites below are the only ones that need to change when it does become a
  column.

  Adding one: run this, take the id, put it in the list with a note.

    select p.id, p.username, u.email
      from public.profiles p
      join auth.users u on u.id = p.id
     where u.email in ('...');
*/

export const INTERNAL_USER_IDS = new Set([
  // richiirich525@icloud.com — Richard's own test account
  "d72f5f98-f6fd-4e21-af53-593048cd4a7c",
]);

export const isInternalId = (id) => !!id && INTERNAL_USER_IDS.has(id);

/*
  Deliberately only half applied, as of December 2026. The Explore list and
  /creators filter on this; scripts/prerender.js queries creations directly
  and does not, so a hidden account's films still get prerendered pages, still
  sit in the sitemap, and still answer a direct link. Nothing is broken by
  that, but it is a split state rather than an oversight: Richard has 14 films
  on the test account and has not yet decided whether they belong under his
  public profile or out of the index altogether. Whoever settles that should
  either move those rows to a real account, or teach the prerenderer this
  filter. Picking one is the point; this comment exists so the next person
  does not assume the gap is a bug and close it the wrong way.
*/

/* Filters a list of rows that each carry a user id, under either of the two
   names the tables use. */
export function withoutInternal(rows, key = "user_id") {
  if (!Array.isArray(rows)) return rows;
  return rows.filter((r) => !isInternalId(r?.[key] ?? r?.id));
}
