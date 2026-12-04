/*
  slowTask — RevaultAI

  The planning tools call a model and then wait. Scene Breakdown takes about
  fifty seconds, Coverage and Shot Director about thirty, Prompt Builder
  fifteen to twenty-five. Until now all four showed the same thing for the
  whole wait: a greyed-out button with a participle on it.

  Fifty seconds of that is long enough to decide it is broken. Four of the
  seven people who have ever generated anything here tried once and did not
  come back, and a dead button is one of the cheaper ways to lose somebody.

  Two separate problems, and they want different answers.

    Progress. The wait is real and cannot be shortened from the browser, so
    say what is happening and let a number move where the reader can see it. A
    changing second count is the part that proves the page is alive; the stage
    text is what makes the wait feel accounted for rather than merely endured.

    An end. A fetch with no timeout waits forever. A request hung for two
    minutes is not going to answer, and leaving the spinner up makes the tool
    look broken rather than the request.

  The stages are timed, not reported by the server, which it cannot do over a
  single JSON response. So they are written as estimates and the last one says
  "Still working" rather than "Nearly done": a progress message that claims to
  know how close it is, and is wrong, costs more trust than it buys.
*/

/* [secondsElapsed, text], ascending. The first entry shows immediately. */
export const SCENE_STAGES = [
  [0, "Reading the scene"],
  [8, "Finding the beats"],
  [20, "Breaking it into shots"],
  [35, "Writing the prompts"],
  [55, "Still working"],
];

export const COVERAGE_STAGES = [
  [0, "Reading the scene"],
  [7, "Choosing the setups"],
  [18, "Ordering the coverage"],
  [32, "Still working"],
];

export const DIRECTOR_STAGES = [
  [0, "Reading the shot"],
  [7, "Working out the camera"],
  [18, "Writing it up"],
  [32, "Still working"],
];

export const PROMPT_STAGES = [
  [0, "Reading your idea"],
  [6, "Choosing the craft"],
  [14, "Writing the prompt"],
  [26, "Still working"],
];

/*
  Calls onText about once a second with "Stage text, 12s", and returns a stop
  function. Call stop in a finally, so an early return cannot leave an
  interval running against an unmounted page.
*/
export function startProgress(stages, onText) {
  const began = Date.now();
  const textAt = (secs) => {
    let current = stages[0][1];
    for (const [at, text] of stages) if (secs >= at) current = text;
    return current;
  };
  const tick = () => {
    const secs = Math.floor((Date.now() - began) / 1000);
    onText(`${textAt(secs)}, ${secs}s`);
  };
  tick();
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}

/*
  POST JSON with a deadline. Never throws: the caller gets one of three
  outcomes, so a timeout can say something different from a network failure
  and the reader is told which happened.
*/
export async function postJson(url, { body, headers = {}, timeoutMs = 120000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data, timedOut: false };
  } catch (err) {
    if (err?.name === "AbortError") {
      return {
        ok: false,
        timedOut: true,
        data: {},
        error: `This took longer than ${Math.round(timeoutMs / 1000)} seconds and was given up on. Nothing was charged. Your scene is still here, so press Retry.`,
      };
    }
    return { ok: false, timedOut: false, data: {}, error: "Couldn't reach it. Check your connection and press Retry." };
  } finally {
    clearTimeout(timer);
  }
}
