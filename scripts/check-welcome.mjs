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

const granted = number("api/claim-welcome-credits.js", "../api/claim-welcome-credits.js",
  /^const WELCOME\s*=\s*(\d+)\s*;/m);
const advertised = number("src/lib/genModels.js", "../src/lib/genModels.js",
  /^export const WELCOME_CREDITS\s*=\s*(\d+)\s*;/m);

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
  `check-welcome: the server grants ${granted} welcome credits and every page that ` +
  `says a number says ${advertised}.`
);
