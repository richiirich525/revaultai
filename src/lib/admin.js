/*
  admin — RevaultAI
  Who the interface offers admin screens to.

  ADMIN_EMAILS is exported because api routes can import from src/ (sitemap,
  build-pack and share-rehearsal already do) and the address is currently
  written out by hand in fourteen separate files. Two of those compare it
  case-sensitively and twelve lowercase it first, so they do not all agree
  about who the admin is. New code imports this list rather than adding a
  fifteenth copy.

  isAdmin only decides what gets rendered. Every admin API route must check
  again server-side with requireAdmin: the browser copy of this check ships
  in the bundle and a stranger can simply not run it.
*/

export const ADMIN_EMAILS = ["richardgarland999@gmail.com"];

export function isAdmin(user) {
  return !!user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase());
}
