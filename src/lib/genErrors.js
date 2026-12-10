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

  WHAT WENT WRONG HERE, 2026-12-09

  The paragraph above says our own text passes through untouched and this only
  catches words that came from a wire. That was not true, and the gap cost us.

  generate-video writes "Rejected by the generation service — " and then
  appends whatever fal said. The prefix is ours; the tail is not. Nothing here
  looked past the prefix, so for eleven hours, while the fal balance was
  exhausted, 82 people were shown:

      Rejected by the generation service — User is locked.
      Reason: Exhausted balance. Top up your balance

  That tells a customer the business is out of money, and then tells them to
  top up a balance that is not theirs. It is also the sort of sentence that
  gets repeated.

  So there is now a second class. TRANSPORT_ONLY is about a message that says
  nothing useful; OPERATIONAL is about a message that says something true that
  is none of the reader's business. It is matched anywhere in the string
  rather than at the start, because the leak arrived in the tail.

  The replacement is honest rather than evasive: the fault is ours, their
  credits are back, and trying a different prompt will not help. Telling
  somebody to rephrase when the real problem is our billing wastes their
  afternoon.

  Content refusals still pass through in full. Somebody whose prompt was
  turned down needs to know why, and that is the one case where the
  provider's own words are the most useful thing we have.
*/

const TRANSPORT_ONLY =
  /^(unexpected status code|request failed|fetch failed|network error|internal server error|service unavailable)\b/i;

/*
  Our standing with the provider, in their words. None of these can be
  acted on by the person reading, and several of them disclose something
  about the business that a customer should not be handed.
*/
const OPERATIONAL =
  /(exhausted balance|insufficient (?:funds|balance|credit)|top up your balance|user is locked|account (?:is )?(?:locked|suspended|disabled|closed)|billing|payment required|quota (?:exceeded|exhausted)|api key|unauthorized|forbidden)/i;

export function humanFailure(msg) {
  const text = String(msg ?? "").trim();
  if (!text) return "Something went wrong at the generator. Your credits are back.";
  if (OPERATIONAL.test(text)) {
    return "The generator is temporarily unavailable. This one is on us, not your prompt, and your credits are back. Please try again shortly.";
  }
  if (TRANSPORT_ONLY.test(text) || /^\d{3}$/.test(text)) {
    return "The generator refused this one and did not say why. A different prompt, or a shorter duration, usually clears it. Tell us if it keeps happening.";
  }
  return text;
}
