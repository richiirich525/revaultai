/*
  check-welcome — RevaultAI

  The number of free credits a new account gets is written in two places and
  nothing bound them together.

    api/claim-welcome-credits.js   WELCOME           what the server grants
    src/lib/genModels.js           WELCOME_CREDITS   what the site advertises

  They are both 60 today. Nothing would have told anybody if they stopped
  agreeing, and the failure is not loud: the site would keep saying 60 free
  credits on the pricing page, the signed-out generator and the email
  confirmation page, while accounts quietly received some other number.
  Somebody would have found out by counting.

  This is the same class of fault that check-margin exists for, where a price
  was set from a marketing page and disagreed with what fal actually charged.
  The lesson there was that two numbers meaning the same thing need something
  that reads both.

  Read as text rather than imported. The API module pulls in the Supabase
  client and genModels is fine on its own, but a regex over both keeps this
  check from depending on either one staying importable, which is exactly the
  sort of coupling that stops a check from running.
*/

import { readFileSync } from "node:fs";

const problems = [];

function number(label, path, pattern) {
  const src = readFileSync(new URL(path, import.meta.url), "utf8");
  const m = src.match(pattern);
  if (!m) {
    problems.push(`could not find the welcome credit figure in ${label}. If it moved or was ` +
                  `renamed, this check needs updating rather than deleting.`);
    return null;
  }
  return Number(m[1]);
}

function flag(label, path, re) {
  const src = readFileSync(new URL(path, import.meta.url), "utf8");
  const m = src.match(re);
  if (!m) {
    problems.push(`could not find the grant flag in ${label}.`);
    return null;
  }
  return m[1] === "true";
}

const granted = number("api/claim-welcome-credits.js", "../api/claim-welcome-credits.js",
  /^const WELCOME\s*=\s*(\d+)\s*;/m);
const advertised = number("src/lib/genModels.js", "../src/lib/genModels.js",
  /^export const WELCOME_CREDITS\s*=\s*(\d+)\s*;/m);

/*
  The flags, checked the same way and for a sharper reason than the numbers.

  If the server stops granting and the site keeps saying "60 free credits",
  every new account is told it has been given something it has not been
  given, and the first they learn otherwise is an empty balance. That is a
  worse failure than the two numbers disagreeing, so it fails the build too.
*/
const serverOpen = flag("api/claim-welcome-credits.js", "../api/claim-welcome-credits.js",
  /^const GRANT_OPEN\s*=\s*(true|false)\s*;/m);
const siteOpen = flag("src/lib/genModels.js", "../src/lib/genModels.js",
  /^export const WELCOME_GRANT_OPEN\s*=\s*(true|false)\s*;/m);

if (serverOpen !== null && siteOpen !== null && serverOpen !== siteOpen) {
  problems.push(
    serverOpen
      ? "the server grants welcome credits but the site advertises none, so nobody is told they exist."
      : "the server grants NO welcome credits but the site still advertises them. Every new account is being promised credits that never arrive."
  );
}

if (granted !== null && advertised !== null && granted !== advertised) {
  problems.push(
    `the server grants ${granted} welcome credits and the site advertises ${advertised}. ` +
    `One of them is lying to a new account.`
  );
}

if (problems.length) {
  console.error("check-welcome FAILED:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

console.log(
  serverOpen === false
    ? `check-welcome: the welcome grant is PAUSED, and no page offers it. ` +
      `${advertised} is the figure that returns when both flags go back to true.`
    : `check-welcome: the server grants ${granted} welcome credits and every page that ` +
      `says a number says ${advertised}.`
);
