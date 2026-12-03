/*
  genErrors — RevaultAI

  What a person should read when a take fails.

  falErrorText already pulls out everything fal actually gives us: the field
  names from a 422 body, the message from an error object. The problem is the
  case where fal gives us nothing. Its asynchronous failure webhook can arrive
  carrying one line of transport ("Unexpected status code: 422") and no body at
  all, and that line then went straight to the screen of somebody who had just
  written their first prompt. It is accurate and it is useless, and one of the
  four people who have ever generated here read it and did not come back.

  So this decides what to show when what we were handed was a number. Our own
  failure text, which the reconcile paths write for a reader, passes through
  untouched: this only catches the cases where the words came from a wire
  rather than from us.

  Deliberately not doing anything cleverer than a prefix match. Mapping status
  codes to guesses about cause would invent an explanation we do not have, and
  a confident wrong reason is worse for the reader than an honest vague one.
*/

const TRANSPORT_ONLY =
  /^(unexpected status code|request failed|fetch failed|network error|internal server error|service unavailable)\b/i;

export function humanFailure(msg) {
  const text = String(msg ?? "").trim();
  if (!text) return "Something went wrong at the generator. Your credits are back.";
  if (TRANSPORT_ONLY.test(text) || /^\d{3}$/.test(text)) {
    return "The generator refused this one and did not say why. A different prompt, or a shorter duration, usually clears it. Tell us if it keeps happening.";
  }
  return text;
}
