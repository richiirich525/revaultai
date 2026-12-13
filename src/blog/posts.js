import { AFFILIATE_NOTE, partnerHref } from "../lib/partners.js";

// src/blog/posts.js — blog content lives here as plain data.
// To publish a new post: add an object to POSTS (newest first), push. The
// blog index, post pages, SEO tags, and sitemap all pick it up automatically.

export const POSTS = [
  {
    slug: "why-ai-films-get-rejected",
    title: "Why AI Films Get Rejected",
    seoTitle: "Why AI Films Get Rejected on RevaultAI, and How to Fix a Near Miss",
    description: "A person reviews every film submitted to RevaultAI, and a rejection now comes with the reason. The common near misses, the ones that are not fixable, and how to come back with a stronger cut.",
    date: "2026-12-04",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "7 min",
    faq: [
      ["Does RevaultAI tell you why a film was rejected?", "Yes. A person reviews every submission, and a rejection is sent with the reason written out. It arrives by email and also sits on your own profile beside the film, so you can still find it weeks later. Submissions are reviewed within 48 hours."],
      ["What is the most common reason an AI film gets rejected?", "Technical ones, and they are the easiest to fix. Video under 1080p, a visible watermark or platform border, a slideshow of static images with no motion, or a black frame or title card at the very start, which becomes the thumbnail. After those, a production note that is one line or missing."],
      ["Can you resubmit a film that was rejected?", "Usually yes. Most rejections are near misses: the resolution, the first frame, the production note, an unclear right. Fix the thing named in the reason, say what changed in the note, and send it again. A rejection for stolen material, a real person without consent, hate speech, illegal content or political misinformation is not a near miss and a recut will not change it."],
      ["What has to be in a production note?", "How the work was made. For a single generation that is usually the prompt itself. For a multi-shot film, a workflow description, your model choices, or the key creative decisions. There is no word count. The bar is whether another filmmaker could learn something from it."],
    ],
    content: `
<p>Most places you can post an AI film never tell you no. You upload, a recommendation system decides, and if nobody watches, you never find out why. RevaultAI works the other way. A person watches every submission before it goes live, and when a film is turned down, the rejection is sent with the reason written out.</p>

<p>That reason is the useful part. It means a rejection is usually a note rather than a verdict. This is what the reviewer is actually looking at, which problems are worth fixing, and which ones mean the film is not coming back.</p>

<p>All of it comes from <a href="/guidelines">the submission guidelines</a>. There is no second rubric behind them.</p>

<h2>The five things a reviewer checks</h2>

<p>The guidelines name five requirements, and they are checked in roughly this order because the first ones take seconds.</p>

<p><strong>A clear title.</strong> It should describe the work. "Untitled" and "Test" are the two that get noticed, and they are noticed badly, because a title that says nothing suggests a file rather than a film.</p>

<p><strong>Video quality.</strong> Minimum 1080p. No watermarks, no platform logos, no TikTok borders. No slideshows of static images: it has to move.</p>

<p><strong>A cinematic first frame.</strong> This one catches good filmmakers constantly. The thumbnail is generated from frame zero, so a black frame or a title card at the start becomes the image representing your film everywhere on the site. Open on a picture.</p>

<p><strong>A meaningful production note.</strong> How the work was made, which is covered on its own below.</p>

<p><strong>Original work.</strong> You must own or have rights to everything in it.</p>

<p>Notice what is not on that list: flawless. Experimental AI cinema is an accepted category in its own right, alongside films, animations, music visuals and narrative work. The question is not whether the film is perfect. It is closer to whether it is yours, whether it is a film rather than a reel of test generations, and whether we know how it was made.</p>

<h2>Hard no, or near miss</h2>

<p>The guidelines list what is not allowed. It helps to sort that list into two piles, because they need completely different responses.</p>

<p><strong>Not fixable with a better edit:</strong> stolen or plagiarized content, content depicting real people without consent, hate speech or discriminatory content, illegal content of any kind, and political content or misinformation.</p>

<p>If a film lands here, the answer is not a recut. A short built around a famous franchise character, a recognizable actor's face, or a track you did not make or license will not get through by trimming it. Replace the borrowed element entirely, or make something else.</p>

<p><strong>Worth fixing, and most rejections are these:</strong></p>

<p><strong>Spam or duplicate submissions.</strong> The same film twice, or a near-identical version of something already sent. If you have made a genuinely new cut, say what changed in the production note so it does not read as a repeat.</p>

<p><strong>Low-effort uploads with vague or missing prompts.</strong> Usually the work is fine and the packaging is the problem: one test shot with no context, or a note that reads like promotion rather than an account of how it was made.</p>

<p><strong>Anything technical.</strong> Resolution, a watermark, a border, a black first frame. Ten minutes in an editor.</p>

<p><strong>Rights that are not clear.</strong> Not stolen, just unresolved. Music you are unsure about, a reference image you did not make. Clear it up or swap it out.</p>

<h2>The production note that gets skipped</h2>

<p>Every submission needs a note describing how the work was made, and it is part of the submission rather than an extra.</p>

<p>Filmmakers skip it or write one line for two reasons. They think it has to be the exact prompt and they would rather not publish their prompts. Or they assume nobody reads it.</p>

<p>Neither holds. For a single generation the prompt usually is the note. For a multi-shot film it is not: a workflow description, your model choices, or the key creative decisions is exactly what is wanted. There is no word count. The bar the guidelines set is whether another filmmaker could learn something from it.</p>

<p>A good note answers a few plain questions:</p>

<p>What were you trying to make, in a sentence. How did you plan it, whether that was a script, a shot list or blocking. How did you get the shots, which tools, and what did you have to fight. What happened in the edit and the sound. And what in the film did you make yourself, versus what came from elsewhere with permission.</p>

<p>That last one quietly answers the rights question before anyone has to ask it.</p>

<h2>AI-generated is not outside copyright</h2>

<p>A model generating the pixels does not make the result free of anyone else's rights. If a prompt reproduces a protected character, if a voice sounds like a specific person, if a score is a recognizable track, the fact that a model was involved does not change whose work it is.</p>

<p>The guidelines put it in one line: you must own or have rights to the content you submit, and AI-generated content must be your original creative work.</p>

<p>A pass before you submit. Are the characters yours, or recognizably someone else's. Does anyone look or sound like a real person who has not agreed to it. Did you make the music, generate it with rights to use it, or license it. Is the story yours, or an adaptation you have permission for.</p>

<p>If any answer is "not sure," settle it before you submit rather than after.</p>

<h2>Reading the reason, and coming back</h2>

<p>Rejections are reviewed and sent within 48 hours, and the reason arrives by email. It also sits on your own profile next to the film, so it is still there in six weeks when the email is gone.</p>

<p><strong>Read it literally.</strong> If it points at the production note, the fix is the note, not a new grade on the film. If it points at the first frame, it is the first frame.</p>

<p><strong>Fix the cause, not the symptom.</strong> When a reason touches the film itself rather than its packaging, resist regenerating every shot and hoping. Most "this does not hold together" problems in AI film come from planning rather than generation: two shots that will not cut because the camera crossed the line, a character who changes between angles, a room that changes size because each shot was prompted at a different lens.</p>

<p>Plan the fix before spending another generation on it. You can <a href="/rehearsal">block the scene in the Rehearsal Studio</a> with no account: place your performers, put up to four cameras on the same performance, set the lens anywhere from 18mm to 100mm, and watch the 180 degree line flag a camera that has crossed to the wrong side. Export a storyboard sheet, an animatic MP4 rendered in your browser, or a share link, and check the cut works as a rough first. If the problem is the <a href="/blog/180-degree-rule-ai-video">line itself</a>, or a face that drifts between shots, <a href="/blog/ai-video-character-consistency">keeping a character consistent across shots</a> covers that side.</p>

<p><strong>Say what changed.</strong> When you resubmit, add a line to the note about what you fixed. "Replaced the score with an original track." "Re-blocked the dinner scene so both singles stay on one side of the line." It is the difference between a revision and what looks like a duplicate.</p>

<h2>Before you hit submit</h2>

<p>A short list, all of it from the guidelines. The film is original and yours. You hold the rights to every element in it: characters, faces, voices, music, script. No real person appears without consent. It is 1080p or better, with no watermark, no platform border, and actual motion rather than a slideshow. The first frame is a picture worth being the thumbnail. The title describes the work. The production note says how it was made. And if it is experimental, say what you were going for, because experimental is a category here rather than an excuse.</p>

<p>When it is ready, <a href="/become-creator">apply to become a creator</a>. You can upload the film or bring across one that already lives on your own YouTube or Vimeo. A person will watch it. If it is not accepted, you will be told what stopped it, and most of the time that is one thing.</p>
`,
  },
  {
    slug: "how-to-make-an-episodic-ai-series",
    title: "Make a Series, Not a Short",
    seoTitle: "How to Make an Episodic AI Series: Consistency, Structure and Release",
    description: "AI video is better suited to episodes than to one-off shorts, and far fewer people are making them. What to lock before episode one, how long an episode should be, and what it costs.",
    date: "2026-12-02",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "6 min",
    faq: [
      ["How long should an AI series episode be?", "Shorter than you think. Three to six minutes is the range that works, because an episode in that range is forty to sixty shots, which one person can actually finish in a week. The constraint is not ambition, it is that every shot has to be generated, chosen, and cut, and a twenty-minute episode is four times the work of a five-minute one with less than four times the payoff."],
      ["What is the hardest part of making a series with AI?", "Consistency across episodes rather than within them. Inside a single scene you can regenerate a shot until it matches the one before it. Three weeks later you will not remember which model you used, which reference image, which aspect ratio, or how you described the room. Write those down before episode one and the problem mostly disappears."],
      ["Should I switch models between episodes?", "No, unless you are willing for the look to change. Model choice affects the look of a series more than any prompt you write, because each model has its own way with skin, motion and light. Pick one for the series and stay on it, and if you must change, change between seasons rather than between episodes."],
      ["How much does an episode cost to generate?", "As a rough shape, a four-minute episode is around forty-five shots of five seconds, which is 225 seconds of finished footage. At two credits a second that is 450 credits, and in practice you will generate roughly half as much again in versions you do not use, so budget closer to 700. On RevaultAI's Studio pack pricing that is about $45 an episode."],
    ],
    content: `
<p>Almost everyone making AI films is making one-off shorts. A three-minute piece, posted once, watched once, and then the next one, unrelated to the last. It is the obvious thing to do and I think it is usually the wrong one.</p>

<p>The medium is better suited to episodes than it is to standalone shorts, and far fewer people are making them. That combination does not come along often.</p>

<h2>Why episodes suit this medium specifically</h2>

<p><strong>The unit of work matches.</strong> Generation produces short shots. A four-minute episode is somewhere around forty-five of them, which is a week of evenings. A ninety-minute film is more than a thousand, which is not a project, it is a career. Episodic structure is the only shape that lets one person finish something and then finish something else.</p>

<p><strong>It hides what AI is bad at.</strong> Long takes expose every artifact the model produces, and sustained performance is where generated acting falls apart. Episodic television has always cut faster than film, so writing for episodes pushes you toward exactly the rhythm that flatters the tools.</p>

<p><strong>It turns viewers into an audience.</strong> A one-off short gets watched and forgotten, however good it is. The second episode is the moment somebody stops being a person who saw your film and becomes a person waiting for the next one. Nothing else you can do produces that, and it costs nothing but continuing.</p>

<p><strong>You visibly get better.</strong> Episode four will be better than episode one. With a one-off, nobody sees that. With a series, the improvement is part of what people are watching, and audiences are unusually forgiving of a rough start when they can see the climb.</p>

<h2>Lock these before episode one</h2>

<p>The hard part of a series is not consistency within an episode. It is consistency across three weeks, when you have forgotten what you did.</p>

<p>Inside one scene you can regenerate a shot until it matches the one before it, because the one before it is on your screen. Between episode two and episode five, you are reconstructing decisions from memory, and you will reconstruct them wrong.</p>

<p>So write down five things before you generate anything:</p>

<p><strong>The cast.</strong> Reference images, saved, named, reused. Not a description you retype. "A woman in her forties with dark hair" produces a different woman every time you type it, and the audience will notice before you do.</p>

<p><strong>The locations.</strong> The same, and they matter more than people expect. A recurring set is the cheapest continuity you have, and it is also the cheapest production value: a room the audience recognizes does half the work of establishing where they are.</p>

<p><strong>The model.</strong> Pick one and stay on it. Model choice shapes the look of a series more than any prompt you write, because each one has its own way with skin, motion and light. Changing model between episodes reads as a different show.</p>

<p><strong>The frame.</strong> Aspect ratio and grade, decided once. 16:9 or 2.39, warm or cool, and then never think about it again.</p>

<p><strong>The title card.</strong> Same type, same timing, every episode. It is twenty minutes of work that makes eight episodes feel like one thing.</p>

<p>Put all five on one page. Not for posterity, and not because it is artistic. Because in three weeks you will need to reproduce episode one's look without guessing, and a page of notes is the difference between doing that in five minutes and spending an evening on it.</p>

<h2>What an episode should look like</h2>

<p>Keep it short. Three to six minutes. Shorter than feels right, especially at the start.</p>

<p>Open cold, twenty to forty seconds, on a question rather than an establishing shot. Then three or four beats. Then end on a hook rather than a resolution.</p>

<p>That last one is the whole game and people skip it constantly. The hook is the only reason anybody comes back, it costs nothing to generate, and a resolved ending actively tells the audience they are finished with you.</p>

<h2>Shoot the series, not the episode</h2>

<p>This is the discipline that separates a series from a run of related shorts, and it is borrowed directly from television.</p>

<p>Generate recurring elements in batches rather than episode by episode. All your establishing shots of the main location in one session. Your lead's three standard framings, wide, medium and close, in one session. They will match each other far better than versions made three weeks apart, and you will spend fewer credits getting there, because you are iterating on one setup instead of rediscovering it four times.</p>

<h2>Release</h2>

<p>A fixed cadence beats bursts of quality. Weekly is ideal, every two weeks is sustainable, and sustainable is what matters, because the series that stops after episode three teaches your audience not to invest in the next one.</p>

<p>Publish the first two episodes together. One episode is a short film. Two is a series, and the second one is what proves to a stranger that you intend to keep going.</p>

<h2>What it costs</h2>

<p>Rough shape, so you can plan rather than find out. A four-minute episode is around forty-five shots of five seconds, which is 225 seconds of finished footage. At two credits a second that is 450 credits.</p>

<p>Then add the versions you throw away. In practice you will generate about half as much again as you keep, more on the shots that carry the scene and less on cutaways. Call it 700 credits an episode, which on Studio pack pricing is about $45.</p>

<p>Budget two or three attempts on any shot the scene depends on, and one attempt on anything that is there for rhythm. Spending your whole balance perfecting a cutaway is the most common way to run out before the ending.</p>

<h2>The part nobody is competing for</h2>

<p>There is already an episodic drama running in the RevaultAI gallery, Hollow Springs, six episodes deep. It is the only thing on the site that gives anyone a reason to come back next week, and that is not a coincidence of quality. It is what the form does.</p>

<p>Making a series is more work than making a short, but it is not more work per episode, and it is the only structure where the work compounds. Every episode makes the next one cheaper, because the cast exists, the locations exist, and the look is already decided.</p>

<p>Start with two episodes. If nobody watches them, you have lost a fortnight and learned how to make your shorts better. If somebody does, you have the one thing a short film can never give you, which is a second chance at the same audience.</p>
`,
  },
  {
    slug: "how-to-score-an-ai-short-film",
    title: "How to Score an AI Short Film",
    seoTitle: "How to Score an AI Short Film: Music, Temp Tracks and Sound",
    description: "Your picture is cut and it still feels flat. Usually that is the silence, not the shots. How to choose music for an AI short, when to cut to it, and how to license it properly.",
    date: "2026-11-25",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "5 min",
    faq: [
      ["Can I use any music in an AI short film?", "No. Commercial recordings are licensed for listening, not for publishing over your pictures, and using one will usually get the film claimed or muted on YouTube and can get it removed from festivals. You need music that is cleared for synchronization, which means either a library with a license that covers it, something in the public domain, or a piece you commissioned."],
      ["Should I cut to the music or score to the cut?", "Cut to the music when the sequence is rhythmic and has no dialogue, such as a montage or a title sequence, because matching picture to an existing beat is far easier than bending music to an existing edit. Score to the cut when the scene has performance in it, because reshaping a performance to fit a track will always look like the tail wagging the dog."],
      ["Does AI video generate its own audio?", "Some models do. Veo 3.1 generates audio along with the picture, which gives you diegetic sound, meaning the sound that belongs to the world of the shot. That is a different job from score, and you will usually want both."],
      ["Where do I get music I can legally use?", "A subscription library is the normal answer for short films, because one fee covers everything you publish while the subscription is live. We use Epidemic Sound and recommend it, and that link pays us a commission if you subscribe."],
    ],
    content: `
<p>You finish the cut, you watch it back, and it is flat. The shots are the ones you planned, the continuity holds, the performances are as good as the model gave you. It still feels like a slideshow.</p>

<p>Nine times out of ten that is the silence. Picture carries about half of what an audience experiences, and an AI short tends to arrive with none of the other half, because nothing in the generation pipeline is thinking about sound.</p>

<h2>Two different jobs, often confused</h2>

<p>There are two kinds of audio in a film and they solve different problems.</p>

<p><strong>Diegetic sound</strong> belongs to the world of the shot: footsteps, rain, a door, the room itself. Some models now produce this for you. Veo 3.1 generates audio along with the picture, which is often the reason to pick it for a shot. What you get is the sound of the thing you asked for.</p>

<p><strong>Score</strong> does not belong to the world. Nobody in the scene can hear it. Its job is to tell the audience how to feel about what they are seeing, and no video model will ever produce it for you, because it is a decision about the film rather than about the shot.</p>

<p>Generated audio will not give you a score, and a score will not fix a scene that has no room tone. You want both, and they come from different places.</p>

<h2>Lay a temp track early, and distrust it</h2>

<p>Put music under the edit as early as you can stand. A sequence that reads as disjointed in silence will often turn out to be fine once there is something holding it together, and you will stop re-rolling shots that were never the problem.</p>

<p>The danger is real though, and it has a name. Temp love is what happens when you have heard a piece under your pictures forty times and nothing else sounds right afterward. Professional editors get caught by it constantly. The defense is simple: try two or three completely different pieces early, so you learn what the scene wants rather than what you happened to drop in first.</p>

<h2>Which way round to work</h2>

<p>If the sequence is rhythmic and has no dialogue, a montage, a title sequence, a transformation, cut the picture to the music. Find the track first, mark its accents, and place your cuts on them. This is enormously easier than the reverse, and it is where AI shorts tend to look their best anyway, because short rhythmic shots hide the weaknesses that long takes expose.</p>

<p>If the scene has performance in it, do the opposite. Lock the picture, then find music that fits it. Reshaping a performance to fit a track always shows.</p>

<h2>The licensing part, which is not optional</h2>

<p>You cannot use a commercial recording. Not a short piece of one, not with credit, not because the film is free. A recording is licensed for listening, not for publishing underneath your pictures, and the practical consequences arrive quickly: the film gets claimed or muted on YouTube, festivals will not accept it, and if you ever sell it you have sold something you did not have the right to.</p>

<p>What you need is music cleared for synchronization. In practice that means a subscription library, something genuinely in the public domain, or a piece you commissioned.</p>

<p>For a short film a subscription library is almost always the right answer, because one fee covers everything you publish while it is live, and you are not negotiating per track for a film that might make nothing. We use <a href="${partnerHref('epidemic-sound', 'blog-scoring')}" target="_blank" rel="noopener noreferrer nofollow sponsored">Epidemic Sound</a> and recommend it: the catalog is large enough that you can audition several directions for one scene, the license covers the places films actually get published, and the sound effects library matters as much as the music, which brings us to the next part.</p>

<p style="font-size:0.85em;opacity:0.7">${AFFILIATE_NOTE}</p>

<h2>Sound effects do more work than the score</h2>

<p>If you only have time for one pass, do effects rather than music. A shot with the right footsteps, the right room, and air in it reads as real. The same shot with a beautiful score and no room tone reads as a screensaver with a soundtrack.</p>

<p>Three things carry most of the weight. Room tone, which is the sound of the space with nobody doing anything, laid under everything so the silence between sounds is not digital silence. Movement, which is footsteps and clothing and anything a body does. And transitions, where a sound that starts before the cut or carries over it will join two generated shots more convincingly than any amount of matching in the picture.</p>

<h2>Three rules worth keeping</h2>

<ul>
<li><strong>Do not score everything.</strong> Music that never stops stops meaning anything. Silence before a cue is what gives the cue its force.</li>
<li><strong>Let dialogue breathe.</strong> If you have recorded lines, the score comes down under them, every time, no exceptions.</li>
<li><strong>Start the cue early or late, never on the cut.</strong> Music that begins exactly on a picture edit announces itself. A beat before or after and it feels inevitable instead.</li>
</ul>

<h2>Putting it together</h2>

<p>The Recording Studio handles the dialogue side: a scene read aloud in your characters' own voices, with a voice locked in the Vault the same way a face is. Finish assembles the picture and hands you an edit that opens in your own editor, which is where the music and effects passes belong, because that is the work no browser tool should be pretending to do for you.</p>

<p>Score last, effects first, and lay something under the cut long before you think you are ready. The flat version of your film is usually three sound passes away from the one you imagined.</p>
`,
  },

  {
    slug: "what-an-ai-short-film-actually-costs",
    title: "What an AI Short Film Actually Costs",
    seoTitle: "AI Short Film Cost: What 90 Seconds Really Costs to Generate",
    description: "The real cost of an AI short is not the finished footage, it is the attempts. Worked numbers for a 96-second scene, and the one habit that halves the bill.",
    date: "2026-11-18",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "5 min",
    faq: [
      ["How much does it cost to make an AI short film?", "Less than people expect for the footage you keep, and more than they expect for the footage you throw away. On RevaultAI a finished 96-second scene costs between roughly 35 and 75 dollars in credits, depending on whether you draft first. The spread comes almost entirely from how many attempts each shot takes."],
      ["Is it cheaper to generate at a lower resolution first?", "Usually, yes. Drafting finds the shots that do not work at a fraction of the price, so the expensive tier only ever runs on shots you already know are good. The worked example in this article comes to about half the cost that way."],
      ["What is the cheapest model on RevaultAI?", "MiniMax H3 Max Draft (480p), at 1 credit per second. A five-second test on it is five credits, which is around thirty cents. It is the right place to find out whether a shot reads before paying for the version you keep."],
      ["Do failed generations cost credits?", "A generation that fails outright is refunded automatically. One that completes and simply is not what you wanted still costs what it costs, which is the real argument for testing cheaply first."],
    ],
    content: `
<p>Ask what an AI short film costs and you usually get the price of one clip, which is the least useful number available. The clip you keep is never the expense. The expense is the eleven you did not keep, and nobody budgets for those because nobody plans to make them.</p>

<p>Here is the arithmetic as it actually works out.</p>

<h2>The unit is the second, not the clip</h2>

<p>Credits are charged per second of output, at a rate that depends on the model. Nothing else is billed: no render fees, no per-project charge, no subscription. A ten-second shot costs exactly twice a five-second one on the same model.</p>

<p>That makes a single shot easy to price and a film surprisingly hard to, because the length of the finished film tells you almost nothing about what it cost to arrive at.</p>

<h2>One shot, four ways</h2>

<p>Take one eight-second shot and run it on different models:</p>

<ul>
<li><strong>MiniMax H3 Max Draft (480p)</strong> at 1 credit per second: 8 credits, roughly 51 cents.</li>
<li><strong>Wan 2.6 Fast</strong> at 2 credits per second: 16 credits, roughly a dollar.</li>
<li><strong>Kling 4.0</strong> at 4 credits per second: 32 credits, about two dollars.</li>
<li><strong>Seedance 2.5 Long take (720p)</strong> at 12 credits per second: 96 credits, about six dollars.</li>
</ul>

<p>Those are at the Studio pack rate, where a credit is 6.4 cents. On the smallest pack a credit is 10 cents, so everything is roughly half again as much.</p>

<p>None of those numbers is frightening. The film is still expensive, and the reason is the multiplier nobody writes down.</p>

<h2>Attempts per keeper</h2>

<p>This is the number that decides your budget. Not the model, not the resolution, not the length. How many times you generate a shot before one of them is good enough to cut.</p>

<p>Three is a reasonable working figure for a shot you have planned properly. Six or more is normal for a shot you have not: a crowded frame, a complicated camera move, two people interacting, anything where you are hoping rather than specifying.</p>

<p>Multiply it out. A twelve-shot scene at eight seconds a shot is 96 seconds of finished film. On Kling 4.0 that is 384 credits for one attempt at every shot. At three attempts each it is 1,152 credits, which is about 74 dollars.</p>

<h2>The habit that halves it</h2>

<p>Now run the same scene differently. Do the first two attempts at every shot on the cheapest tier, purely to find out which framings and actions actually work. Then run one final pass on the good model, only on the shots you have already proven.</p>

<ul>
<li>Two draft passes: 12 shots, 8 seconds, 1 credit per second, twice over, is 192 credits.</li>
<li>One final pass on Kling 4.0: 384 credits.</li>
<li><strong>Total: 576 credits, about 37 dollars.</strong></li>
</ul>

<p>Half the cost, same finished film, and you saw every shot twice before committing to it. The draft tiers exist for this and almost nothing else. Both Seedance versions have a 480p draft at half the rate of their 720p tier for the same reason.</p>

<p>Draft output is not for delivery. It is for answering one question: does this shot read? A shot that fails at 480p will fail at 1080p more expensively.</p>

<h2>The cost that does not show up on the bill</h2>

<p>Everything above assumes you knew what you were shooting. The largest avoidable expense in AI filmmaking is generating in order to decide, rather than generating because you have decided.</p>

<p>Breaking the scene into shots, planning coverage, staging the blocking, checking continuity across prompts and picking the model for each shot are all free, with no account needed for most of them. They are free deliberately. Every decision you make before the first paid generation is a decision you are not paying a model to make badly on your behalf.</p>

<p>A filmmaker who blocks a scene first and generates second typically needs two or three attempts a shot. One who opens the generator with a sentence and an intention needs a lot more, and the difference lands entirely on the card.</p>

<h2>Budgeting a real project</h2>

<p>A workable rule for a planned scene, at the Studio rate:</p>

<ul>
<li>Work out your finished seconds. Twelve shots at eight seconds is 96.</li>
<li>Price one full pass on the model you intend to deliver on.</li>
<li>Double it for drafts and re-runs. Triple it if the scene is crowded, fast, or has several people interacting.</li>
<li>Add about 1 credit per thousand characters if you are recording dialogue in locked voices.</li>
</ul>

<p>For most short scenes that lands somewhere between thirty and eighty dollars. A five-minute film made of such scenes is a few hundred, not a few thousand, and the variance within that range is almost entirely about preparation rather than about which model you chose.</p>

<h2>One last thing worth knowing</h2>

<p>A generation that fails outright is refunded automatically. A generation that completes and is merely disappointing is not, because the model did the work. That asymmetry is the whole argument for the free tools: the expensive mistakes are the ones that succeed technically and fail creatively, and those are caught by thinking, not by spending.</p>
`,
  },

  {
    slug: "long-take-or-second-shot-ai-video",
    title: "Long Take or Second Shot: Keeping a Scene Going",
    seoTitle: "Long Takes in AI Video: 30 Seconds, or Continue the Shot",
    description: "Two ways to make an AI video scene run past five seconds: one long take, or a shot continued from the frame the last one ended on. What each costs, what carries over, and when to pick which.",
    date: "2026-11-11",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "4 min",
    faq: [
      ["How long can a single AI video take be?", "On RevaultAI, Kling 4.0 and Seedance 2.5 both run up to thirty seconds in one generation. Most other models cap at five, ten or fifteen seconds. Anything longer than the cap has to be built from more than one take."],
      ["Is one long take cheaper than several short ones?", "No. Credits are charged per second of output, so thirty seconds costs the same whether it arrives as one take or three. The difference is what a mistake costs: re-running a ten-second shot costs a third of re-running a thirty-second one."],
      ["Can I continue a shot from where the last one ended?", "Yes. Part 2 opens the next shot on the frame the last one ended on and carries the cast, model, framing and length across, with the previous prompt as editable text."],
      ["Why did my character change when I continued a shot?", "Most models drop reference photos when a starting frame is attached, so the frame is kept and the locked character is not. The MiniMax H3 Max tiers are the exception and hold both at once, which is why a chained shot that has to keep a face belongs on those."],
    ],
    content: `
<p>A scene that runs longer than five seconds used to mean cutting, whether you wanted a cut or not. That is no longer true, and there are now two ways to keep going. They cost the same and they fail in completely different ways, which is the part worth understanding before you spend anything.</p>

<h2>What one long take actually buys you</h2>

<p>Inside a single generation, continuity is free. The face does not drift, the coat does not change color, the light does not jump, because nothing is being decided twice. Every frame comes out of one pass. That is the whole argument for the long take, and it is a strong one: the problems that make AI filmmaking hard are almost all continuity problems between generations.</p>

<p>Kling 4.0 runs up to thirty seconds in one take at 1080p, at 4 credits per second. Seedance 2.5 Long take (720p) also reaches thirty seconds, at 12 credits per second, with camera control and reference handling that Kling 4.0 does not have. Everything else in the catalog stops at five, ten or fifteen seconds.</p>

<h2>Where thirty seconds goes wrong</h2>

<p>A long take asks the model to hold an idea for a long time, and models drift. Thirty seconds is six times as much opportunity for a hand to go wrong, a background figure to walk through a wall, or the camera to do something you did not ask for.</p>

<p>It is also the expensive way to be wrong. On Kling 4.0 a 30-second take is 120 credits. Three ten-second takes come to the same 120 credits in total, but when one of them fails you re-run that one for 40 and keep the other two. Fail a thirty-second take at second twenty-six and you pay the whole 120 again.</p>

<p>That is the real trade. Not cost, which is identical per second, but the size of the unit you are gambling.</p>

<h2>The other way: continue from the last frame</h2>

<p>Part 2 takes a finished take and opens the next one on the frame it ended on. The cast, the model, the framing and the length all carry across, and the prompt comes with it as editable text, so you change the action rather than retyping the scene.</p>

<p>The frame is what makes this work. A starting frame is a much stronger instruction than any description: the room, the light, the wardrobe and the position in the shot are all simply there, because the model is looking at them rather than reading about them. Two shots joined on a shared frame match in a way that two independently generated shots almost never do.</p>

<h2>What carries, and the one thing that does not</h2>

<p>There is a catch worth knowing before you build a sequence this way. Most models drop reference photos when a starting frame is attached. The frame is kept, the locked character is not, and from the model's point of view the person in the next shot is whoever happens to be in that first frame.</p>

<p>Often that is enough, because the frame shows the face. It is not enough when the character turns, or starts off screen, or the shot opens on their back. The MiniMax H3 Max tiers are the exception here: they hold a reference set and an exact opening frame at the same time, at one, two and three credits per second across 480p, 768p and 1080p. If a chained shot has to keep a face, that is where it belongs.</p>

<h2>Picking one</h2>

<p>Use a long take when the shot is one continuous thing and a cut would be a lie: an unbroken camera move, a single action playing out, a performance that needs to breathe. The reason to hold it in one generation is that any join would be visible.</p>

<p>Use continued shots when the scene changes its mind. A new beat, a reframe, a reaction, anything you might want to re-roll on its own. You are buying the ability to be wrong cheaply, and to stop and look before committing to the next piece.</p>

<p>Most scenes want both. Hold the thing that must not be cut in one take, then continue out of it for whatever comes next.</p>

<h2>Plan the frame you are going to leave on</h2>

<p>If you already know a shot is going to continue, the last frame stops being an afterthought and becomes the handover. A take that ends mid-gesture, or on motion blur, or with the subject half out of frame, hands the next shot a bad opening. One that ends on a held, readable frame hands it a good one.</p>

<p>The End Frame panel lets you choose that frame rather than accept whatever the final instant happened to be, and Part 2 uses your choice when there is one. It is a small habit that costs nothing and saves re-running the shot after it.</p>

<h2>Before you spend anything</h2>

<p>Both approaches reward knowing what the shot is before you pay for it. Block it in the Rehearsal Studio, where positions, camera and timing cost nothing to change, and the question stops being whether a long take will hold and becomes whether this particular scene needs one.</p>
`,
  },

  {
    slug: "shoot-a-conversation-scene-ai-video",
    title: "How to Shoot a Conversation Scene With AI Video",
    seoTitle: "Shot Reverse Shot in AI Video: Shoot a Conversation Scene",
    description:
      "Shot reverse shot for AI video: block the master, hold the 180-degree line, match lens and height, and plan the reactions so separate generations cut together.",
    date: "2026-11-02",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "4 min",
    faq: [
      ["What is shot reverse shot?", "Alternating singles of two people in conversation, filmed from the same side of the 180-degree line so their eyelines meet across the cut. It is the default grammar of a dialogue scene, and an audience reads it without noticing it is there &mdash; until it breaks."],
      ["Why don't my AI conversation shots cut together?", "Usually one of three things: the cameras crossed the 180-degree line, so both people appear to look the same way; the lens or camera height changed between the two singles, so the room appears to change size; or something in the set moved between generations. All three are blocking decisions, and all three are cheaper to fix before you generate than after."],
      ["How many shots does a conversation need?", "At minimum a master that establishes where both people are, a single on each person, and reactions for the lines that land. The reactions are the ones most people skip and editors reach for most."],
      ["Can I plan this without spending credits?", "Yes. The Rehearsal Studio is free and needs no account. Blocking saves in your browser as you work, and you can export a captioned storyboard sheet or an animatic MP4 without signing in. A share link made without an account lasts 30 days; signing in makes it permanent."],
    ],
    content: `
<p>Two people talking is the first scene most filmmakers write and the last one AI video gets right. Not because a model cannot make a face talk. Because a conversation is never one shot. It is a master, two singles and a handful of reactions, each one its own generation, and nothing in any single generation knows what the others did.</p>

<p>Cut them together and the problems show up at once. She looks screen right, he looks screen right too, and suddenly they are both talking to someone off camera. Her single is on a 35mm, his is on an 85mm, and the room changes size between cuts. The table moves. The wine glass changes hands.</p>

<p>None of that is a model problem. It is a blocking problem, and it gets solved before you generate.</p>

<h2>Block the master first</h2>

<p>Decide where both people are before you write a prompt. Who sits where, who stands, when. The master is the map every other shot is read against. If you cannot draw it on a napkin, the singles will not agree with each other. <a href="/blog/block-a-scene-before-you-generate">How to block a scene before you generate it</a> covers this in full.</p>

<h2>Pick a side of the line and stay there</h2>

<p>Draw a line through both actors. Every camera in the scene stays on one side of it. Then her eyeline goes screen right in her single, and his goes screen left in his, and the cut reads as two people looking at each other. Cross the line and the audience loses the room. More in <a href="/blog/180-degree-rule-ai-video">the 180-degree rule for AI video</a>.</p>

<h2>Match lens and height across the singles</h2>

<p>Singles are a pair. Give them the same lens and the same camera height, and write both into each prompt in the same words. A pair that matches reads as one conversation. A pair that does not reads as two scenes edited together.</p>

<p>The master is exempt from this, and should be. A master can move and reframe &mdash; the dinner argument starter in the studio opens on a 50mm at chest height and rises to a looser 35mm as the man stands, because otherwise he leaves the frame. What has to match is the pair you cut between.</p>

<h2>Keep the performance fixed and move the camera</h2>

<p>Coverage cuts together because the performance does not change between angles. Only the camera does. On a real set that is simply what happens; in AI video you have to engineer it, so hold every other variable still: same wardrobe, same set, same light, same beat in the action. A character held by reference helps here &mdash; see <a href="/blog/ai-video-character-consistency">how to keep characters consistent in AI video</a>.</p>

<h2>Plan the reactions</h2>

<p>The listening shot is the one an editor reaches for most often and the one people forget to generate. For every line that lands, plan the face that hears it. Reactions are short, they are cheap, and they hide almost every cut you are unsure of.</p>

<h2>Sound is its own pass</h2>

<p>Dialogue that has to stay in sync across separate generations is a different problem from blocking, and it does not solve itself. <a href="/blog/ai-video-dialogue-and-sound">How to get usable dialogue and sound out of AI video</a> walks through it.</p>

<h2>Rehearse it before you pay for it</h2>

<p>This is what the <a href="/rehearsal">Rehearsal Studio</a> is for. Open the dinner argument, which is already blocked: two people seated at a table, one of them standing up halfway through. Add up to four cameras to the same performance and switch between them &mdash; the performance stays put, only the angle changes, which is the whole reason coverage cuts together.</p>

<p>Each camera reports its own shot size, lens and subject. The 180-degree line is drawn for you, eyelines are read back in words, and the plan says so the moment a camera crosses to the wrong side. When the blocking is right, take it out as a captioned storyboard sheet, an animatic MP4 rendered in your own browser, or a share link &mdash; see <a href="/blog/get-the-blocking-out-storyboard-animatic-share">getting the blocking out</a>.</p>

<p>It is free, it saves in your browser as you work, and you do not need an account for any of it. A share link made without one lasts 30 days; signing in makes it permanent. Catching a crossed line here costs nothing. Catching it after you have generated both singles costs two generations.</p>

<p><strong>Start here:</strong> <a href="/rehearsal">open the dinner argument in the Rehearsal Studio</a>.</p>
`,
  },
  {
    slug: "kling-4-on-fal-pricing-and-what-shipped",
    title: "Kling 4.0 Is on fal: What It Costs, and What Actually Shipped",
    seoTitle: "Kling 4.0 Pricing on fal: Cost Per Second, Real Specs and API Status",
    description:
      "Kling 4.0 is live on fal at $0.157 a second. Here is what it costs against Seedance 2.5 and Kling 3.0, which announced features made it into the shipped model, and what we found when we tested whether the API works.",
    date: "2026-11-01",
    author: "Richard Garland",
    category: "News",
    readingTime: "4 min",
    faq: [
      ["Is Kling 4.0 available through an API yet?", "Not as of 1 November 2026. It runs in fal's playground and through fal Agent, but there is no endpoint to call from your own code. We tested this rather than assuming it: a real fal endpoint has an input schema, so an empty request body comes back rejected with a 422. We sent empty bodies to nine plausible Kling 4.0 endpoint names across three naming conventions, and every one of them was accepted into the queue instead of rejected, which is what happens when fal has no schema to check against because the app is not there. Every endpoint we already use returned the 422 in the same run."],
      ["How much does Kling 4.0 cost?", "On fal, $0.157 per second at 720p and $0.235 per second at 1080p. Reference-to-video with video references costs less per second, $0.094 at 720p and $0.141 at 1080p, but it bills input plus output with a minimum of twice the output length, so a short clip built from long reference footage is not the bargain the per-second figure suggests."],
      ["Does Kling 4.0 do 4K?", "Kuaishou announced 4K output. fal lists 720p and 1080p only. Either 4K is coming later or it is reserved for a tier fal does not carry; until somebody publishes a 4K generation, treat it as announced rather than shipped."],
      ["Is Kling 4.0 cheaper than Seedance 2.5?", "Substantially. Seedance 2.5 is billed by token rather than by second, and at 720p in a 16:9 frame that works out to roughly $0.46 a second. Kling 4.0 is $0.157 for the same resolution, with audio included in both. That is close to a third of the price."],
    ],
    content: `
<p>On 30 September we wrote about Kling 4.0 from Kuaishou&rsquo;s announcement and said plainly that nobody outside the beta had used it, ourselves included. It is now on fal. This is the follow-up with numbers instead of claims, including the one number that matters most to anyone planning to build on it: you cannot call it from code yet.</p>

<h2>What it costs</h2>

<p><strong>Corrected November 11, 2026.</strong> This paragraph originally gave a 720p and 1080p price split, and a lower rate for reference-to-video, taken from the documentation page. Reading fal's own pricing API for each endpoint gives a different answer, and that is the one below.</p>

<p>fal prices Kling 4.0 at <strong>$0.157 per second, flat</strong>. The same rate applies to all four endpoints, text-to-video, image-to-video, reference-to-video and the edit path, and it does not change between 720p and 1080p. There is no premium for the higher resolution, which makes 1080p the sensible default rather than an upgrade to weigh. Reference-to-video still bills input alongside output with a floor of twice the output length, so feeding it thirty seconds of reference to get five seconds back costs more than the per-second rate suggests.</p>

<p>Set against the alternatives, that is the story of this release:</p>

<ul>
<li><strong>Seedance 2.5</strong> at 720p costs roughly $0.46 a second. Kling 4.0 is about a third of that, and both generate audio.</li>
<li><strong>Kling 3.0 Pro</strong> is $0.14 a second. Kling 4.0 is twelve percent more and brings native audio, six times the maximum length and ten keyframes.</li>
</ul>

<p>A twelve percent premium over the previous generation is unusual. Most model releases cost more than what they replace. This one is close to free, and the thing it undercuts by three times is the model most people reach for when they want a long take with sound.</p>

<h2>What shipped, and what only got announced</h2>

<p>Comparing the September announcement against fal&rsquo;s own model pages is worth doing, because two of the biggest numbers have not survived the trip.</p>

<p><strong>Confirmed:</strong> three to thirty seconds in a single generation. 21:9, 16:9, 1:1 and 9:16. Native stereo audio covering dialogue, singing, sound effects and ambience, with lip sync. Up to ten keyframe images. For reference-to-video, up to ten images, five videos totalling thirty seconds, and seven elements, to a ceiling of fifteen assets, with up to three elements carrying a voice. Image-to-video takes a start frame, middle frames and an end frame.</p>

<p><strong>Not confirmed:</strong> the announcement promised 4K output. fal lists 720p and 1080p. The announcement promised two-minute output through multi-shot continuation; fal describes three to thirty seconds per generation with multi-shot prompts dividing that length between shots, which is a different thing. Neither absence proves the capability is vapor &mdash; a provider carries what a provider carries &mdash; but if you were planning around 4K or around two minutes, plan around 1080p and thirty seconds instead.</p>

<h2>The API is not live, and here is how we know</h2>

<p>fal&rsquo;s Kling 4.0 overview page says API access is coming soon. fal&rsquo;s own announcement said API access is open to all customers. Those cannot both be true, so we measured it.</p>

<p>Every endpoint on fal has an input schema. Send one an empty request body and it rejects you with a 422, because the schema says a prompt is required and there is no prompt. That is the behavior we rely on to check, without spending anything, that the model names in our code still point at something real.</p>

<p>We sent empty bodies to nine candidate names for Kling 4.0 &mdash; text, image and reference endpoints across the three naming conventions fal uses for different model owners. Not one came back rejected. All nine were <em>accepted into the queue</em> and handed back a request id. In the same run, every endpoint we already generate with returned the 422 as expected.</p>

<p>An endpoint with a schema cannot accept an empty body. The only way to be waved through is for there to be no schema to check against, which happens when the application does not exist. Kling 4.0 is real, it runs in fal&rsquo;s playground and through fal Agent, and there is nothing to call from your own code.</p>

<p>One footnote, since we got it wrong before we got it right: that empty-body check is only safe for names that exist. For a name that does not, the queue accepts a job rather than refusing one. We queued twenty-seven of them learning this. If you want to ask whether an endpoint is real without submitting anything, read its price instead &mdash; a GET to fal&rsquo;s pricing API returns a figure for a live endpoint and nothing for an imaginary one, and changes no state at all.</p>

<h2>What to do now</h2>

<p>If you want to see what the model does, fal&rsquo;s playground is open and so is their Agent. That is enough to judge whether its motion and its audio are worth planning a film around.</p>

<p>If you are waiting to generate with it here, so are we. The pricing is already worked out on our side and the wiring is a short job once there is an endpoint; it is not a question of effort, only of fal shipping the API. We check on a schedule and this post gets updated the day it changes.</p>

<p>In the meantime the thing worth absorbing is the price. A model that produces thirty seconds with lip-synced audio for fifteen cents a second changes what is affordable about a long take. Most of the reasons to cut away from a performance in AI video have been technical rather than dramatic &mdash; the model could not hold the shot, or holding it cost too much. That excuse is getting thinner.</p>

<p class="editorial-note">Prices and specifications read from fal&rsquo;s model pages on 1 November 2026 and liable to change. For the capability-by-capability read of what Kuaishou announced, see <a href="/blog/kling-4-what-it-changes-for-filmmakers">Kling 4.0: what it actually changes for filmmakers</a>.</p>
`,
  },
  {
    slug: "be-in-the-movie-cast-yourself-crew-memory-cinema",
    title: "Be in the Movie: Cast Yourself, Bring Friends, Film a Day",
    seoTitle: "Cast Yourself in an AI Movie: Locked Character From One Selfie",
    description:
      "One photo becomes a character that stays you from shot to shot. Draw it, put it in a scene, send a link and have friends land in the same shot, capture several angles from your phone, and film a day you actually had.",
    date: "2026-10-25",
    author: "Richard Garland",
    category: "News",
    readingTime: "8 min",
    faq: [
      ["Do I need an account to cast myself?", "No. Upload one photo and you get a locked character and four drawings of it without signing in at all. The pack waits under a random token and moves into your Vault the moment you sign up, drawings included. An account is needed for scenes, because a scene spends credits and anonymous spending cannot be metered honestly."],
      ["How does it keep looking like me across different shots?", "On upload, a vision pass writes a fixed description of your face, build, distinguishing features and clothing. That description is written once and never edited \u2014 not by you, not by us \u2014 and every later prompt reuses it word for word alongside your reference photos. The description is the part that holds; a photo alone drifts."],
      ["Can somebody put my face in a scene without asking?", "No, and this is the rule the whole thing is built around: nobody is ever cast from a photo somebody else uploaded of them. A friend who wants you in a scene sends you a link; you add your own photo, or pick a character you already have, and that acceptance covers that one scene. Memory Cinema needs a standing pass you grant from your own character, which you can withdraw whenever you like and which lapses on its own in two weeks."],
      ["Why does Memory Cinema not film my days automatically?", "Because a job that filmed every day overnight would eventually render the worst day of somebody's year while they slept, and spend their credits doing it. A day sits as a draft until you tap to film it. You see what it costs before it is spent, and a day you would rather not keep is a day you simply never film."],
      ["What is the difference between a phone capture and the booth?", "Coverage. One photo makes a character that holds up from one angle; several make one that survives the camera moving. A phone capture walks you through named angles \u2014 straight on, three-quarters each way, both profiles, chin up and down, head to feet \u2014 shot on your phone while your laptop watches them arrive. The booth on the lot is the same mechanism with an operator and better light, and a pack captured there records that it was."],
    ],
    content: `
<p>Until this week everything on this site helped you make a film about somebody else. Characters you invented, performers you blocked, a scene you wrote. That is still most of what is here and it is not going anywhere.</p>

<p>This week there is a second thing: you, on screen.</p>

<h2>Cast Yourself</h2>

<p>Upload one photo of your face. A vision pass writes a description of what is actually in the photograph &mdash; face, build, distinguishing features, what you are wearing &mdash; and that description becomes a <strong>locked character pack</strong>. Locked means written once and never edited afterwards, by you or by me. Only the name is yours to set.</p>

<p>That sounds like a restriction and it is the whole point. The reason a generated person drifts between shots is that nothing fixes who they are: each prompt describes them slightly differently and the model obliges. A pack that cannot be edited is a description that cannot drift, and every prompt from then on reuses it word for word next to your reference photos. The photos alone are not enough. The words are what hold.</p>

<p>No account needed to do this. The pack waits under a random token and moves into your Vault when you sign up.</p>

<p>Three gates run before a pack exists at all: one face in the frame, an adult, and not somebody well known. Every uncertain answer refuses rather than proceeds. I want to be straight about what those gates are: they are a vision model's judgment, which is a first line of defense and not a sufficient one. Apparent age from a photograph is unreliable in both directions and no model recognizes every public figure. The code is shaped so that putting a dedicated service behind those two checks is changing one function rather than unpicking the route, and that is what happens before any of this is pushed hard.</p>

<h2>Animate Yourself</h2>

<p>The same character, drawn. Six mediums &mdash; cel-shade, comic halftone, Sunday funnies, stop-motion clay, watercolor wash, pencil rough &mdash; each rendering a set of poses that are recognizably one person rather than six loosely related strangers. Four of the set is free without an account; the full eight needs one.</p>

<p>No studio names anywhere in the presets, and none accepted in a prompt. A medium is a medium. "Cel-shade" describes a technique that predates every company that might be named next to it, and a preset that borrowed somebody's house style would be a liability dressed up as a feature.</p>

<p>Output made without an account carries a stamped mark saying what it is and that it was generated. Not C2PA &mdash; a real content credential needs a certificate issued to the company, and claiming provenance without one would be worse than not claiming it. The seam where a proper signer goes is marked in the code and the mark that is there today is honest about being a watermark and nothing more.</p>

<h2>Scenes with other people</h2>

<p>Pick a look and a beat, then choose whether it is just you or two or three of you. Choose more than one and instead of shooting, you get a link.</p>

<p>Whoever opens it sees who asked, what the look is, what happens in the scene, and how many seats are left. They add their own photo and land in the shot. If they already have a character of their own, they pick it instead and skip the camera entirely &mdash; which is the duet: two locked identities, both already in films of their own, in one frame.</p>

<p>Nothing is shot and nothing is charged until everybody is in. The host presses the button.</p>

<p>Here is the rule all of that is built around, and it is worth stating in full: <strong>nobody is ever cast from a photo somebody else uploaded of them.</strong> Not a friend's camera roll, not a group shot, not a tagged photo. Everybody in a scene built their own pack from their own face. It makes the feature slower to feel magical than the alternative, and the alternative is building locked identity packs of people who never agreed to one. The invite is also pinned to the scene people accepted: the look and the beat are read back off the invite when it is shot, so a host cannot collect faces for one scene and then film a different one.</p>

<h2>Several angles, and the booth</h2>

<p>One photo makes a character that holds up from one angle. Several make one that survives the camera moving, which matters most in exactly the scenes where two faces share a frame.</p>

<p>The problem is that the camera is never on the machine you are working at. A laptop has one bad webcam pointing up your nose; the good camera is the phone in your pocket. So a capture is a session with a six-character code. Open it on the laptop, open the link or type the code on your phone, and shoot the angles it names &mdash; straight at the camera, three-quarters each way, both profiles, chin up, chin down, head to feet. The laptop lights each one up as it lands. Four angles including the front one is enough to build from.</p>

<p>The booth on the lot is the same mechanism with an operator at a console and lighting that is not a kitchen window. A pack captured there records that it was, and the database refuses a booth capture that has no operator behind it, because a studio marking that any caller could claim would be worth nothing.</p>

<p>Every frame runs the same three gates, not just the first. A capture that checked one photo and waved seven through would be a seven-frame hole in a one-frame control. What it does <em>not</em> do is verify that the frames are the same person &mdash; nothing here can tell your profile from your brother's, and comparing two prose descriptions would produce a number that looks like a control and is not one. So it is not done and it is not claimed.</p>

<h2>Memory Cinema</h2>

<p>Pick a day. Write one line about what happened. Drop in up to six photos from it. Choose a genre and who plays you, and film it.</p>

<p>The line is the part that matters, and the photos are the set. A picture of a parking structure and a picture of a hospital corridor describe the same afternoon as a triumph or a catastrophe, and nothing in an image tells you which. So the photos are read for where you were, what time the light says it was, what the weather did and what was physically happening &mdash; and the prompt that reads them is told in as many words not to describe any person identifiably. Not their face, not their build, not their clothes, not even how many of them there are. A face in a camera roll is not a casting decision.</p>

<p>Which leaves the thing the obvious version of this feature gets wrong. A life film wants the people in your life in it. The rule above says they cannot be, unless they say so. So: somebody appears as themselves only if they built their own character and handed you a standing pass for it. A pass is a link you send, not a search by email &mdash; a product that can find somebody by their email address is a product that leaks who is on it. They pick which character. They can withdraw it at any moment, it lapses on its own in two weeks, and deleting their character destroys it outright.</p>

<p>That pass is checked on the server at the moment of filming, not when the day was saved, because the moment the face is used is the only moment consent has to be true. If somebody in a day has withdrawn, the day is refused rather than quietly filmed smaller. Being handed a film you have to notice is wrong is worse than being told.</p>

<p>Everybody else stays in the writing. "Lunch with my mother" films as a woman having lunch, from no reference photograph &mdash; a description, not a likeness. There is no third category.</p>

<p>And a day stays a draft until you ask for it. No overnight job, nothing rendered while you sleep, nothing charged until you tap. A nightly premiere would be a better growth mechanic and a worse product: the first morning somebody wakes up to a rendered version of the worst day of their year is the morning that feature ends.</p>

<h2>What is not here</h2>

<p>The brief this came from wanted a life film assembled from your texts, your location history and your voice notes. A web page cannot reach any of that. No browser gets your messages; camera roll and location history need a native app with operating-system permissions. What is here is what you hand over deliberately, which is more work for you and is also the consent.</p>

<p>There is no gallery of life films, no season passes, no nightly premiere. Those are a surface rather than a feature and they are worth building when there are days in the system to put in them. Duetting a stranger's film from the gallery is not here either: nothing currently shows which character a take was shot from, and exposing that would hand out a pointer to somebody's locked face to anybody who can see the take. The link version works today and exposes nothing.</p>

<p>And the honest headline: all of this was verified against local databases and test harnesses rather than in production. Seven migrations and about fifteen endpoints, checked by deliberately breaking them to confirm the checks catch it. That found real problems before anyone met them &mdash; every scene was being sent a duration the model does not accept, so not one of them would have rendered; deleting a character left its capture frames in storage with nothing pointing at them. It will not have found everything. If you hit something, the contact page reaches me directly.</p>

<p><strong>Start here:</strong> <em>Cast Yourself</em> under Be in it yourself, or Memory Cinema if you would rather film today than a genre.</p>
`,
  },
  {
    slug: "get-the-blocking-out-storyboard-animatic-share",
    title: "Getting the Blocking Out: Storyboards, Animatics and a Link",
    seoTitle: "Export AI Previz: Storyboard Frames, Animatic Video, Share Link",
    description:
      "The Rehearsal Studio can now hand the blocking over: a captioned storyboard sheet, an animatic MP4 rendered in your browser, and a link that opens the scene for anyone. Free, no account.",
    date: "2026-10-21",
    author: "Richard Garland",
    category: "News",
    readingTime: "6 min",
    faq: [
      ["How do I export a storyboard from the Rehearsal Studio?", "Press Export storyboard, in the Cameras panel or inside the full-screen stage. You get one sheet with a frame from every camera at the current moment, each captioned with its shot size, lens, subject and timecode. It downloads straight to your machine, costs nothing and needs no account. Export from the full-screen stage rather than the small panel if you want the frames sharper: the renderer sizes itself to its container, so a bigger view means a bigger frame."],
      ["Can I export an animatic of my blocking?", "Yes. Export animatic renders the timeline as a playable MP4 at twelve frames a second, dropping to eight for a thirty-second scene. It encodes in your own browser using a WebAssembly build of ffmpeg, so nothing is uploaded and no credits are spent. It covers the camera you have selected; switch camera and export again for another angle."],
      ["Can I share a rehearsal with someone who has no account?", "Yes, and since 22 October 2026 you do not need one either. Share a link gives you a URL that opens the whole scene for anyone, signed in or not, and what they get is their copy to change freely without touching yours. Made without an account, a link works for 30 days and you can make three a day; sign in and it never expires and there is no limit. A share is reachable by its link and not otherwise, so nobody can browse a list of what has been shared."],
    ],
    content: `
<p>A rehearsal that cannot leave the page it was made on is a sketch on a napkin. You can block a scene properly in the Rehearsal Studio &mdash; performers and cameras over a timeline, shot sizes and eyelines read back at you &mdash; and until this week the only way out was to generate a shot or save a shot list. If what you wanted was to show somebody the plan, there was nothing to show them.</p>

<p>Three ways out now, all free and none of them touching credits.</p>

<h2>A storyboard sheet</h2>

<p><strong>Export storyboard</strong> gives you one sheet with a frame from every camera on the scene, taken at whatever moment the playhead is sitting on. Each frame is captioned with what that camera is actually seeing &mdash; <em>A-cam &middot; Medium close-up &middot; 50mm on Ruth &middot; 4.0s</em> &mdash; under a header naming the scene, how many angles, the time and the set.</p>

<p>One file rather than a folder of numbered JPEGs, because a storyboard is a thing you read in order, and because a browser download of several files at once is a permission prompt nobody enjoys. Print it, email it, drop it in a deck.</p>

<p>One practical note: the frame is whatever resolution the 3D view happens to be. The renderer sizes itself to its container, so a storyboard exported from the full-screen stage is considerably sharper than one from the panel beside the plan. If the sheet is going anywhere that matters, step onto the set first.</p>

<h2>An animatic</h2>

<p><strong>Export animatic</strong> renders the timeline as a playable MP4 &mdash; the blocking actually moving, at twelve frames a second, which is the animatic convention. A thirty-second scene drops to eight to keep the capture manageable.</p>

<p>It encodes in your own browser, using a WebAssembly build of ffmpeg. Nothing is uploaded, nothing is generated, no credits are spent. The scene is stepped through a frame at a time and read off the canvas, so a ten-second shot takes a few seconds to capture and a few more to encode. Progress shows on the button.</p>

<p>It covers the camera you have selected. Switch camera and export again for the reverse, which is also the honest way to check that two angles cut together: watch them back to back before either one has cost anything.</p>

<h2>A link</h2>

<p><strong>Share a link</strong> gives you a URL that opens the whole scene &mdash; blocking, cameras, set, lighting, timeline &mdash; for anyone you send it to, with no account at their end. What they get is their copy. They can drag your performers somewhere else and it will not touch yours.</p>

<p>Making a link needs an account. Opening one never does. That asymmetry is deliberate and worth being straight about: an endpoint that lets anyone write a blob of data is free storage for whoever finds it, and an owned row is one that can be counted and deleted. The half that matters to the person receiving the link stays open.</p>
<p><strong>Update, 22 October 2026.</strong> That last paragraph was the wrong conclusion from a correct premise, and it has been changed. The premise still holds: an unauthenticated endpoint accepting a blob of JSON really is free storage for whoever finds it. But the answer to that is metering, not a sign-in. Making a link now needs no account: the server counts anonymous links per caller per day — three — and gives them a 30-day life, so the thing an account buys is stated honestly rather than charged at the door. Signing in removes the limit and the expiry. The scene is also sanitized on the server now rather than only in the browser, which is a straightforward improvement the old design never had an excuse for skipping.</p>

<p>A share is reachable by its link and not otherwise. There is no way to browse a list of what people have shared, which took slightly more care to build than the obvious version would have and seemed worth it.</p>

<h2>Three other things that landed with them</h2>

<p><strong>The studio opens on a blocked scene.</strong> Three starter scenes &mdash; a walk-and-talk, a dinner argument, a standoff &mdash; each with real multi-keyframe blocking rather than two people standing still on an empty floor. The dinner argument plays in the page header, so the first thing you see is a scene being rehearsed. Load any of them from <em>Start from</em>, or take an empty stage if you would rather.</p>

<p><strong>Your work survives a refresh.</strong> Blocking is saved in your browser as you go, so a closed tab no longer throws it away. An account is still what makes it permanent and reachable from another machine, but losing an hour of work to a stray keystroke is no longer one of the costs of not having one.</p>

<p><strong>The shoot button says what it costs.</strong> <em>Shoot this angle &middot; from 8 credits</em>, rather than making you find that out on the next page. It says <em>from</em> because the real price depends on which model you pick, and the studio genuinely does not know that yet.</p>

<div class="cta-inline">
<strong>Block a Scene and Take It With You</strong>
<p>Drag performers and cameras, step onto the set in 3D, then export a storyboard, an animatic or a link. Free, no credits, no account needed.</p>
<a class="cta-btn" href="/rehearsal">Open the Rehearsal Studio</a>
</div>

<h2>Honest limits</h2>

<ul>
  <li><strong>The animatic is stand-ins, not footage.</strong> It is gray performers in a gray room. That is the point &mdash; it is for timing and coverage, not for showing a client what the film looks like. None of it is ever sent to a model, because a model shown a stand-in copies the stand-in.</li>
  <li><strong>The storyboard captures one moment.</strong> One frame per camera at the playhead, not a frame per beat. If you want three moments, export three sheets.</li>
  <li><strong>A shared scene cannot carry a generated set.</strong> Those live behind the account that made them, so a share drops the reference rather than sending the other person somewhere they have no access.</li>
  <li><strong>There is still no before-and-after.</strong> Pairing a rehearsal frame with the shot it became is the obvious next thing and it is not built yet.</li>
</ul>

<h2>And one correction</h2>

<p>While this was being built, the pricing page was found to be serving two of its three prices as rubbish in the HTML &mdash; "$15" arriving as a stray fragment of markup &mdash; because of how the page was assembled before being sent. Anyone with JavaScript running saw the right numbers; search engines and anything without it did not. It is fixed, and the build now refuses to produce a pricing page whose prices are missing, which is the sort of check that should have existed before the bug rather than after it.</p>

<h2>Frequently Asked Questions</h2>

<h3>How do I export a storyboard from the Rehearsal Studio?</h3>
<p>Press Export storyboard, in the Cameras panel or inside the full-screen stage. You get one sheet with a frame from every camera at the current moment, each captioned with its shot size, lens, subject and timecode. It downloads straight to your machine, costs nothing and needs no account. Export from the full-screen stage rather than the small panel if you want the frames sharper: the renderer sizes itself to its container, so a bigger view means a bigger frame.</p>

<h3>Can I export an animatic of my blocking?</h3>
<p>Yes. Export animatic renders the timeline as a playable MP4 at twelve frames a second, dropping to eight for a thirty-second scene. It encodes in your own browser using a WebAssembly build of ffmpeg, so nothing is uploaded and no credits are spent. It covers the camera you have selected; switch camera and export again for another angle.</p>

<h3>Can I share a rehearsal with someone who has no account?</h3>
<p>Yes. Share a link gives you a URL that opens the whole scene for anyone, signed in or not, and what they get is their copy to change freely without touching yours. A share is reachable by its link and not otherwise, so nobody can browse a list of what has been shared.</p>
<p><em>Updated 22 October 2026: making a link no longer needs an account either. Without one a link lasts 30 days, three a day; signing in removes both limits.</em></p>

<p class="editorial-note">Shipped 21 October 2026. For what the studio is for in the first place, see <a href="/blog/block-a-scene-before-you-generate">how to block a scene before you generate it</a>.</p>
`,
  },
  {
    slug: "rehearsal-studio-update-direct-blocking",
    title: "Rehearsal Studio Update: Grab Anyone, Step Onto the Set",
    seoTitle: "RevaultAI Rehearsal Studio Update: Direct Blocking in 3D",
    description:
      "The Rehearsal Studio now lets you drag performers and cameras directly, on the plan and in 3D, with a full-screen stage you can change from the inside. What shipped, and what hasn't.",
    date: "2026-10-18",
    author: "Richard Garland",
    category: "News",
    readingTime: "6 min",
    faq: [
      ["Do I need an account to use the Rehearsal Studio?", "No. Blocking, cameras, sets, lighting, the timeline, the full-screen 3D stage, exporting a storyboard or an animatic, and sharing a link are all free and need no sign-in. An account is what makes things permanent: a saved rehearsal you can come back to from any machine, and share links that never expire. Credits are only spent when you generate actual video. A call to action on this site said 'sign-in required' for over a year. It was wrong, and it has been corrected."],
      ["Can I move performers in the 3D view?", "Yes, as of 18 October 2026. Click any performer in the 3D preview or the full-screen stage and drag them across the floor; the move is written as a keyframe at wherever the playhead is sitting, exactly as dragging on the overhead plan does. Cameras can be picked up the same way in the orbit view, where they appear as objects standing in the room. Rotation is still done by the ring handle on the plan."],
      ["What is the full-screen stage in the Rehearsal Studio?", "A view of your scene at full screen, with the 3D room as the whole picture rather than a panel beside the plan. You can orbit it from outside to see where your cameras are standing, or fly the camera you are actually shooting with using W A S D, which writes every adjustment to the timeline as a mark. It now carries its own controls for cameras, performers, set and lighting, so you do not have to leave it to change anything."],
    ],
    content: `
<p>The Rehearsal Studio could already do considerably more than most people using it ever found. That is not a compliment to the Rehearsal Studio. It is the diagnosis.</p>

<p>Six performers, four cameras, thirty-seven directed actions, thirteen camera moves, sixteen sets, lighting, eyeline reads and a live 180-degree warning &mdash; all of it there, much of it two scrolls below the thing you were looking at, or behind a word nobody uses outside a film set. I had a reviewer go through the page properly. They came back with eighteen problems. Most of them were not missing features. They were features you could not get to.</p>

<p>This is what shipped today.</p>

<h2>Grab Anyone</h2>

<p>You can now pick up a performer and put them somewhere else. Not a small dot handle beside them &mdash; the person. On the overhead plan, in the 3D preview, and inside the full-screen stage. Cameras work the same way, including in the orbit view where they stand in the room as objects you can walk up to.</p>

<p>Drag at a scrubbed moment and a keyframe is written there, which is how the studio has always worked. What changed is that you no longer have to find the handle first.</p>

<p>One detail that matters more than it sounds: hit areas are now measured in screen pixels rather than stage units. The plan is drawn at about 460 pixels wide beside the camera view and about 300 inside the stage, and it zooms to fit whatever is in the scene. Sizing a grab target in stage units means it is comfortable at one zoom level and a pinprick at another. Sizing it in pixels means a performer is the same size under your finger wherever the plan happens to be drawn. There is a grab cursor, a hover highlight on whatever you are about to pick up, and text selection is off over the whole diagram, so a drag that misses no longer highlights the paragraph behind it.</p>

<h2>Step Onto the Set</h2>

<p>The full-screen stage used to be a picture you could walk a camera through and nothing else. Its own hint text told you to add cameras "in the panel below." There was no panel below. That sentence had been sitting there since the stage shipped.</p>

<p>The stage now has controls, on a panel inside it: cameras, performers, set and lighting, with the action picker and the camera moves where you can reach them. Add a third camera without leaving. Change the lens, drop the camera to floor height, swap the set, swing the key light around the room &mdash; all while looking at the room rather than at a form.</p>

<h2>The Bug That Wasn't What It Looked Like</h2>

<p>The review reported that opening the stage triggered an empty "leave page?" prompt from the browser, and asked for it to be removed, since the stage is on the same page.</p>

<p>Opening the stage cannot trigger that prompt. It sets a flag; nothing navigates. What was actually happening: if you load the studio directly, open the stage, cannot find the way out, and press the browser's Back button, you leave the site &mdash; and because there is unsaved blocking, the browser asks you to confirm. The prompt was real. The cause was somewhere else entirely.</p>

<p>Deleting the warning would have hidden the symptom and thrown away the thing that stops you losing an hour of blocking to a stray keystroke. Instead the stage now puts an entry on the browser's history when it opens, so <strong>Back closes the stage</strong> and returns you to the studio, and tidies that entry away if you leave by the button or by Escape. The unsaved-work warning stays where it belongs.</p>

<p>Worth writing down because it generalizes: a bug report is an observation plus a theory, and the theory is the part that is often wrong. Fix the observation.</p>

<h2>It Was Never Behind a Sign-In</h2>

<p>The most prominent button on the page was "Sign in to save." On a tool that is free and needs no account, that is the worst possible first impression &mdash; it reads as a wall. It is now a quiet secondary, the headline says <strong>free, no account needed</strong>, and the primary action is "Step onto the set."</p>

<p>While checking that, I found a call to action on another page of this site telling readers that blocking required a sign-in. It never has. That has been corrected too.</p>

<p>To be exact about what costs what: blocking, cameras, sets, lighting, the timeline and the stage are free, unlimited, and need no account. An account saves a rehearsal. Credits are spent only when you press <em>Shoot this angle</em> and generate real video, and the price is shown before you confirm. That button now says so on the page instead of leaving you to find out.</p>

<h2>Readability, Measured Rather Than Guessed</h2>

<p>The small gray monospace text that labels most of this tool was running at a contrast ratio of 3.53 to 1 against the page background. The brand purple used for section labels was at 3.35. The accessibility standard for text that size is 4.5. Both failed, and I had never measured either.</p>

<p>Both are now the same two colors, lightened until they pass: 6.79 and 8.65. Body text went up a point, buttons went up a point, and the roughly forty identical-looking chip buttons are now grouped under headings &mdash; Lens, Camera height, Light, Frame shape &mdash; instead of running together in one wall. Selected chips are filled rather than tinted, so you can see what is on at a glance. The timeline follows you down the page instead of scrolling away the moment you go to adjust a performer.</p>

<p>Every piece of jargon now has a hover tip. Not "35mm" but what a 35mm lens does to a room. The clipped "CAM" label at the bottom of the plan flips above the camera instead of being cut in half by the frame.</p>

<h2>Honest Limits</h2>

<p>The review asked for more than this, and the rest has not been built. Named plainly, because a feature list that only lists wins is marketing:</p>

<ul>
<li><strong>No live path recording.</strong> You cannot yet drag a performer around while the scene plays and have the walk recorded in real time, the way walking the camera works.</li>
<li><strong>No multi-camera switching.</strong> Cameras cannot be watched side by side and cut between live to produce a rough edit.</li>
<li><strong>No dialogue or sound</strong> on the timeline, so timing is not yet driven by lines.</li>
<li><strong>Lighting does not change over time.</strong> There are presets and a direction, but no keyframes, and no placeable practical lamps.</li>
<li><strong>No export.</strong> No animatic video, no storyboard frames, no share link. The blocking leaves as a prompt and a shot list, or not at all.</li>
<li><strong>No rotation in 3D.</strong> You can move a performer in the room but you still turn them with the ring on the plan.</li>
</ul>

<p>Three things the review asked for already existed and are worth pointing at, since finding them was the whole problem: camera moves (dolly, truck, pan, arc, crane, zoom, each written as two draggable marks on the timeline), the thirty-seven directed actions, and live warnings for crossing the 180-degree line, mismatched eyelines and a performer walking through furniture.</p>

<div class="cta-inline">
<strong>Block a Scene Without Spending Anything</strong>
<p>Drag performers and cameras, step onto the set in 3D, and turn every angle into a prompt. Free, no credits, no account needed.</p>
<a class="cta-btn" href="/rehearsal">Open the Rehearsal Studio</a>
</div>

<h2>Why This Rather Than Features</h2>

<p>It is more satisfying to add a thing than to make an existing thing reachable. The changelog looks better. But a capability nobody can find is worth the same as a capability that does not exist, and it costs more, because you are maintaining it.</p>

<p>If you tried the Rehearsal Studio before and bounced off it, the honest answer is that it probably was not you. Try it again. If something is still in the way, the most useful thing you can send me is the sentence that confused you.</p>

<h2>Frequently Asked Questions</h2>

<h3>Do I need an account to use the Rehearsal Studio?</h3>
<p>No. Blocking, cameras, sets, lighting, the timeline and the full-screen 3D stage are free and need no sign-in. An account is only needed to save a rehearsal so you can come back to it later, and credits are only spent when you generate actual video. A call to action on this site said 'sign-in required' for over a year. It was wrong, and it has been corrected.</p>

<h3>Can I move performers in the 3D view?</h3>
<p>Yes, as of 18 October 2026. Click any performer in the 3D preview or the full-screen stage and drag them across the floor; the move is written as a keyframe at wherever the playhead is sitting, exactly as dragging on the overhead plan does. Cameras can be picked up the same way in the orbit view, where they appear as objects standing in the room. Rotation is still done by the ring handle on the plan.</p>

<h3>What is the full-screen stage in the Rehearsal Studio?</h3>
<p>A view of your scene at full screen, with the 3D room as the whole picture rather than a panel beside the plan. You can orbit it from outside to see where your cameras are standing, or fly the camera you are actually shooting with using W A S D, which writes every adjustment to the timeline as a mark. It now carries its own controls for cameras, performers, set and lighting, so you do not have to leave it to change anything.</p>

<p class="editorial-note">Shipped 18 October 2026. For the method this tool is built on, see <a href="/blog/block-a-scene-before-you-generate">how to block a scene before you generate it</a>.</p>
`,
  },
  {
    slug: "180-degree-rule-ai-video",
    title: "The 180-Degree Line, and Why AI Video Breaks It",
    seoTitle: "The 180-Degree Rule in AI Video: Screen Direction",
    description: "Why AI video breaks the 180-degree rule by default, how to state screen direction in a prompt, and how to check a scene before you spend credits on it.",
    date: "2026-10-14",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "8 min",
    faq: [
      ["What is the 180-degree rule in AI video?", "It's the continuity rule that keeps your camera on one side of an imaginary line drawn through the two subjects of a scene. Staying on that side keeps each character in a consistent position on screen, so cuts feel coherent. Crossing it flips their positions and makes the scene feel disjointed. It matters more in AI video than live action, because each shot is generated independently with no memory of where the camera stood for the last one."],
      ["Why do my AI video shots not cut together?", "The most common cause is screen direction. If you did not state frame position and eyeline in each prompt, the model chose independently for each shot, so there is a good chance one of them faces the wrong way. The second most common cause is mismatched reverse pairs: two shots on the right side of the line will still refuse to cut if one is an 85mm and the other a 24mm, or if the camera heights differ."],
      ["How do I specify screen direction in a video prompt?", "State both halves: where the person sits in frame and which way they look. 'Medium close-up of Mara, positioned frame-left, looking off toward frame-right' and then the reverse as its mirror, 'Vance, positioned frame-right, looking off toward frame-left.' For movement, name the direction of travel and keep it the same in every shot of that journey."],
    ],
    content: `
<p>Two people are talking. You cut from one to the other, and suddenly they're both looking the same way, as if addressing someone standing off to the side. Nobody in the audience says "that camera crossed the axis." They just feel the scene come loose.</p>

<p>That's the 180-degree line, and it's the oldest rule in continuity editing. It's also the rule AI video breaks more often than any other, for a reason that has nothing to do with the models being bad at their job.</p>

<h2>What the line actually is</h2>

<p>Draw an imaginary line through the two people in your scene. Keep the camera on one side of it for every shot, and their positions on screen stay consistent: she's always frame-left looking right, he's always frame-right looking left. The audience builds a map of the room without being told, and every cut confirms it.</p>

<p>Step across that line for one shot and the map inverts. She's now frame-right. His eyeline points the same direction hers did. The cut reads as two people in different rooms, or as one of them having silently swapped places.</p>

<p>It applies to anything with direction, not just conversation. A car driving screen-right keeps driving screen-right until you show it turn. A character walking toward a door walks the same way in every shot of that journey. Cross the line and your car appears to reverse, your character appears to double back.</p>

<h2>Why AI video breaks it by default</h2>

<p>Here's the part that matters, and it's specific to generated footage.</p>

<p>On a set, the camera is <em>physically somewhere</em>. To cross the line you have to pick the camera up, walk it around the actors, and put it down on the other side &mdash; and somebody whose entire job is continuity will stop you. Screen direction is inherited from physics. You get it right by default and have to work to get it wrong.</p>

<p>In AI video, every shot is generated from nothing. The model has no memory of where the camera stood for the previous shot, because there was no camera and there was no previous shot. Each clip is an independent act of imagination that happens to be about the same characters. <strong>Screen direction isn't inherited from anything. If you don't state it, the model picks one, and it picks independently every time.</strong></p>

<p>So the odds are roughly a coin flip per shot. Generate a wide, a single on her, and a single on him without specifying direction, and there's a decent chance at least one of them faces the wrong way. That's not the model failing. It's the model being asked a question you never answered.</p>

<p>Which means the 180-degree rule is <em>more</em> important in AI filmmaking than on a set, not less. The thing that used to be automatic is now the thing you have to carry yourself.</p>

<h2>What it looks like when it goes wrong</h2>

<p>You'll rarely spot it as "the axis broke." You'll notice symptoms:</p>

<ul>
  <li><strong>The conversation feels like two monologues.</strong> Both characters look the same way, so neither appears to be addressing the other.</li>
  <li><strong>A character seems to have moved</strong> between cuts without walking anywhere.</li>
  <li><strong>The edit feels choppy and you blame the pacing.</strong> You shorten the shots, which makes it worse, because the problem was never rhythm.</li>
  <li><strong>Something is wrong and you can't name it,</strong> so you regenerate shots at random hoping one of them fixes the feeling.</li>
</ul>

<p>That last one is expensive. People burn a lot of credits re-rolling a shot that was fine, because the problem was the relationship between two shots rather than anything inside either one.</p>

<h2>How to state screen direction in a prompt</h2>

<p>Say where the person is in frame and which way they face. Both halves, every shot.</p>

<p>Not this:</p>

<p><em>"Medium close-up of Mara, tense, listening."</em></p>

<p>This:</p>

<p><em>"Medium close-up of Mara, positioned frame-left, looking off toward frame-right. Tense, listening."</em></p>

<p>Then the reverse on the other character has to be the mirror of that:</p>

<p><em>"Medium close-up of Vance, positioned frame-right, looking off toward frame-left."</em></p>

<p>She looks right, he looks left, and they appear to be looking at each other. Get those two the same way around and the scene falls apart no matter how good either shot is.</p>

<p>For movement, say the direction of travel and keep it: <em>"walking left to right across frame"</em> stays left to right in every shot of that walk.</p>

<h2>Let the master be the anchor</h2>

<p>When you're deciding which shot is "right," the answer is almost always the wide.</p>

<p>The master establishes the geography &mdash; it's the shot that tells the audience where everyone is. Every closer shot should conform to it. If your over-the-shoulder disagrees with your master, move the over-the-shoulder, not the master.</p>

<p>This sounds obvious and gets reversed all the time, because the close-up is usually the shot you care about more, so it's the one you defend. Shoot the wide first, decide your side of the line from it, and treat it as the authority for everything that follows.</p>

<h2>Matching reverses is a separate problem</h2>

<p>Two shots can both sit on the correct side of the line and still refuse to cut together, because a reverse pair has to match in more than direction.</p>

<p><strong>Focal length.</strong> An 85mm single on her against a 24mm single on him won't feel like two halves of the same conversation. The compression is different, so the faces sit in space differently and the backgrounds fall away at different rates. Pick one lens for the pair.</p>

<p><strong>Camera height.</strong> If one reverse is at eye level and the other is slightly above, you've accidentally made a statement about who has power in the scene. Sometimes that's exactly what you want. If you didn't choose it, it's noise.</p>

<p><strong>Distance.</strong> In AI video this one does most of the work, because shot size and apparent lens both follow from how far back the camera stands. Reverses that are the same distance from their subject tend to match. Reverses at different distances rarely do.</p>

<h2>When crossing the line is fine</h2>

<p>It's a rule with legitimate exits, and knowing them is the difference between breaking it and using it.</p>

<ul>
  <li><strong>A neutral shot.</strong> A camera sitting directly on the axis &mdash; looking straight down the line between the two characters &mdash; belongs to neither side. Cut to it, then cut out to the other side, and the audience follows.</li>
  <li><strong>A visible move.</strong> If the camera travels across the line while recording, the audience watches it happen and re-maps the room. In AI video this means generating a shot that actually contains the move, not cutting to the far side and hoping.</li>
  <li><strong>A cutaway.</strong> Go to a prop, a hand, a window, then come back on the new side. The interruption resets the map.</li>
  <li><strong>You mean it.</strong> Disorientation is a legitimate effect. A character losing their grip, a fight going wrong, a nightmare &mdash; crossing the line on purpose makes the audience feel unmoored, which is sometimes the point. The difference is intent.</li>
</ul>

<h2>Check it before you generate, not after</h2>

<p>This is the part worth changing about your process. Screen direction is cheap to fix before you've spent anything and expensive afterwards, because the fix is regenerating shots.</p>

<p>Sketch the scene from above &mdash; two dots for your characters, a line between them, and a mark for each camera position. Every camera on one side of that line. It takes a minute on paper and it catches the error while the error is still free.</p>

<p>If you'd rather not draw it yourself, RevaultAI's <a href="/lot">Lot Supervisor</a> has a staging board that does exactly this: drag your performers and cameras on an overhead plan and it marks any camera that crosses, naming which performer flips sides and in which shot. It also checks your reverse pairs for mismatched lenses and heights, and tells you when a scene has no wide shot to anchor it. No account, no credits.</p>

<p>The broader habit is the one from <a href="/blog/block-a-scene-before-you-generate">blocking a scene before you generate it</a>: decide where everything is first, then write prompts that describe that arrangement. The 180-degree line is the single most valuable thing that falls out of doing it in that order.</p>

<h2>The short version</h2>

<p>Pick a side of the line. State frame position and eyeline direction in every prompt. Let the wide shot be the authority. Match your reverses on lens, height and distance. Cross deliberately or not at all &mdash; and check the plan before you spend credits, because the audience will feel the error even when they can't name it.</p>
`,
  },
  {
    slug: "ai-video-dialogue-and-sound",
    title: "How to Get Usable Dialogue and Sound Out of AI Video",
    seoTitle: "AI Video With Sound: Getting Dialogue and Audio That Works",
    description:
      "Which AI video models generate audio, how to write dialogue that survives generation, why lip sync fails, and when to mute it and build sound in the edit.",
    date: "2026-10-10",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "9 min",
    faq: [
      ["Which AI video models generate audio?", "Seedance 2.5, Veo 3.1 and Kling 3.0 all generate synchronized sound in the same pass as the picture, including spoken dialogue with lip sync. Wan 2.6 does not generate audio, but it accepts an audio file as an input and will animate to it. Older tiers are picture only, so if a generation came back silent, check whether audio was enabled before you conclude the model can't do it."],
      ["Why is the lip sync wrong in my AI video?", "Almost always one of four things: the face is too small or too turned away for the model to animate a mouth, the line is too long for the duration you asked for, two people speak at once, or the prompt never said which character was talking. Put the speaker in a medium shot or closer, cut the line to something sayable in the seconds you have, and name the speaker explicitly."],
      ["Should I use the model's audio or add sound in the edit?", "Generate audio when the sound is physically tied to the picture — footsteps, a door, impacts — and for a single character speaking one short line. Build it in the edit for music, for anything that has to match across a cut, and for dialogue where the performance matters. Model audio is a sketching tool; a finished film still needs a sound pass."],
    ],
    content: `
<p>Picture got solved first. That's the honest shape of AI filmmaking in 2026: the shots look good, and the films still sound like demos.</p>

<p>Sound is where AI film most reliably gives itself away, and it gives itself away in two opposite directions. Half of what gets published has no sound design at all — a clip with whatever the model invented, or nothing. The other half has too much: music the model decided on, a room tone that changes at every cut, and dialogue that arrives half a syllable behind the mouth.</p>

<p>Native audio made this harder before it made it easier. When models were silent, you knew sound was your job. Now the model hands you something, and something is a much more dangerous starting point than nothing.</p>

<h2>Which models actually generate sound</h2>

<p>This changes often enough that it's worth checking rather than remembering, but as of now:</p>

<p><strong>Seedance 2.5</strong> generates audio by default — dialogue, effects and ambience, in the same pass as the picture. It responds well to being told what the soundtrack should contain, which is the whole trick and I'll come back to it.</p>

<p><strong>Veo 3.1</strong> generates dialogue with lip sync across multiple languages, plus ambience and music, and audio can be switched off per request. For one character delivering one line, nothing else gets you there in a single step.</p>

<p><strong>Kling 3.0</strong> generates dialogue, effects and ambience together, and it can tie a voice to a specific character through a reference — a short clip of that performer, or a still plus an audio sample of them speaking. It handles English, Chinese, Japanese, Korean and Spanish, and it will let two characters speak different languages in the same scene.</p>

<p><strong>Wan 2.6</strong> does not generate audio. It takes audio <em>in</em> — hand it a track and it will animate to it. That's a different tool for a different job, and a genuinely useful one if you already have a recorded line.</p>

<p>If a generation came back silent, check the model and the setting before you blame the model. A silent clip from a model that does audio usually means audio was never switched on.</p>

<h2>Why lip sync fails</h2>

<p>Bad lip sync looks like a model limitation. It's usually a prompt problem, and there are only four causes worth knowing.</p>

<p><strong>The face isn't readable.</strong> A model can't animate a mouth it can barely see. In a wide shot, or a profile, or anything where the head is a small part of frame, you'll get mouth movement that approximates speech rather than matching it. Dialogue wants a medium shot or tighter, with the face reasonably square to camera. This is the single biggest cause and the easiest to fix.</p>

<p><strong>The line is too long.</strong> Eight seconds of video will not hold twelve seconds of dialogue. The model doesn't refuse — it compresses, and compressed speech is what rushed, slightly-wrong lip sync actually is. Say the line out loud and time it. If it doesn't fit with room to breathe at both ends, cut it.</p>

<p><strong>Two people talk at once.</strong> Overlapping dialogue is realistic and models are bad at it. You get two mouths moving through both lines. Give each character their own window, or their own shot.</p>

<p><strong>The model doesn't know who's speaking.</strong> Put two people in frame and a line in quotes with no attribution, and the model picks. Sometimes it picks both. Name the speaker, and say that the other person stays silent.</p>

<h2>How to write dialogue that survives generation</h2>

<p>Dialogue in an AI prompt is not the same as dialogue in a screenplay. A screenplay tells an actor what to say. A prompt has to tell the model who speaks, when, with what face, and what everyone else is doing while it happens.</p>

<p>The pattern that works:</p>

<ul>
  <li><strong>Put the line in straight quotation marks.</strong> This is how every model that does dialogue identifies spoken text. Not italics, not a "she says that" paraphrase — the actual words, in quotes.</li>
  <li><strong>Name the speaker immediately before the line.</strong> By description if the character has no name: "the older man in the gray coat says, '...'"</li>
  <li><strong>Give it a position in time.</strong> Seedance in particular responds to a timeline. Where in the clip the line lands is information the model can use.</li>
  <li><strong>Block the action around the line.</strong> Silent before, speaking, silent after. A character who talks for the entire duration reads as a talking head; a character who does something, then speaks, then holds, reads as a performance.</li>
  <li><strong>Say who stays silent.</strong> Explicitly. "The woman opposite does not speak; she holds his eye."</li>
  <li><strong>One delivery note, not five.</strong> "Quietly" works. "Quietly, bitterly, with a trace of old affection and a note of warning" produces a model trying to average four emotions.</li>
  <li><strong>Describe the face.</strong> Lip sync rides on facial performance. A described expression gives the model something to animate toward.</li>
  <li><strong>Break long sentences into short ones.</strong> Both in the dialogue and in the prompt around it.</li>
</ul>

<div class="example">
Medium shot, two people at a kitchen table, late afternoon window light from the left.<br><br>
0 to 2s: the woman in the green cardigan sets down a mug, not looking up.<br>
2 to 5s: she looks directly at him and says, quietly, "You told me it was finished." Her jaw is tight; she does not blink.<br>
5 to 8s: she holds the look. The man opposite does not speak and does not move.<br><br>
Audio: clean lip-synced speech, close and dry. Room tone of a quiet kitchen, a refrigerator hum, faint traffic outside. No music.
</div>

<p>That's longer than most people's prompts and it is doing six separate jobs. It names the speaker, it times the line, it blocks silence on both sides, it holds the other character still, it gives the face something to do, and it tells the model exactly what the soundtrack contains — including what it must not contain.</p>

<h2>Effects and ambience are two different lists</h2>

<p>The most useful thing I've learned about prompting audio: separate the sounds that are caused by something on screen from the sounds that are just the room.</p>

<p><strong>Effects</strong> are events. Name them and place them where the picture causes them: the mug touching the table, a chair scraping, a door, a footstep on gravel, a glass breaking. A sound named at the moment of its cause lands in sync. A sound named vaguely lands wherever the model feels like.</p>

<p><strong>Ambience</strong> is continuous and has no visible cause. Room tone, rain, traffic, the hum of a store, wind in trees. List it separately and briefly.</p>

<p>Then close the prompt with an explicit audio line, and use it to rule things out as much as to ask for them. <strong>"No music"</strong> is the most valuable two words you can put in an audio prompt. Left to itself, a model will frequently score your shot, and it will score every shot differently, which brings us to the real problem.</p>

<h2>The problem nobody warns you about: audio continuity</h2>

<p>Every generation invents its own room.</p>

<p>Generate three shots of the same conversation and you get three different room tones, three different ambience beds, three different ideas about whether there's music, and three different levels. Cut them together and the audio lurches at every edit — which is worse than silence, because a viewer who can't articulate why will nonetheless feel that something is wrong.</p>

<p>This is the same class of problem as a location that changes between shots, and it has the same shape of solution: decide once, centrally, rather than hoping each generation agrees with the last. There are two ways to do it.</p>

<p><strong>Mute everything and build one bed.</strong> Generate picture only where you can, strip the audio where you can't, and lay a single continuous ambience track under the whole scene in your edit. One room tone across all three shots, and the scene sounds like one place. This is what a real sound pass is, and it's not hard — one ambience loop and one pass of levels will do more for your film than any amount of prompt tuning.</p>

<p><strong>Or generate audio only on the shots that need it.</strong> The shot with the line in it, the shot where the door slams. Everything else runs on your bed. You get the model's sync on the moments where sync matters, and consistency everywhere else.</p>

<p>What doesn't work is taking whatever each generation gives you and cutting it together. That is the sound of an AI film, and it's recognizable across a room.</p>

<h2>When to generate and when to cut it in later</h2>

<p>A rule you can actually apply:</p>

<p><strong>Generate it</strong> when the sound is physically tied to the picture and would be a pain to sync by hand — footsteps matched to a walk, an impact, a mechanism, an object set down. And for a single character speaking a short line, where the whole value is getting the mouth and the voice to agree in one step.</p>

<p><strong>Cut it in later</strong> for music, always. For anything that has to be the same across a cut. For anything where the performance is the point and you have a specific delivery in mind. And for anything you'll want to adjust later, because audio baked into a generation can't be moved, ducked or replaced without regenerating the shot.</p>

<h2>Fixing a line without regenerating the shot</h2>

<p>This is the part that changes the economics, and most people don't know it's available.</p>

<p>If the picture is right and the line is wrong — wrong delivery, wrong words, wrong language — you don't have to roll the dice on the shot again. Lip sync as a <em>post</em> tool takes a finished clip and an audio track and re-times the mouth to match, carrying the performance from the recording. Record the line yourself, or use a voice you've chosen, and apply it to the shot you already have.</p>

<p>Which means you can stop generating dialogue hoping for a performance. Generate for the picture. Perform the line separately, where you have complete control over it, and attach it afterward. It's also how you dub a film into another language without reshooting a frame.</p>

<h2>Why silence beats half-right audio</h2>

<p>If you take one thing from this: a clip with no sound reads as unfinished. A clip with wrong sound reads as cheap. Those are not the same penalty, and the second one is much worse.</p>

<p>Wrong sound is music that doesn't match the scene, a room tone that shifts at the cut, dialogue a frame behind the mouth, footsteps that don't land on the feet. Each of those tells a viewer that nobody was paying attention — and once they've registered that, they watch the rest of your film looking for the seams.</p>

<p>Mute is a legitimate creative choice. Mute plus one considered ambience track is a better film than anything the model will hand you unasked. Sound design is still the cheapest substantial upgrade available to an AI film, and it's still the one most often skipped.</p>

<h2>A working order</h2>

<div class="flow">
  <span>1. Decide which shots have sound</span>
  <span>2. Dialogue in quotes, speaker named, timed</span>
  <span>3. Effects on their causes, ambience separate</span>
  <span>4. "No music" unless you want it</span>
  <span>5. Generate picture-only elsewhere</span>
  <span>6. One ambience bed in the edit</span>
  <span>7. Lip sync to fix lines, don't regenerate</span>
  <span>8. Final pass on levels</span>
</div>

<p>None of that is a trick. It's the order a sound editor would work in, applied to a camera that happens to be a model. The tools changed; the craft didn't.</p>

<div class="cta-inline">
  <strong>Route each shot to the model that suits it</strong>
  <p>Seedance, Veo, Kling and Wan behind one credit balance, with lip sync, extension and upscaling in the same place — so you can generate audio where it helps, mute it where it doesn't, and fix a line without regenerating the shot. Pay per second, no subscription.</p>
  <a class="cta-btn" href="/ai-video-generator">See how it works</a>
  <a class="cta-btn cta-btn-ghost" href="/blog/edit-ai-video-clips-premiere-resolve">Then take it into an edit</a>
</div>

<p>If audio continuity is biting you, picture continuity probably is too — <a href="/blog/same-location-across-ai-video-shots">keeping the same location across shots</a> covers the other half of the same problem. And if you're writing the prompts that carry all this, <a href="/blog/how-to-write-ai-video-prompts">how to write AI video prompts</a> is the groundwork.</p>

<h2>Where the finished films go</h2>

<p>The reason I care about sound design is that it's the clearest signal of whether someone finished a film or published a generation. RevaultAI is a curated gallery for AI film — every submission reviewed, nothing buried in a feed, and creators keep 80% of net revenue on anything they sell. We're selecting a founding cohort of filmmakers now. If you're making work you're proud of, <a href="/founding-creators">apply as a founding creator</a>. Every application gets a personal reply either way.</p>
`,
  },
  {
    slug: "block-a-scene-before-you-generate",
    title: "How to Block a Scene Before You Generate It",
    seoTitle: "How to Plan AI Video Shots: Block the Scene Before You Generate",
    description:
      "How to plan AI video shots: block the scene first — positions, camera, the 180-degree line — so every shot you generate cuts together as one scene.",
    date: "2026-10-07",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "8 min",
    faq: [
      ["Do I need to plan a single AI video clip?", "Not much. A one-off shot only has to work on its own, so a clear prompt is usually enough. Blocking earns its time when several shots have to cut together as one scene, because that's where positions, eyelines and the camera's side of the line start to matter."],
      ["What is the 180-degree rule?", "Draw an imaginary line through the two people in a scene. Keep every camera on one side of it and the two people stay on the same sides of the frame, looking at each other across the cut. Put a camera on the other side and they swap sides, so the audience reads the cut as a jump rather than a conversation."],
      ["How many angles does a two-person scene need?", "A workable minimum is three: a wide that shows both people and the room, and a single on each person from the same side of the line. Add tighter singles or over-the-shoulder shots if the scene has moments that need emphasis, and an insert for any object the scene turns on."],
    ],
    content: `
<p>Most AI filmmaking works like this: write a prompt, generate, look, rewrite, generate again, pay again. Call it prompt-and-pray. It can produce a beautiful shot. It almost never produces a scene.</p>

<p>Live-action solved this a century ago, and the solution has a name: blocking. Before the camera rolls, the director walks the scene — who stands where, who moves when, where the camera goes — because actors and crew are expensive and nobody wants to discover a problem on take twelve. AI made the camera cheap, and a lot of people concluded that planning had become unnecessary. It hasn't. Planning is where consistency, coverage and continuity come from, and skipping it is the main reason so much AI video is single shots rather than scenes. This is how to plan AI video shots the way a set would.</p>

<h2>The Cost of Not Planning</h2>

<p>Take a typical unplanned scene. The first shot: two people at a kitchen table. Good. The second: a closer shot of one of them. The face is right, but she's now on the left of frame when she was on the right, she's looking the wrong way, and the window behind her has moved. You rewrite the prompt and generate again. The window comes back; she's still looking the wrong way. Another rewrite, another generation.</p>

<p>Each attempt improves the shot. None of them reliably improves the thing that matters, which is whether shot two cuts with shot one. That isn't a property of either shot alone. It's a relationship between them, and you can't prompt your way towards a relationship you never defined.</p>

<p>The credits spent on shots you never use are the smaller loss. The bigger one is reaching the edit with a folder of good clips that refuse to become a scene — and no way to fix it except starting again.</p>

<h2>What Blocking Actually Is</h2>

<p>Blocking is deciding the geography of a scene. Where each person stands. Where they move, and when. Where the camera sits for each shot, and what it sees from there.</p>

<p>Two ideas do most of the work.</p>

<p><strong>The 180-degree line.</strong> Imagine a straight line running through the two people in a conversation, from one to the other. As long as every camera stays on one side of that line, each person stays on the same side of the frame: she's always screen left, he's always screen right, and when you cut between them they look like they're facing each other. Move a camera across the line and they swap sides. Now both appear to be looking in the same direction, and the audience reads the cut as a jump — as if someone teleported — rather than as two people talking. That's why two shots that each look fine can refuse to cut together: they were taken from opposite sides of the line.</p>

<p><strong>Eyelines.</strong> An eyeline is where a person is looking, and it has to point at what they're looking at. If she's screen left talking to him, her close-up should have her looking off towards frame right, and his should have him looking towards frame left. Get one backwards and they seem to be talking past each other. Eyeline height matters too: if he's standing and she's sitting, she looks up and he looks down, in every shot, or the space stops making sense.</p>

<h2>How to Block a Scene on Paper</h2>

<p>You don't need software. You need a sheet of paper, a pencil, and ten minutes.</p>

<p><strong>1. Draw the room from above.</strong> A rough rectangle, with the things that matter: the table, the door, the window, the counter.</p>

<p><strong>2. Place the performers as circles.</strong> Label them with initials. Add a short tick on each circle for the way they face. If someone moves during the scene, draw a second circle where they end up and an arrow between the two.</p>

<p><strong>3. Draw the line.</strong> Rule a line through the two people who are talking and extend it to the walls on both sides. Shade one side lightly. That's where the cameras live.</p>

<p><strong>4. Place the cameras as arrows.</strong> Each arrow sits where the camera is and points where it's looking. Number them. Draw two short lines fanning out from the tip to show roughly what each one sees — narrow for a close-up, wide for a wide shot.</p>

<p><strong>5. Check each camera against the line.</strong> Every arrow should be on the shaded side. If one isn't, move it.</p>

<p><strong>6. Write the shot list beside it.</strong> One line per camera: number, shot size, who's in frame, and what moment of the scene it's for.</p>

<p>If someone crosses the room mid-scene, the line moves with them. Draw the new line from their new position and check the later cameras against that one. This sketch is the plan. Everything after it is translation.</p>

<h2>What Blocking Gives You That a Prompt Can't</h2>

<p><strong>Coverage.</strong> The sketch tells you which angles the scene needs before you spend anything: a wide to establish the room, a reverse to answer it, a close-up for the line that lands. Without it, you find out in the edit that the scene has no way to get from one moment to the next. For more on deciding shots from a script, see <a href="/blog/how-to-break-script-into-shots-ai-video">how to break a script into shots</a>.</p>

<p><strong>Consistency.</strong> Every shot comes from the same room with the same spatial relationships: the window is behind her, the door is behind him, the table is between them. You can carry that into each prompt, and pair it with a reference image of the room so the model doesn't rebuild it every time — the method is in <a href="/blog/same-location-across-ai-video-shots">how to keep the same location across AI video shots</a>.</p>

<p><strong>A reason for each shot.</strong> The note beside each camera — "his reaction when she says it" — is what stops a scene being a slideshow. Shots chosen because they look good play as pictures; shots chosen because they show what the audience needs next play as a scene.</p>

<h2>Turning a Block Into Prompts</h2>

<p>Each camera on the sketch becomes one shot description. Read it off the plan in this order:</p>

<ul>
<li><strong>Shot size:</strong> wide, medium, close-up, over-the-shoulder.</li>
<li><strong>Lens:</strong> wider for space and context, longer for faces and compression.</li>
<li><strong>Positions in frame:</strong> who is screen left, who is screen right, who is foreground.</li>
<li><strong>Eyelines:</strong> which way each person looks, and whether up or down.</li>
<li><strong>Camera move:</strong> static, a slow push, a pan to follow — and why.</li>
</ul>

<p>Here's the difference on one shot. The vague version:</p>

<blockquote><p>Two people argue in a kitchen.</p></blockquote>

<p>The blocked version, for camera 2 on a plan where Maya sits at the table and Daniel stands by the counter:</p>

<blockquote><p>Medium close-up, 50mm lens, of Maya seated at a kitchen table, framed screen left, window behind her. She looks up and off towards frame right, at Daniel, who is out of shot. Shallow focus; the counter is soft in the background. The camera holds still, then pushes in slowly as she answers him.</p></blockquote>

<p>The first leaves the room, positions, eyelines and camera to the model, which will invent them differently every shot. The second leaves it almost nothing structural to decide. Daniel's reverse is written the same way: he's framed screen right, looking down and off towards frame left. The two shots now agree before either is generated. For the vocabulary of shot sizes and moves, see <a href="/blog/ai-video-camera-shots-movements">AI video camera shots and movements</a>.</p>

<h2>Where RevaultAI Fits</h2>

<p>RevaultAI's Rehearsal Studio is the same method on a timeline, and it needs no account. You place up to six performers and four cameras on an overhead plan, drag any of them straight to where they belong, and see each camera through its lens. Scrub to a moment, move someone, and a keyframe is written there; the walk between keyframes fills itself in. Thirty-seven directed actions — sits down, reaches for something, kneels to work, aims a pistol — are searchable by name and grouped by kind, and a camera can be given a move that runs over time rather than a position that holds still. Block in one of sixteen sets, with lighting.</p>

<p>You can also step onto the set: a full-screen 3D stage where the cameras stand in the room as objects you can walk up to and pick up, and where W A S D flies the camera you are actually shooting with, writing every adjustment to the timeline as you go. One button turns every camera that's framing someone into a prompt and a coverage slot, so the scene's shot list exists before any generation. When you do generate, a photoreal plate of the set can travel with each shot — the reason it's a photograph rather than a render is explained in <a href="/blog/why-ai-video-looks-like-a-video-game">why your AI video looks like a video game</a>.</p>

<div class="cta-inline">
<strong>Block the Scene Before You Spend</strong>
<p>Place performers and cameras on an overhead plan in the Rehearsal Studio, step onto the set in 3D, and turn every angle into a prompt. Free, no credits, no account needed.</p>
<a class="cta-btn" href="/rehearsal">Open the Rehearsal Studio</a>
</div>

<h2>Honest Limits</h2>

<p>Blocking doesn't make a model follow you perfectly. A model can still flip an eyeline, ignore a push-in or put someone on the wrong side of the frame. A precise prompt makes that less likely and makes it obvious when it happens, but it doesn't prevent it.</p>

<p>A plan is a starting point, not a guarantee. You'll still regenerate shots, and sometimes the take that breaks the plan is better.</p>

<p>And over-planning a single short clip is wasted effort. If the shot only has to work on its own — a mood shot, a social clip, a test — write a clear prompt and generate. Blocking pays for itself on scenes: anything where two or more shots have to cut together.</p>

<h2>Frequently Asked Questions</h2>

<h3>Do I need to plan a single AI video clip?</h3>
<p>Not much. A one-off shot only has to work on its own, so a clear prompt is usually enough. Blocking earns its time when several shots have to cut together as one scene, because that's where positions, eyelines and the camera's side of the line start to matter.</p>

<h3>What is the 180-degree rule?</h3>
<p>Draw an imaginary line through the two people in a scene. Keep every camera on one side of it and the two people stay on the same sides of the frame, looking at each other across the cut. Put a camera on the other side and they swap sides, so the audience reads the cut as a jump rather than a conversation.</p>

<h3>How many angles does a two-person scene need?</h3>
<p>A workable minimum is three: a wide that shows both people and the room, and a single on each person from the same side of the line. Add tighter singles or over-the-shoulder shots if the scene has moments that need emphasis, and an insert for any object the scene turns on.</p>
`,
  },
  {
    slug: "kling-4-what-it-changes-for-filmmakers",
    title: "Kling 4.0: What It Actually Changes for Filmmakers",
    seoTitle: "Kling 4.0: Features, Release Date and What It Changes for Filmmakers",
    description:
      "Kling 4.0 brings 30-second generations, 15 reference inputs and 10 keyframes. What each changes for filmmakers, what we don't know yet, and what to do now.",
    date: "2026-09-30",
    author: "Richard Garland",
    category: "News",
    readingTime: "7 min",
    faq: [
      ["When is Kling 4.0 released?", "Kuaishou announced Kling 4.0 on 28 September 2026. A lightweight version, Kling 4.0 Flash, went to limited beta for Black Gold annual members the same day. The full version is scheduled for October."],
      ["Is Kling 4.0 available through an API?", "Not yet announced. Kuaishou hasn't said when Kling 4.0 will reach API providers. This article will be updated when it does."],
      ["What's the difference between Kling 4.0 and Kling 3.0?", "According to Kuaishou, Kling 4.0 doubles the maximum single generation to 30 seconds, extends output to two minutes with multi-shot continuation, accepts up to 15 reference inputs and 10 keyframes, offers 4K and 1080p output and a new 21:9 aspect ratio, and improves stability in fast motion and complex camera moves. No independent comparison exists yet."],
    ],
    content: `
<p>Kuaishou announced Kling 4.0 on 28 September 2026, seven months after Kling 3.0 arrived in February. The headline numbers are big ones: 30-second generations, two-minute continuation, fifteen reference inputs, ten keyframes, 4K output and a 21:9 frame. The easy article lists them. This one treats each as a filmmaking question — what it lets you do on a scene that you couldn't do before, and where the number flatters.</p>

<p>One thing up front: nobody outside the beta has used Kling 4.0 yet, and that includes us. Every capability below comes from Kuaishou's announcement. What it means for a film is our reading of that announcement, not a test result.</p>

<h2>What Kuaishou Announced</h2>

<ul>
<li><strong>Length:</strong> the maximum single generation doubles to 30 seconds, and multi-shot continuation extends output up to two minutes.</li>
<li><strong>References:</strong> up to 15 multimodal reference inputs — text, images and existing video.</li>
<li><strong>Keyframes:</strong> up to 10 keyframes for narrative control across a generation.</li>
<li><strong>Output:</strong> 4K and 1080p, with 10-bit HDR described as coming.</li>
<li><strong>Framing:</strong> a new 21:9 ultra-wide aspect ratio.</li>
<li><strong>Motion:</strong> improved stability in fast motion, continuous action and complex camera moves.</li>
</ul>

<p>Availability is staged. Kling 4.0 Flash, a lightweight version, went to limited beta for Black Gold annual members on 28 September. The full version is scheduled for October. API availability through providers has not been announced.</p>

<h2>Thirty Seconds: A Scene, Not a Shot</h2>

<p>A 30-second generation, with continuation up to two minutes, is long enough to hold a scene rather than a shot. Someone enters, crosses the room, sits, says something and gets an answer. Until now, a sequence like that had to be built from pieces, and every join was a place where the room, the light or a face could change.</p>

<p>Fewer joins is a real gain. But longer isn't automatically better, for three reasons.</p>

<p><strong>Drift has more room.</strong> Everything that wanders over ten seconds — a face, a costume, the layout of a room — has three times as long to wander over thirty. A long take that slowly turns into a different room is harder to use than two short ones that don't.</p>

<p><strong>Performances wander.</strong> A real actor sustains intent through a long take because they know what the scene is about. A generated performance has only the prompt. Over thirty seconds, expect the moment to lose its point halfway through, or a gesture to repeat, or a look to land at the wrong beat.</p>

<p><strong>Editors don't cut because they have to.</strong> Cutting controls emphasis: whose face we see when the line lands, how long a silence lasts, which reaction the audience gets. A single long take hands all those decisions to the model. For a oner, a continuous action beat or a slow establishing move, that's the point. For most dialogue, you'll still want coverage — and a clean 30-second take gives you more to cut from, not a reason to stop cutting.</p>

<p>Kuaishou's claim of better stability in fast motion, continuous action and complex camera moves matters most here. Long takes are where instability shows. Whether the claim holds is the first thing worth testing.</p>

<h2>Fifteen References: The Number That Matters Most</h2>

<p>Duration gets the headlines. The reference count is the bigger change for anyone making a scene rather than a clip.</p>

<p>Until now, the practical ceiling has been a couple of character photos and maybe a location. That forces a choice on every shot: which things get shown and which get left to words. Whatever gets left to words is reinvented each generation, which is why the hero's jacket, the prop on the table or the color of the light can change between shots that are supposed to be continuous.</p>

<p>Fifteen inputs means characters, location, props and a look reference at once. That's the list of things that have to match for two shots to cut together. It's a larger change than duration because a scene is several shots, and consistency across shots is what has been missing — not length within one.</p>

<p>Two cautions. First, images outrank words, and each reference sets the look as well as the content. A weak reference caps the result, and fifteen references are fifteen chances to pass a flaw on — a point covered in <a href="/blog/why-ai-video-looks-like-a-video-game">why your AI video looks like a video game</a>. Second, the announcement says existing video can be an input, but not how the model uses it. Whether a clip carries motion, identity or just a look is something to find out, not assume.</p>

<h2>Ten Keyframes: The Closest Thing to Directing</h2>

<p>Today's control is mostly a start frame and an end frame. You pin where the shot begins and where it ends, and the model invents everything in between. That works well for a reveal, a transition or a shot that has to match the next cut. The middle is still a guess, and the longer the shot, the bigger the guess.</p>

<p>Ten keyframes changes the question from describing a shot to specifying how it develops. The push-in reaches her face here. She turns here. The door opens here. That's the closest any of these tools has come to directing: saying what happens when, instead of writing a paragraph and hoping the model paces it the way you imagined.</p>

<p>It also moves the work. Keyframes are images, and someone has to make them. They have to agree with each other — same room, same people, same light — or the model will be interpolating between inconsistencies. The filmmakers who get the most from this will be the ones who already storyboard.</p>

<h2>21:9: What the Ultrawide Frame Is For</h2>

<p>An ultrawide frame is for space. Landscape and scale. A figure small against a wide horizon. Two people at opposite edges of the frame with the distance between them doing the work. It reads as cinema because it's what cinema looks like.</p>

<p>It isn't for everything. In close dialogue coverage the extra width is empty wall. If the film is going to a vertical feed or a 16:9 edit, a 21:9 shot composed for its width gets cropped into something nobody composed. Decide the delivery frame before you generate, and keep it consistent across the film.</p>

<h2>What the Announcement Doesn't Tell Us</h2>

<p>Quite a lot, and it's worth being plain about it.</p>

<ul>
<li><strong>Pricing:</strong> nothing announced, for Flash or the full version.</li>
<li><strong>Faces and hands:</strong> nothing on how it performs on either, and they matter in almost every narrative shot.</li>
<li><strong>Independent testing:</strong> none yet. The stability improvements are Kuaishou's description, not a measured result.</li>
<li><strong>Flash versus full:</strong> no detail on how the lightweight version differs in output.</li>
<li><strong>API access:</strong> not announced. This article will be updated when it is.</li>
</ul>

<p>Until people outside the beta have made real scenes with it, the numbers describe what the model accepts, not what it delivers.</p>

<h2>What to Do Now</h2>

<p>You don't need Kling 4.0 to start working the way it rewards. The techniques that matter transfer to whatever model you use.</p>

<p><strong>Let reference images do the heavy lifting.</strong> A picture outranks prompt text on every model that takes one. Get good at making clean, photographic references for your characters, locations and props now, and fifteen slots will be fifteen useful inputs rather than fifteen guesses.</p>

<p><strong>Lock your location.</strong> A room described in words is rebuilt every shot. A room shown as a reference stays put. The method is in <a href="/blog/same-location-across-ai-video-shots">how to keep the same location across AI video shots</a>, and it works on current models today.</p>

<p><strong>Plan coverage before you generate.</strong> Know which shots the scene needs, which ones a long take could replace and which it couldn't, and where each keyframe would sit. That plan is what turns more duration and more keyframes into a scene rather than a longer clip.</p>

<div class="cta-inline">
<strong>Plan the Scene Before the Model</strong>
<p>Block scenes, build shot specs and attach location references with RevaultAI's planning tools. Blocking is free and needs no account; saving specs and generating need one.</p>
<a class="cta-btn" href="/tools">See the Tools</a>
</div>

<h2>Where RevaultAI Fits</h2>

<p>RevaultAI adds models as providers make them available. Kling 4.0 isn't available through an API yet, so it isn't on RevaultAI yet; when that changes, this article will say so.</p>

<p>The planning side doesn't wait on it. Blocking, shot specs, coverage and location plates are model-independent by design: they describe the scene, not the settings of one model. When a new model arrives with more references or more keyframes, the plan you've already made carries across and simply has more room to land.</p>

<h2>Frequently Asked Questions</h2>

<h3>When is Kling 4.0 released?</h3>
<p>Kuaishou announced Kling 4.0 on 28 September 2026. A lightweight version, Kling 4.0 Flash, went to limited beta for Black Gold annual members the same day. The full version is scheduled for October.</p>

<h3>Is Kling 4.0 available through an API?</h3>
<p>Not yet announced. Kuaishou hasn't said when Kling 4.0 will reach API providers. This article will be updated when it does.</p>

<h3>What's the difference between Kling 4.0 and Kling 3.0?</h3>
<p>According to Kuaishou, Kling 4.0 doubles the maximum single generation to 30 seconds, extends output to two minutes with multi-shot continuation, accepts up to 15 reference inputs and 10 keyframes, offers 4K and 1080p output and a new 21:9 aspect ratio, and improves stability in fast motion and complex camera moves. No independent comparison exists yet.</p>

<p class="editorial-note">Specifications in this article are from Kuaishou's announcement of 28 September 2026. Kling 4.0 has not been independently tested, and API availability has not been announced. This article will be updated when it is.</p>
`,
  },
  {
    slug: "why-ai-video-looks-like-a-video-game",
    title: "Why Your AI Video Looks Like a Video Game (And How to Fix It)",
    seoTitle: "Why Your AI Video Looks Like a Video Game (and How to Fix It)",
    description:
      "Why AI video looks like a video game: the model copies the style of your reference image, not just its content. How to make AI video look photorealistic.",
    date: "2026-09-27",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "8 min",
    faq: [
      ["Why does my AI video look 3D rendered?", "Usually because something you gave the model looked 3D rendered. A start frame, a location reference or a still from an earlier generation sets the look of the whole shot, not just its content. If that image has flat lighting, clean surfaces and simple shapes, the video inherits them, whatever the prompt says."],
      ["Does adding \"photorealistic\" to the prompt help?", "A little, and only on the surface. Telling the model a reference is a layout guide and the result must be photorealistic can change materials and light — real brick instead of flat color, proper shadows. It won't change the shapes the reference shows. Blocky windows stay blocky. If the geometry is the problem, change the image."],
      ["Can I use a screenshot or a game capture as a reference?", "You can, but expect the result to look like one. A game capture carries game geometry, game materials and game lighting, and the model will copy all three. Use it for layout if you must, and convert it to a photoreal image before it goes to the video model."],
    ],
    content: `
<p>You know the look. The people are a little too smooth, like good wax figures. The light falls evenly on everything, with no source you could point to. Walls have no scuffs, roads have no cracks, and every surface is a single clean color. It's a well-made shot of a place that doesn't exist, and it looks like a cutscene.</p>

<p>The standard advice is to write a better prompt: add "photorealistic", "35mm film", "natural lighting", "shot on ARRI". Sometimes that helps. Often it doesn't, and people conclude the model just can't do realism. In a lot of cases, neither the prompt nor the model is the cause. The cause is an image.</p>

<h2>The Rule: Images Outrank Words</h2>

<p>A video model copies what you show it. If a generation starts from a start frame, or takes a reference image for a location or a character, that image doesn't just tell the model what is in the shot. It tells the model what the shot looks like. Its style carries through — the lighting, the materials, the level of detail, the shapes — and it carries through more strongly than anything you write.</p>

<p>We saw this plainly while building location references for RevaultAI. A stylised 3D previz render of an exterior set went to a video model as the location reference. The render was simple on purpose: flat green roofs, windows drawn as plain blue rectangles, a path with an orange edge. The prompt described the people in the scene and a car.</p>

<p>The generated shot reproduced the set exactly. Flat green roofs, blue rectangle windows, the orange-edged path — all of it, in the render's look. The people and the car, which came only from the words, were photoreal. One frame held two different kinds of image, and the line between them fell precisely between what the model was shown and what it was told.</p>

<p>That split is the whole lesson. Everything the model saw, it copied, style included. Everything it only read about, it built from its own idea of the world, which for a model trained on footage is photographic. The words weren't ignored. They just didn't reach anything the picture had already decided.</p>

<h2>What Prompt Wording Does and Doesn't Fix</h2>

<p>The obvious next step was to tell the model what the picture was for. The prompt was rewritten to say that the reference was a layout guide only, and that the result must be photorealistic.</p>

<p>That changed a lot, and it changed a specific kind of thing. The flat roofs became roof tiles. The walls became real brick. The green ground became grass. The light became a low golden-hour sun with long shadows. Materials and lighting moved a long way towards a photograph.</p>

<p>The shapes didn't move at all. The windows were still blocky rectangles, now with glass in them. The path still had its edging, now in brick instead of orange. Every building was the same simplified volume it had been in the render, just surfaced better.</p>

<p>So wording moves surfaces, not geometry. A prompt can repaint what an image shows; it can't redraw it. If your AI video looks fake because the materials are wrong, a clear instruction can help. If it looks fake because the shapes are too simple — boxy architecture, smooth faces, props with no detail — no amount of wording will fix it, because the shapes are coming from the image.</p>

<h2>The Trap: The Object in the Picture Wins</h2>

<p>There's a second effect, and it's the one people almost never diagnose. When a reference contains an object and the prompt describes that kind of object, the model treats them as the same thing.</p>

<p>The previz set had a toy-like SUV parked in it, a stand-in for the car in the scene. The prompt asked for a realistic car. What came back was the set's SUV — same boxy shape, same spot — re-textured to look a bit more real. The model didn't draw a new car from the description. It found a car in the picture and decided that was the car the prompt meant.</p>

<p>From the model's side, this is reasonable. It's been given a picture with a car in it and a sentence about a car. Of course they're the same car. The picture is specific and the sentence is vague, so the picture supplies the shape, and the sentence gets applied as a light coat on top.</p>

<p>This is why a shot can look fake in one particular place while the rest is fine: a prop, a vehicle or a piece of furniture that reads like a model kit. Somewhere upstream, a placeholder for that object was in an image, and the description never had a chance.</p>

<h2>What Actually Works</h2>

<p>Four things, in the order worth checking them.</p>

<p><strong>1. Check what you're feeding it.</strong> List every image that goes into the generation: a start frame, a location reference, a character photo, a still pulled from another generation. Each one sets a ceiling on the look. A low-resolution frame, an over-smoothed upscale or a stylised render caps the output at its own quality, and a still from a generation that already looked slightly plastic will pass that plasticity on. The weakest image in the set usually decides the result.</p>

<p><strong>2. Use photographic references.</strong> A photo of a real place or a real person carries photographic qualities the model will copy along with the content: grain, depth of field, lens falloff, uneven light, wear on surfaces, the small imperfections that make an image read as captured rather than made. Those are exactly what the video-game look is missing, and they're far easier to show than to describe. This is also why a photo of a real room is such a strong location reference, as covered in <a href="/blog/same-location-across-ai-video-shots">how to keep the same location across AI video shots</a>.</p>

<p><strong>3. Don't show a placeholder for something you're describing.</strong> If the prompt describes a car, a sofa or a person, either show the real thing or don't show a stand-in at all. A gray mannequin becomes a mannequin in the shot. A toy SUV becomes a slightly better toy SUV. If you're working from a layout render, remove the stand-ins before it goes to the model, and let the description fill the gap.</p>

<p><strong>4. Convert stylised references to photoreal before generating.</strong> Sometimes a stylised image is the only thing that has the layout you need — a previz render, a sketch, a game capture, a frame from an animatic. Don't send it straight to the video model. Run it through an image-editing model first, with an instruction to keep the layout and the camera exactly and rebuild every surface as a real photograph: real materials, real light, real wear. Then use the result as your reference.</p>

<p>This works because an image edit is the right tool for the job the prompt couldn't do. A video model given a stylised reference treats its style as part of the brief. An image model asked to convert that reference treats its style as the thing to change. Almost any capable image-editing model can do it, and it's much cheaper to iterate on a still than on a video. Look at the converted image before you use it: if it still looks like a render, the video will too.</p>

<h2>How RevaultAI Does It</h2>

<p>The Rehearsal Studio is built around that last technique. You block a scene in a 3D set, which gives you a layout and a camera — and a render that looks exactly like previz. Before any video credits are spent, the studio turns that render into a photoreal plate that keeps the blocking and camera and rebuilds the surfaces as real materials. It shows you the render and the plate side by side for approval, and only the photograph goes to the video model. The previz never does.</p>

<p>The placeholder problem is handled the same way. Any sizeable object in a set can be told what it really is — the gray SUV is "a dusty red 1990s pickup truck" — so the described car is built into the plate as a real object, instead of being left to the words to fight the picture.</p>

<div class="cta-inline">
<strong>Turn Your Blocking Into a Photograph</strong>
<p>Block a scene in the Rehearsal Studio, approve a photoreal plate, then generate from the photograph. Blocking is free and needs no account; plates and generation cost credits.</p>
<a class="cta-btn" href="/tools">See the Tools</a>
</div>

<h2>Honest Limits</h2>

<p>A photoreal reference improves the look of a shot. It can't rescue a model that renders people badly. If a model gives you smooth, waxy faces from a good photograph, the reference isn't the problem, and a different model might be the fix.</p>

<p>Converting a stylised image can drift details. An image edit that rebuilds surfaces sometimes moves a window, merges two props, or adds something that wasn't there. Compare the converted image against the original before using it, especially for anything you need to stay consistent between shots.</p>

<p>And text is always a weaker instruction than an image. That isn't a flaw in any one model; it's how they're built to use what they're given. Anything that matters to the shot — a specific car, a specific face, a specific building — should be shown, not only described. When a shot keeps failing for reasons that aren't about the look, <a href="/blog/why-ai-video-generations-fail">why AI video generations fail</a> covers the other common causes.</p>

<h2>Frequently Asked Questions</h2>

<h3>Why does my AI video look 3D rendered?</h3>
<p>Usually because something you gave the model looked 3D rendered. A start frame, a location reference or a still from an earlier generation sets the look of the whole shot, not just its content. If that image has flat lighting, clean surfaces and simple shapes, the video inherits them, whatever the prompt says.</p>

<h3>Does adding "photorealistic" to the prompt help?</h3>
<p>A little, and only on the surface. Telling the model a reference is a layout guide and the result must be photorealistic can change materials and light — real brick instead of flat color, proper shadows. It won't change the shapes the reference shows. Blocky windows stay blocky. If the geometry is the problem, change the image.</p>

<h3>Can I use a screenshot or a game capture as a reference?</h3>
<p>You can, but expect the result to look like one. A game capture carries game geometry, game materials and game lighting, and the model will copy all three. Use it for layout if you must, and convert it to a photoreal image before it goes to the video model.</p>
`,
  },
  {
    slug: "same-location-across-ai-video-shots",
    title: "How to Keep the Same Location Across AI Video Shots",
    seoTitle: "How to Keep the Same Location Across AI Video Shots (2026)",
    description:
      "Keep the same location across AI video shots: why rooms drift between generations, why longer prompts and seeds don't fix it, and how a reference image does.",
    date: "2026-09-25",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "8 min",
    faq: [
      ["Why does my AI video background change between shots?", "Because each shot rebuilds the room from your words. A prompt describes a location rather than specifying one, and \"a 1970s kitchen with yellowed cabinets\" fits countless rooms. The model picks one each time, and nothing carries its choice into the next shot."],
      ["Can I use a photo of a real room?", "Yes, if you have the right to use it. A real room is one of the strongest location references there is. The catch is that you only get the angles you photographed, so photograph the space from each direction you plan to shoot."],
      ["Does this work with character reference photos at the same time?", "On models that take references, yes. Seedance accepts several reference images, Kling takes elements and Veo takes references in its reference mode, so a location reference can travel alongside your characters' photos. Veo keeps the list short, and on RevaultAI its reference mode makes 8-second clips. Wan 2.6 can't take reference photos at all, for characters or locations."],
      ["Will the room look exactly the same in every shot?", "No. A reference anchors a location; it doesn't clone it. Expect the room to be recognisably the same — the same layout, the same furniture, the same windows in the same places — not pixel-identical. Small details, surface textures and especially lighting can still shift from shot to shot."],
    ],
    content: `
<p>Character consistency in AI video has become a mostly solved problem. Attach a few photos of a face and the major models will hold it well enough to cut between shots. Locations haven't had the same treatment. Every shot rebuilds the room from words, so the second angle comes back with a different window, a different counter and different light — and two shots that don't share a room can't be cut together as one scene.</p>

<p>That's a large part of why so much AI video is single shots rather than scenes. This guide covers why locations drift, which fixes don't work, the one that does, and where the picture it needs comes from.</p>

<h2>Why a Location Drifts Between Shots</h2>

<p>A prompt describes a room. It doesn't specify one. "A 1970s kitchen with yellowed cabinets" is a clear description, and a million valid rooms satisfy it — cabinets on the left or the right, a window over the sink or none at all. The model picks one answer each time it generates, and nothing carries its last pick into the next shot. Changing the angle makes it worse: the reverse shows the half of the room the first shot never saw, so the model invents it from scratch.</p>

<p>Characters had the same problem until reference photos arrived. A description of a face has a million valid answers too; a photo has one. A photo pins down what words only describe, and locations need the same fix. See <a href="/blog/ai-video-character-consistency">how to keep characters consistent in AI video</a> for the character side of this.</p>

<h2>What Doesn't Work</h2>

<p>Three fixes come up every time someone hits this problem. None of them is useless, and none of them holds.</p>

<p><strong>Longer, more detailed prompts.</strong> More words, same problem. Adding "a green enamel kettle on the left burner, a calendar by the door" narrows the space of valid rooms, but it never closes it. Every detail you add leaves ten you didn't, and the model fills those differently each time. Long prompts have their own cost, too: the more a prompt asks for, the more of it gets quietly dropped, one of the causes covered in <a href="/blog/why-ai-video-generations-fail">why AI video generations fail</a>.</p>

<p><strong>Seeds.</strong> Reusing a seed helps when the model, the prompt and the framing all stay the same. But a new angle is a new prompt and a new composition, and the seed's influence doesn't survive that change. Seeds get you a similar take of the same shot; they don't carry a room to another camera position.</p>

<p><strong>Describing the room identically every time.</strong> Pasting the same location paragraph into every shot helps a little — at least the model is answering the same question. But it answers it fresh each time, and the answer still drifts. Worth doing as a baseline; not enough on its own.</p>

<h2>What Works: Show the Model the Room</h2>

<p>Give the model a picture of the room, not a description of it. That's the same move that fixed characters, and it works for the same reason: an image is one specific answer, so the model has far less to invent.</p>

<p>This is a <strong>reference image</strong> used as a location anchor, and it isn't the same thing as image-to-video. In image-to-video, the image is the start frame: it dictates the first frame, composition and all, and the model animates forward from it. A reference informs the whole shot without dictating any single frame. The model reads it for what the room is — layout, furniture, windows, materials — and builds the shot you asked for inside that room. A start frame locks the composition; a reference leaves the framing to your prompt, so one picture of the room can serve a wide, a close-up and a reverse.</p>

<p>Not every model takes references, and the ones that do take them differently:</p>

<ul>
<li><strong>Seedance</strong> accepts additional reference images alongside your character photos, and each one can be named in the prompt, so the model knows which image is a person and which is the location.</li>
<li><strong>Kling</strong> takes references as elements. A location can be one element and each character another.</li>
<li><strong>Veo</strong> takes references in its reference mode. It keeps the list short, so a location reference shares a small budget with your characters.</li>
<li><strong>Wan</strong> can't take reference photos at all — not for characters, not for locations.</li>
</ul>

<h2>Where the Reference Picture Comes From</h2>

<p>The technique is simple. The hard part is having a good picture of the room. There are three realistic sources.</p>

<p><strong>A photo of a real place you have access to.</strong> The strongest reference there is: a real room, with geometry and light that make sense from every direction. You need access and the right to use it, though, and you only get the angles you photographed — a model asked for the reverse still invents whatever your photo doesn't show. Photograph the room from each direction you plan to shoot.</p>

<p><strong>A still from an earlier generation you liked.</strong> Free, and usually the first thing people try: generate the establishing shot, pull a frame, and use it as the reference for everything after. It works, but it locks you to whatever the model happened to invent, including anything slightly wrong with it, and you still only have one side of the room.</p>

<p><strong>A 3D previz render.</strong> This is what RevaultAI's set library does. You block the scene in a 3D room, and when you shoot an angle, a render of that room from that camera goes with the shot as a location reference. Move the camera to the reverse and the reverse is rendered, because the room exists on every side. It won't look like a photograph, and it doesn't need to: the model takes the layout from it and the look from your prompt.</p>

<p>The performers' stand-ins are hidden for that render, so the model receives an empty room. That's deliberate: a model given a picture of gray figures copies the gray figures, and they'd turn up in your shot as mannequins. Your characters come from their own references; the set render carries only the room.</p>

<h2>The RevaultAI Workflow</h2>

<p>Concretely, a two-shot dialogue scene goes like this:</p>

<ul>
<li><strong>Pick a set</strong> in the Rehearsal Studio. There are sixteen: ten interiors, from a kitchen to a café to a waiting room, and six exteriors, including a street corner, an alley and a park.</li>
<li><strong>Block the performers</strong> — one at the table, one at the counter — and place a camera on the first angle.</li>
<li><strong>Press Shoot this angle.</strong> The framing, lens and blocking become the prompt, and the set is attached as a location reference.</li>
<li><strong>Generate</strong> it on a model that takes references.</li>
<li><strong>Move the camera to the reverse</strong>, press Shoot this angle again, and generate that.</li>
</ul>

<p>Both shots carry the same room, seen from opposite sides, so they cut together as one scene. The sets are free, and you can dress them: move the furniture and save the result as your own set, ready for every scene that takes place there.</p>

<p>Two practical notes. The set goes as a reference, not a start frame, so it isn't combined with a starting image — use one or the other for a given shot. And on Veo, whose reference mode makes 8-second clips on RevaultAI, the room is kept and the rest of the reference list is trimmed to fit.</p>

<div class="cta-inline">
<strong>Shoot Two Angles in the Same Room</strong>
<p>Block a scene in one of sixteen free sets in the Rehearsal Studio, then shoot each angle with the room attached as a location reference. Blocking is free and needs no account; shooting costs credits.</p>
<a class="cta-btn" href="/tools">See the Tools</a>
</div>

<h2>Honest Limits</h2>

<p>A reference anchors a location. It doesn't clone it. Expect the room to be recognisably the same — the counter where the counter was, the window on the same wall — not pixel-identical. Surface detail, small props and textures can still vary.</p>

<p>Lighting can still shift between shots. A reference shows the model where the window is; it doesn't guarantee the same light through it twice. Describe the light the same way in every prompt, and expect some matching in the grade.</p>

<p>A wide and a close-up stress the reference differently. A wide shows most of the room, so any drift is easy to spot. A close-up shows a sliver of background, so there's less to get wrong — but also less to anchor to, and the background can wander further without looking obviously broken.</p>

<p>And Wan 2.6 can't do any of this. It doesn't take reference photos, so a scene that needs a consistent location belongs on Seedance, Kling or Veo.</p>

<h2>Frequently Asked Questions</h2>

<h3>Why does my AI video background change between shots?</h3>
<p>Because each shot rebuilds the room from your words. A prompt describes a location rather than specifying one, and "a 1970s kitchen with yellowed cabinets" fits countless rooms. The model picks one each time, and nothing carries its choice into the next shot.</p>

<h3>Can I use a photo of a real room?</h3>
<p>Yes, if you have the right to use it. A real room is one of the strongest location references there is. The catch is that you only get the angles you photographed, so photograph the space from each direction you plan to shoot.</p>

<h3>Does this work with character reference photos at the same time?</h3>
<p>On models that take references, yes. Seedance accepts several reference images, Kling takes elements and Veo takes references in its reference mode, so a location reference can travel alongside your characters' photos. Veo keeps the list short, and on RevaultAI its reference mode makes 8-second clips. Wan 2.6 can't take reference photos at all, for characters or locations.</p>

<h3>Will the room look exactly the same in every shot?</h3>
<p>No. A reference anchors a location; it doesn't clone it. Expect the room to be recognisably the same — the same layout, the same furniture, the same windows in the same places — not pixel-identical. Small details, surface textures and especially lighting can still shift from shot to shot.</p>
`,
  },
  {
    slug: "edit-ai-video-clips-premiere-resolve",
    title: "How to Turn AI Video Clips Into an Edit in Premiere Pro or DaVinci Resolve",
    seoTitle: "How to Edit AI Video Clips in Premiere Pro or DaVinci Resolve (2026)",
    description:
      "How to edit AI video clips together: rename takes, match frame rates, build a rough cut, then import an EDL into Premiere Pro or DaVinci Resolve.",
    date: "2026-09-21",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "9 min",
    faq: [
      ["Can I edit AI video clips in DaVinci Resolve for free?", "Yes. Resolve's free edition opens EDLs and cuts a timeline together at no cost — you only pay if you need Studio-only features like certain codecs or extra noise reduction. Import your clips into the Media Pool, then use File > Import > Timeline to bring in the EDL."],
      ["What is a CMX 3600 EDL?", "A CMX 3600 EDL is a plain-text file that lists cut decisions — which clip, which in and out points, and where each piece lands on a timeline — without containing any video itself. It's an old broadcast format, but it's still the one nearly every editor, including Resolve and Premiere Pro, can read, which makes it a reliable way to move a cut between AI generation tools and a real editing app."],
      ["Why are my shots offline after importing an EDL?", "An EDL names each clip by filename but doesn't carry the media itself, so if the editor can't find a file with a matching name in the location it expects, that shot shows up offline. In Premiere Pro, right-click the offline clip, choose Link Media, and point it at the folder holding your clips. In Resolve, importing the clips into the Media Pool before importing the EDL usually links them automatically, since Resolve matches by filename."],
      ["Can I import an EDL into CapCut?", "No. CapCut and most mobile and consumer editors don't support EDL import, so an EDL built for Resolve or Premiere Pro won't open there. Work from a plain-text cut list instead — which clip, which in and out points, and which order — and rebuild the sequence by hand using that as a guide."],
    ],
    content: `
<p>AI generation doesn't hand you a scene. It hands you a folder: twenty-three files with names like <code>gen_8841_v3.mp4</code>, running anywhere from four to fifteen seconds, some at 24fps and some at 30, half of them rejects you almost deleted. Somewhere in that folder is your scene — but nothing about the folder tells you where.</p>

<p>Turning that pile into a cut you can watch is a real step, with its own tools and its own failure points, and it's the step most AI filmmaking guides skip. This one doesn't. It covers the manual workflow in full — good to know even if you never touch RevaultAI — and then the shortcut we built once we got tired of doing it by hand.</p>

<h2>Why AI Video Clips Are Hard to Edit</h2>

<p>A few things make a folder of AI generations a worse starting point than raw footage from a shoot, not just a smaller one.</p>

<p><strong>The filenames carry no information.</strong> A camera or phone at least names files in the order it shot them. A generation tool usually names files by job ID, so <code>gen_8841_v3.mp4</code> tells you nothing about which shot it belongs to or where it falls in the scene. You're reconstructing shot order from memory, not reading it off the file list.</p>

<p><strong>Lengths are arbitrary and rarely match what the scene needs.</strong> You asked for eight seconds; the model gave you eight seconds of an action that resolves in three. The rest is dead air, a held frame, or the shot quietly falling apart. Every clip needs to be trimmed before it's usable, not just placed.</p>

<p><strong>Frame rates aren't guaranteed to match.</strong> Different models, or the same model on different runs, can hand back clips at different frame rates — 24fps next to 30fps next to something in between. Nothing in the filename or thumbnail tells you this. It only shows up once you're cutting and something lands a few frames off from where you placed it.</p>

<p><strong>The best moment is often hidden inside a take you rejected.</strong> This is the one that costs people the most footage. A take fails because a hand drifts at the six-second mark — but the first two seconds, before it drifts, are clean. Most people watch a failed take, see the failure, and throw the whole eight seconds away. The usable fragment goes with it. See <a href="/blog/why-ai-video-generations-fail">why AI video generations fail</a> for more on how and where that drift tends to start — it's rarely the whole clip, and knowing where it starts is exactly what tells you where to cut.</p>

<h2>The Manual Workflow, Done Properly</h2>

<p>None of this requires special software. It's the same discipline an editor applies to any footage — it just matters more here, because AI clips give you fewer cues for free.</p>

<h3>1. Collect every take, including rejects, and rename them in shot order</h3>

<p>Pull every generation for the scene into one folder — keepers and rejects both, for the reason above. Then rename them to reflect shot order and take number: <code>01_wide_take1.mp4</code>, <code>01_wide_take2.mp4</code>, <code>02_closeup_take1.mp4</code>, and so on. This is tedious and worth doing anyway. A consistent naming scheme is the difference between an edit you can navigate and a folder you have to re-watch from scratch every time you lose your place.</p>

<h3>2. Check each clip's frame rate before you build a timeline</h3>

<p>Before you touch an edit, check what frame rate each clip actually is. Most editors show this in a media browser or clip properties panel. Count how many clips share each rate, and set your project or sequence to whichever rate most of your clips are already at — don't default to 24 or 30 out of habit if your footage doesn't match.</p>

<p>The reason this matters: a timeline runs at one rate, and every clip on it gets mapped onto that rate's frames. A clip generated at a different rate than the timeline has to be stretched or resampled to fit, and that resampling is what makes a cut land a few frames early or late — a flinch that lands just after the punch instead of on it, a door that closes a beat after the sound of it closing. It's rarely dramatic, but it's exactly the kind of thing that makes a cut feel slightly wrong without an obvious cause. Setting the timeline to match your majority frame rate first, and flagging the odd clips out, avoids chasing that problem after the fact.</p>

<h3>3. Watch each clip for usable stretches and mark in and out points</h3>

<p>Watch every clip start to finish, including rejects, and mark where it's actually usable — not just where it starts and ends. The best moment in a clip is often in the middle, a second or two before whatever caused you to reject it: before a face starts to drift, before a hand loses its shape, before the camera move overshoots. Marking a tight in and out point around that stretch, rather than using the clip's full length, is usually what turns a failed take into a usable shot.</p>

<h3>4. Assemble a rough cut in order, then note what's missing</h3>

<p>Lay your marked selects onto the timeline in story order. Don't worry about transitions or polish — the goal here is a rough cut, a sequence of the right shots in the right order at roughly the right length, so you can see the scene as a whole for the first time. Once it's assembled, the gaps are obvious: a reaction shot you never generated, an insert that would smooth a jump cut, a line of dialogue with no coverage. Write those down. That list is your next generation batch, not a vague sense that "something's missing."</p>

<h2>What an EDL Actually Is</h2>

<p>Once you've got a cut worth keeping — whether you built it by hand or with something else — you'll usually want it in a real editor rather than stuck wherever you assembled it. That's what an EDL is for.</p>

<p>An <strong>EDL</strong> (Edit Decision List) is a plain-text file that records cut decisions: which clip, which in and out points within that clip, and where the resulting piece lands on a timeline. It doesn't contain any video — it's a list of instructions, not footage. That means the clips it refers to have to sit in a folder the editor can find, with filenames that match what the EDL expects; the EDL and the media are two halves of the same delivery.</p>

<p>The format almost every editor reads is <strong>CMX 3600</strong>, a decades-old broadcast standard that's outlived several generations of editing software because it's simple and nearly universal. If you want your cut to open in someone else's editor — or your own, on a different machine — a CMX 3600 EDL alongside your clips is the most portable way to hand it over.</p>

<h2>Opening an EDL in Resolve, Premiere Pro, and Elsewhere</h2>

<p>Exact menu names shift a little between versions, but the shape of the process is stable.</p>

<p><strong>DaVinci Resolve:</strong> Import your clips into the Media Pool first, before you touch the EDL — Resolve links each shot in the EDL to a clip by matching filenames, so the clips need to already exist in your project. Then go to File > Import > Timeline and choose the EDL. If everything's named consistently, the timeline builds itself with every shot already placed and trimmed.</p>

<p><strong>Premiere Pro:</strong> File > Import and select the EDL file. Premiere will ask you to confirm a sequence frame rate as it builds the timeline — set it to match your clips' actual rate, not a default. If any shots come in offline (a red slate instead of the clip), right-click the offline clip and choose Link Media, then point it at the folder holding your footage.</p>

<p><strong>CapCut and most mobile editors:</strong> these don't import EDLs at all. If you're cutting on a phone or in a consumer app without EDL support, work from a written cut list instead — clip name, in and out points, and order — and rebuild the sequence by hand using that as your guide.</p>

<h2>The Shortcut: RevaultAI Finish</h2>

<p>We built <a href="/tools">Finish</a> because we were doing the workflow above by hand, on our own films, and got tired of it. It doesn't replace an editor — it does the part before the editor, the part this article has walked through manually.</p>

<p>Finish works on clips generated on RevaultAI within a project — keepers and rejects alike. It doesn't take uploaded footage yet, so it's a fit for a scene you generated here, not a folder from somewhere else.</p>

<p>Point it at a project and it reads every clip, roughly once a second, for usable stretches, for defects with their timings, and for the single best moment in each take — including the rejects, which is where a lot of the value in a failed generation usually sits. From that reading it assembles an ordered rough cut with in and out points already marked, a reason for each shot it chose, and a list of the shots still missing from the scene, each with a ready-to-use generation prompt. You can watch the assembled cut in the browser before you export anything.</p>

<p>When it's ready, "Download the edit" gives you one zip: the clips under clean, ordered names, a CMX 3600 EDL, a plain-text cut sheet for CapCut and other editors that don't read EDLs, and import instructions. It reads each clip's real frame rate from the file itself and names any clips whose rates differ from the rest, rather than silently letting them land a few frames off the way an unchecked mismatch would. It's free while it's new.</p>

<div class="cta-inline">
<strong>Try Finish on a Project</strong>
<p>Turn a project's takes — keepers and rejects — into a rough cut and an edit that opens already trimmed in Resolve or Premiere Pro. Free while it's new. Sign-in required.</p>
<a class="cta-btn" href="/tools">See Finish on the Tools Page</a>
</div>

<h2>Honest Limits</h2>

<p>Whether you build the cut by hand or with Finish, be clear-eyed about what you end up with. It's a rough cut — an ordered, trimmed sequence you refine from here, not a finished film. It's cuts only: no transitions, no color, no sound mix. And an EDL holds a single frame rate; if your scene mixes rates, check the affected shots after import, or conform your clips to one rate before you rely on the timeline's timing.</p>

<p>Keeping characters, wardrobe and props consistent from shot to shot matters as much once you're editing as it did while you were generating — a cut can't paper over a continuity break the way a single shot sometimes can. If drift is showing up across your takes, <a href="/blog/ai-video-character-consistency">how to keep characters consistent in AI video</a> covers the causes and the fixes in more depth.</p>

<h2>Frequently Asked Questions</h2>

<h3>Can I edit AI video clips in DaVinci Resolve for free?</h3>
<p>Yes. Resolve's free edition opens EDLs and cuts a timeline together at no cost — you only pay if you need Studio-only features like certain codecs or extra noise reduction. Import your clips into the Media Pool, then use File > Import > Timeline to bring in the EDL.</p>

<h3>What is a CMX 3600 EDL?</h3>
<p>A CMX 3600 EDL is a plain-text file that lists cut decisions — which clip, which in and out points, and where each piece lands on a timeline — without containing any video itself. It's an old broadcast format, but it's still the one nearly every editor, including Resolve and Premiere Pro, can read, which makes it a reliable way to move a cut between AI generation tools and a real editing app.</p>

<h3>Why are my shots offline after importing an EDL?</h3>
<p>An EDL names each clip by filename but doesn't carry the media itself, so if the editor can't find a file with a matching name in the location it expects, that shot shows up offline. In Premiere Pro, right-click the offline clip, choose Link Media, and point it at the folder holding your clips. In Resolve, importing the clips into the Media Pool before importing the EDL usually links them automatically, since Resolve matches by filename.</p>

<h3>Can I import an EDL into CapCut?</h3>
<p>No. CapCut and most mobile and consumer editors don't support EDL import, so an EDL built for Resolve or Premiere Pro won't open there. Work from a plain-text cut list instead — which clip, which in and out points, and which order — and rebuild the sequence by hand using that as a guide.</p>
`,
  },
  {
    slug: "how-to-choose-ai-video-model-for-shot",
    title: "How to Choose the Best AI Video Model for Your Shot",
    seoTitle: "How to Choose the Best AI Video Model for a Shot (2026)",
    description:
      "Choose the best AI video model for a shot by matching dialogue, duration, motion, difficulty and cost — not a ranking. A shot-first checklist for AI filmmakers.",
    date: "2026-09-20",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "12 min",
    faq: [
      ["What is the best AI video model?", "There isn't one best model — there's a best model for each shot. Among the models you can generate with on RevaultAI, Veo 3.1 is the pick for close-ups and spoken lines, Kling 3.0 for fast action and dense crowds, Seedance for camera control, physics and (Seedance 2.5) takes up to 30 seconds, MiniMax H3 Max for shots that have to match a reference set of up to twelve files, and Wan 2.6 for cheap iteration on simple single-subject shots. Describe the shot you actually need to make and choose from there."],
      ["Should I use the same AI model for every shot?", "Not necessarily. Shots in the same film often make very different demands — a dialogue close-up, a chase and a long unbroken camera move don't ask for the same things — so many filmmakers route each shot to the model that fits it and use a cheaper model to block the film first. The trade-off is that different models can render with a slightly different look, so test how your chosen models cut together before committing to a mixed-model scene."],
      ["Which model is best for dialogue?", "Dialogue needs a model with native audio. On RevaultAI that means Veo 3.1 and Seedance 2.0 or 2.5; Wan 2.6 and Kling 3.0 don't generate audio. Veo 3.1 is the strongest fit for a close-up with a spoken line but tops out at 8 seconds, so longer spoken exchanges are a job for Seedance, which supports up to 15 seconds on 2.0 and up to 30 on 2.5. Put the spoken line in quotes in your prompt."],
      ["Which model is best for cinematic camera movement?", "For complex, deliberate camera moves, Seedance is the strongest fit — director-level camera language works on it, and Seedance 2.5 can hold a developing move for up to 30 seconds without a cut. Veo 3.1 responds well to detailed cinematography for shorter shots. If the subject is moving fast, Kling 3.0 works best with a simple camera, because a complex move competes with the subject motion."],
      ["Does AI video generation cost depend on the model?", "Yes. On RevaultAI credits are charged per second of output, and the rate depends on the model: MiniMax H3 Max is 1 credit per second at 480p, 2 at 768p and 3 at 1080p, Wan 2.6 is 2, Kling 3.0 is 3, Seedance 2.0 is 3 at draft and 6 at 720p, Veo 3.1 is 4, and Seedance 2.5 is 6 at draft and 12 at 720p. The cost of a take is the rate multiplied by its duration, so an 8-second Veo 3.1 take costs 32 credits and a 30-second Seedance 2.5 take costs 360."],
    ],
    content: `
<p>The best AI video model for a shot is rarely the model at the top of a ranking. A close-up of someone speaking, a courier sprinting through a crowded market and a thirty-second unbroken camera move each ask for something different, and today's AI video generation models are strong at different things. Pick by the shot, and most of the decision makes itself.</p>

<p>This guide is a decision process, not an AI video model comparison. It covers the questions that decide which model fits a shot — dialogue, duration, motion, difficulty and cost — using the ten models you can generate with on RevaultAI, across five families: Wan 2.6, Kling 3.0, MiniMax H3 Max, Seedance 2.0 and 2.5, and Veo 3.1. If you want the named-model comparison instead, start with <a href="/blog/kling-vs-runway-vs-veo-best-ai-video-model-filmmakers-2026">Kling 3.0 vs Runway Gen-4.5 vs Veo 3.1</a> (which also covers Runway, one of the models we don't generate with) or the <a href="/blog/which-ai-video-model-to-use-seedance-veo-kling-wan">Seedance, Veo, Kling and Wan overview</a>. This article picks up where those stop: you have a specific shot, and you need to know what to generate it with.</p>

<h2>Stop Asking “Which Model Is Best?”</h2>

<p>“Which AI video model should I use?” is the most common question in AI filmmaking, and it can't be answered as asked, because a model isn't a quality level. It's a set of trade-offs. The ranking you'll find at the top of a leaderboard averages across many kinds of shots; your shot is one kind.</p>

<p>Look at how the models available on RevaultAI actually differ:</p>

<ul>
<li><strong>Veo 3.1</strong> generates native audio and lip-synced dialogue alongside the picture, and it's the right choice for close-ups, spoken lines and hero shots that need to look expensive. It also caps at 8 seconds and isn't the best pick for fast action or large crowds.</li>
<li><strong>Kling 3.0</strong> is the motion specialist — fast action, chases, physical performance and dense crowds hold together where other models smear. It doesn't generate audio and caps at 10 seconds.</li>
<li><strong>Seedance 2.0</strong> brings director-level camera control, real-world physics and native audio, at either draft (480p) or 720p resolution.</li>
<li><strong>Seedance 2.5</strong> adds the longest single takes available — up to 30 seconds of continuous footage — and is by far the most expensive per second at 720p.</li>
<li><strong>MiniMax H3 Max</strong> is the reference specialist: up to twelve reference files, and the only model here that keeps them when you also open on an exact first frame. Three tiers at 480p, 768p and 1080p, and the only model offering 4:3 or 3:4.</li>
<li><strong>Wan 2.6</strong> is the fastest and cheapest, and works best with one clear subject doing one clear action. It's where you block a film, not where you finish a crowd scene.</li>
</ul>

<p>Every one of those is the right answer for some shot and the wrong answer for another. The “Veo vs Kling vs Seedance” argument is really an argument about which shot each person happened to be making that week. So change the question. Not “which model is best?” but “what does this shot need, and which model gives me that at a cost I can afford to iterate on?”</p>

<h2>Start With the Shot Requirements</h2>

<p>Before you look at a single model, write down what the shot demands. Nine requirements do most of the work when you choose an AI video model:</p>

<ul>
<li><strong>Dialogue and audio.</strong> Does anyone speak, or does the shot need synchronized sound? Only Veo 3.1 and the Seedance models generate native audio on RevaultAI. Wan 2.6 and Kling 3.0 don't, which rules them out for spoken lines before anything else is considered.</li>
<li><strong>Character count.</strong> One subject is the easy case, and Wan 2.6 handles it cheaply. Several characters in the same frame raise the difficulty for every model, and Wan in particular is weakest with multiple simultaneous events.</li>
<li><strong>Camera movement.</strong> A locked-off shot has almost no constraint. A complex, deliberate move — a crane, an orbit, a developing push — favors Seedance, where director-level camera language works. On Kling 3.0 keep the camera simple, because a complicated move competes with the subject motion.</li>
<li><strong>Duration.</strong> Every model has a ceiling, and the ceilings are very different. This often decides the shot on its own — see the next sections.</li>
<li><strong>Physical interaction.</strong> Fights, collisions, fabric, liquids and props being handled. Kling 3.0 holds physical performance together, and Seedance is built around real-world physics.</li>
<li><strong>Reference image.</strong> If you already have the frame the shot should start from, Generate accepts an optional starting frame, which removes a lot of guesswork about composition, wardrobe and set. One detail: with Kling 3.0 the aspect ratio is taken from the starting image rather than chosen separately.</li>
<li><strong>Aspect ratio.</strong> Veo 3.1 supports 16:9 and 9:16 only. Wan 2.6 and Kling 3.0 add 1:1, and the Seedance models add 21:9.</li>
<li><strong>Motion complexity.</strong> Fast, dense, many-bodies motion points to Kling 3.0. Quiet, close, held moments — a face, a small gesture — point to Veo 3.1 or, when budget matters more, Wan 2.6.</li>
<li><strong>Realism and stylization.</strong> Veo 3.1 is described as the best all-round image quality, and Seedance is strongest where real-world physics has to look right. Nothing in the model data singles out any model as the stylized one, so treat a stylized look as something to test on a cheap tier rather than assume.</li>
</ul>

<p>Five minutes on this list before you generate usually saves more credits than any prompt trick. If you're working from a script rather than a single idea, break the scene into a shot list first — <a href="/blog/how-to-break-script-into-shots-ai-video">how to break a script into shots</a> covers that — and run each shot through the list on its own.</p>

<h2>Difficulty Matters</h2>

<p>Two shots can both be “a person, eight seconds, cinematic” and be completely different levels of work for a model. The requirements above tell you what a shot needs; difficulty tells you how likely it is to go wrong, and therefore how many takes you should expect to spend. Some things reliably raise it:</p>

<ul>
<li><strong>Hands.</strong> Hands have many small joints in constant relative motion, which is the combination current models handle least reliably. A hand in the background is one thing; a hand that's the subject of the frame is another.</li>
<li><strong>Small objects.</strong> A hand handling a pen, a key or a card asks the model to resolve two shapes making convincing contact. Small props also have to stay the same object from the first frame to the last.</li>
<li><strong>Crowds.</strong> Background figures need consistent, plausible behavior for the whole take. A crowd multiplies the number of things that can drift.</li>
<li><strong>Multiple characters.</strong> More than one character raises difficulty, especially when they touch, cross paths or block each other. Each one is another identity the model has to hold.</li>
<li><strong>Reflective surfaces.</strong> Mirrors, glass, water and polished metal have to stay coherent with everything they reflect, which the model has to invent frame by frame.</li>
<li><strong>Dialogue.</strong> Speech adds lip sync on top of everything else in the frame, so a talking shot is harder than the same shot in silence.</li>
<li><strong>Long takes.</strong> The longer a shot runs relative to the model's limit, the more frames can drift. Ten seconds is a moderate ask on a model that goes to fifteen and a demanding one on a model that stops at ten.</li>
</ul>

<p>These stack. A single character with a locked camera in a quiet room is easy. The same character holding a glass of wine, in front of a mirror, delivering a line, is three difficulty factors in one frame. Notice how many your shot has before you generate, and you can respond in advance: pick a stronger model, budget for more takes, or change the shot (more on that below). Difficulty is also relative to the model — a 15-second take is at the ceiling for Seedance 2.0 and only halfway for Seedance 2.5.</p>

<p>If a shot has already failed and you're not sure why, paste the prompt into <a href="/autopsy">Generation Autopsy</a> for a diagnosis, and see <a href="/blog/why-ai-video-generations-fail">why AI video generations fail</a> for the common causes.</p>

<h2>Duration Can Eliminate Models Immediately</h2>

<p>Duration is the fastest filter, because it's a hard limit rather than a preference. These are the durations each model supports in RevaultAI's generator today:</p>

<ul>
<li><strong>Wan 2.6</strong> — 5, 10 or 15 seconds</li>
<li><strong>Kling 3.0</strong> — 5 or 10 seconds</li>
<li><strong>Seedance 2.0</strong> (draft and 720p) — 5, 10 or 15 seconds</li>
<li><strong>Seedance 2.5</strong> (draft and 720p) — 5, 10, 15 or 30 seconds</li>
<li><strong>MiniMax H3 Max</strong> (all three tiers) — 5, 10 or 15 seconds</li>
<li><strong>Veo 3.1</strong> — 4, 6 or 8 seconds</li>
</ul>

<p>They're fixed options, not a slider, and a few things follow from that:</p>

<ul>
<li>A shot that has to run longer than 8 seconds eliminates Veo 3.1.</li>
<li>Longer than 10 seconds eliminates Kling 3.0 as well.</li>
<li>Longer than 15 seconds leaves exactly one option: Seedance 2.5, at draft or 720p. Nothing else generates a 30-second take here.</li>
<li>4 and 6 seconds exist only on Veo 3.1. Every other model starts at 5.</li>
</ul>

<p>Duration also cuts the other way. Choose the shortest supported duration that serves the shot, not the longest the model allows — you pay per second, and a shorter take is a shorter time for something to go wrong.</p>

<p>Aspect ratio is a second hard filter. A 21:9 frame leaves the Seedance and MiniMax models, a 1:1 frame rules out Veo 3.1, and 4:3 or 3:4 exist only on MiniMax. A shot that must be vertical or square is worth checking against the model's ratios before you write the prompt, not after.</p>

<p>The models that survive both filters are your shortlist. Whether a shot has to stay unbroken matters here: a long take that can't cut has very few options, while a shot you're free to cut can be split into shorter pieces that open up more of them.</p>

<h2>Consider Cost Per Shot</h2>

<p>On RevaultAI, credits are charged per second of output and priced by model, so the cost of any take is the per-second rate multiplied by its duration. The current rates:</p>

<ul>
<li><strong>MiniMax H3 Max Draft (480p)</strong> — 1 credit per second (5 seconds is 5)</li>
<li><strong>Wan 2.6 Fast</strong> — 2 credits per second (a 5-second take is 10 credits)</li>
<li><strong>MiniMax H3 Max Standard (768p)</strong> — 2 credits per second (10 seconds is 20)</li>
<li><strong>Kling 3.0 Cinematic</strong> — 3 credits per second (10 seconds is 30)</li>
<li><strong>Seedance 2.0 Draft (480p)</strong> — 3 credits per second (5 seconds is 15)</li>
<li><strong>MiniMax H3 Max 1080p</strong> — 3 credits per second (10 seconds is 30)</li>
<li><strong>Kling 4.0</strong> — 4 credits per second (a 30-second take at 1080p is 120 credits)</li>
<li><strong>Veo 3.1 Native Audio</strong> — 4 credits per second (8 seconds is 32)</li>
<li><strong>Seedance 2.0 (720p)</strong> — 6 credits per second (5 seconds is 30)</li>
<li><strong>Seedance 2.5 Long take, draft (480p)</strong> — 6 credits per second (10 seconds is 60)</li>
<li><strong>Seedance 2.5 Long take (720p)</strong> — 12 credits per second (10 seconds is 120)</li>
</ul>

<p>The MiniMax H3 Max tiers are worth knowing about when a shot has to match something. They take up to twelve reference files against Kling's four, and they are the only models here that keep a reference set <em>and</em> open on an exact first frame — every other model drops the references when you attach a starting frame. That makes them the natural choice for a chained shot that has to keep a face. At 1, 2 and 3 credits a second they are also the cheapest route to 1080p in the catalog.</p>

<p>The cheapest model and the best value are often different models. The cheapest option is the lowest cost per take; the best value is the lowest cost per <em>usable</em> take. Say a fast chase through a crowd takes six attempts on a model that struggles with crowds, and two on one built for them. Those numbers are illustrative, not measured, but the arithmetic is the point: six takes at 10 credits is 60 credits, and two takes at 15 is 30. The cheap model was more expensive.</p>

<p>The same logic runs the other way. If a shot is simple — one subject, one clear action, a static camera — paying top-tier rates is waste, and Wan 2.6 at 2 credits per second is a good place to spend most of your takes. A useful habit is to keep track of credits per keeper, not credits per take.</p>

<p>The draft tiers exist for exactly this. Both Seedance versions have a 480p draft at half the per-second rate of the 720p tier. Draft output is for testing a shot, not for final delivery: prove that a 30-second take holds together at 180 credits, and only then commit 360 to the 720p version. A generation that fails outright is refunded, but one that completes and simply isn't what you wanted still costs what it costs — which is the strongest argument for testing before you spend.</p>

<h2>One Film Can Use Multiple Models</h2>

<p>Nothing says a film has to be made on one model. Shots in the same scene make different demands, and AI filmmaking models are strong in different places, so a common workflow is to route each shot to the model that fits it. A single short scene might go like this:</p>

<ul>
<li><strong>Block it cheap.</strong> Rough out framing, timing and action on Wan 2.6, at 10 credits for a 5-second take, until you know what each shot actually is.</li>
<li><strong>The chase.</strong> Generate the crowded, fast-moving shot on Kling 3.0, which holds fast action and crowds together (10 seconds is 30 credits).</li>
<li><strong>The spoken line.</strong> Generate the close-up on Veo 3.1, which produces the dialogue with the picture (8 seconds is 32 credits).</li>
<li><strong>The unbroken reveal.</strong> Prove the long, developing camera move on Seedance 2.5 Draft first, then re-run it at 720p if it holds.</li>
<li><strong>Everything simple.</strong> Inserts, cutaways and quiet establishing shots stay on the cheapest model that does the job.</li>
</ul>

<p>Routing shots this way means you pay top-tier rates only where the shot needs them. The honest trade-off is that different models can render with a slightly different look, so cutting between them takes care. Test a mixed sequence before you commit to it, and lean on cuts — a change of angle, an insert — to carry the switch rather than swapping models mid-action.</p>

<p>A shot list makes this workable: <a href="/scene-breakdown">Scene Breakdown</a> turns a scene into numbered shots with camera, lighting and duration, and each one can then be assigned a model on its own merits.</p>

<h2>When to Simplify the Shot Instead</h2>

<p>Sometimes no model is a good answer, and the right move is to change the shot rather than search harder for a model. Four fixes come up repeatedly:</p>

<ul>
<li><strong>Shorten the take.</strong> If a shot only works as a long take because you assumed it had to be one, shorten it. Fewer seconds means fewer frames to drift, and it often puts more models back in play.</li>
<li><strong>Split the action.</strong> One shot holding a character crossing a room, picking something up <em>and</em> speaking is really three shots. Split it, and each piece gets easier and can go to whichever model suits it.</li>
<li><strong>Use a reference frame.</strong> Generating from a starting frame instead of a description removes guesswork about composition and wardrobe. <a href="/frame-planner">Frame Planner</a> helps you decide where a shot starts and where it lands, with an image prompt for each frame, and the opening frame can go straight into image-to-video from Generate.</li>
<li><strong>Simplify the blocking.</strong> Cut the second character, put the hand out of frame, move the camera less, or stop the subject before they touch the prop. A shot that suggests the action often reads as well as one that shows all of it.</li>
</ul>

<p>These are also the fixes to try before spending more credits on a shot that keeps failing. If the same thing breaks on every take, the shot is usually the problem, not the model.</p>

<h2>A Practical Model-Selection Checklist</h2>

<p>Run any shot through this before you generate. It takes about a minute.</p>

<ul>
<li><strong>Audio:</strong> Does anyone speak, or does it need synchronized sound? If yes, shortlist Veo 3.1 or Seedance only.</li>
<li><strong>Length:</strong> How long must the take be, and can it cut? Over 8 seconds removes Veo, over 10 removes Kling, over 15 leaves only Seedance 2.5.</li>
<li><strong>Frame:</strong> Which aspect ratio does it need? 21:9 means Seedance; 1:1 rules out Veo.</li>
<li><strong>Subjects:</strong> How many characters, and does anyone touch or cross paths? Are there crowds?</li>
<li><strong>Motion:</strong> Is the action fast or physical (Kling 3.0, Seedance) or quiet and close (Veo 3.1, Wan 2.6)?</li>
<li><strong>Camera:</strong> Is the move complex and deliberate (Seedance) or simple (anything, and best for Kling)?</li>
<li><strong>Start:</strong> Do you have a reference frame you can start from?</li>
<li><strong>Difficulty:</strong> Count the hard factors — hands, small objects, crowds, multiple characters, reflective surfaces, dialogue, long takes. Two or more means budget extra takes or simplify.</li>
<li><strong>Cost:</strong> Multiply the per-second rate by the duration. Would a draft tier prove it first?</li>
<li><strong>Fallback:</strong> If nothing fits, can you shorten it, split it, use a reference frame or simplify the blocking?</li>
</ul>

<h2>Use RevaultAI Which Model?</h2>

<p>You can run that checklist by hand, or let <a href="/which-model">Which Model</a> do the first pass. You describe the shot in plain language — a sentence or two, up to 800 characters — and it returns:</p>

<ul>
<li><strong>Two or three ranked recommendations.</strong> Rank one is the best fit, not the most expensive model. If a cheap model genuinely does the job, it ranks first.</li>
<li><strong>The reason for each pick</strong>, written about your shot specifically rather than the model in general, plus <strong>one honest trade-off</strong> — what you give up by choosing it.</li>
<li><strong>A suggested duration</strong> — always one the model actually supports, and the shortest one that serves the shot.</li>
<li><strong>The real credit cost</strong> for that model and duration, calculated from the same rates the generator charges rather than estimated.</li>
<li><strong>A difficulty score out of 10</strong>, with a label, the <strong>factors</strong> most likely to break the shot, what's straightforward about it, and, when it helps, a <strong>practical suggestion</strong> — splitting the shot, shortening the take, using a reference frame or simplifying the action.</li>
</ul>

<p>Only models you can generate with on RevaultAI are ever recommended: Wan 2.6, Kling 3.0, MiniMax H3 Max (three tiers), Seedance 2.0 and 2.5 (draft and 720p tiers) and Veo 3.1. If a shot is hard for every one of them, it says so instead of forcing a pick. The reasoning is written by an AI advisor working from the app's model catalog, while durations and credit costs come from that catalog directly, so it can't quote a price or a length the generator doesn't offer. Treat it as an informed starting point, not a verdict.</p>

<p>If you're signed in, it also shows your own record: for models you've generated with at least a few times, how many takes you approved, roughly what each keeper cost in credits, and what you most often rejected them for. That comes from your own approvals, not a global leaderboard, and small samples say less — treat anything under ten attempts as a hint.</p>

<p>When you're ready, each recommendation has a button that takes you to <a href="/generate">Generate</a> with that model already selected. Signed-out visitors are asked to sign in first, since generating uses credits. The handoff sets the model, not the prompt or the duration, so write your prompt and set the suggested duration there. If you don't have a prompt yet, <a href="/scene-breakdown">Scene Breakdown</a> will write one for each shot.</p>

<div class="cta-inline">
<strong>Find the Right Model for Your Shot</strong>
<p>Describe the shot and get ranked model recommendations with a suggested duration, the real credit cost, trade-offs and a difficulty score. Free. No account required.</p>
<a class="cta-btn" href="/which-model">Which Model Should I Use?</a>
</div>

<h2>Frequently Asked Questions</h2>

<h3>What is the best AI video model?</h3>
<p>There isn't one best model — there's a best model for each shot. Among the models you can generate with on RevaultAI, Veo 3.1 is the pick for close-ups and spoken lines, Kling 3.0 for fast action and dense crowds, Seedance for camera control, physics and (Seedance 2.5) takes up to 30 seconds, MiniMax H3 Max for shots that have to match a reference set of up to twelve files, and Wan 2.6 for cheap iteration on simple single-subject shots. Describe the shot you actually need to make and choose from there.</p>

<h3>Should I use the same AI model for every shot?</h3>
<p>Not necessarily. Shots in the same film often make very different demands — a dialogue close-up, a chase and a long unbroken camera move don't ask for the same things — so many filmmakers route each shot to the model that fits it and use a cheaper model to block the film first. The trade-off is that different models can render with a slightly different look, so test how your chosen models cut together before committing to a mixed-model scene.</p>

<h3>Which model is best for dialogue?</h3>
<p>Dialogue needs a model with native audio. On RevaultAI that means Veo 3.1 and Seedance 2.0 or 2.5; Wan 2.6 and Kling 3.0 don't generate audio. Veo 3.1 is the strongest fit for a close-up with a spoken line but tops out at 8 seconds, so longer spoken exchanges are a job for Seedance, which supports up to 15 seconds on 2.0 and up to 30 on 2.5. Put the spoken line in quotes in your prompt.</p>

<h3>Which model is best for cinematic camera movement?</h3>
<p>For complex, deliberate camera moves, Seedance is the strongest fit — director-level camera language works on it, and Seedance 2.5 can hold a developing move for up to 30 seconds without a cut. Veo 3.1 responds well to detailed cinematography for shorter shots. If the subject is moving fast, Kling 3.0 works best with a simple camera, because a complex move competes with the subject motion. For more on the moves themselves, see <a href="/blog/ai-video-camera-shots-movements">AI video camera shots and movements</a>.</p>

<h3>Does AI video generation cost depend on the model?</h3>
<p>Yes. On RevaultAI credits are charged per second of output, and the rate depends on the model: MiniMax H3 Max is 1 credit per second at 480p, 2 at 768p and 3 at 1080p, Wan 2.6 is 2, Kling 3.0 is 3, Seedance 2.0 is 3 at draft and 6 at 720p, Veo 3.1 is 4, and Seedance 2.5 is 6 at draft and 12 at 720p. The cost of a take is the rate multiplied by its duration, so an 8-second Veo 3.1 take costs 32 credits and a 30-second Seedance 2.5 take costs 360.</p>
`,
  },
  {
    slug: "how-to-break-script-into-shots-ai-video",
    title: "How to Break a Script Into Shots for AI Video",
    seoTitle: "How to Break a Script Into Shots for AI Video (2026 Guide)",
    description:
      "How to break a script into shots for AI video: find the dramatic beats, choose coverage, plan camera movement and continuity, and match duration to your model.",
    date: "2026-09-17",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "15 min",
    faq: [
      ["How many shots should a scene have?", "There's no fixed number — it depends on how many dramatic beats the scene contains and how much coverage those beats need to cut together. A short two-person confrontation often lands somewhere between five and twelve shots once you include an establishing shot, singles, reactions and any inserts. A simple one-beat scene might need three. Let the beats set the count, not a target number."],
      ["Should every line of dialogue get its own shot?", "No. A shot list isn't a transcript. If two characters trade several lines without anything changing emotionally or physically, a single held shot can cover all of them. Give a line its own shot when something turns on it — a reveal, a reaction, a decision — not simply because a new line started."],
      ["How long should AI video shots be?", "It depends on the model and on how much is happening in the shot. A simple, mostly static shot can often hold for longer than a shot with a lot of action or camera movement, and different models support different maximum durations. Check your target model's limits before writing the shot, and keep the action simple enough to fit comfortably inside whatever duration you choose."],
      ["What is the difference between a shot list and a storyboard?", "A shot list is the written breakdown — shot number, size, action, camera movement and purpose for every shot in a scene. A storyboard is a visual version of that same plan, usually simple drawings or reference frames showing composition. Many productions use both: the shot list to plan and generate, the storyboard to check composition and continuity before committing."],
      ["Can AI create a shot list from a script?", "Yes, within limits. A tool like RevaultAI's Scene Breakdown can turn a scene or logline into a numbered shot list with shot size, camera movement, a lighting note and a generation prompt for each shot. It's a strong starting point, not a finished decision — you'll still want to read it back against the scene and adjust anything that doesn't serve the story."],
    ],
    content: `
<p>It's tempting to type the whole scene into one prompt and hit generate — she walks in, sees the note on the counter, reads it, and her face falls, all in one eight-second clip. Sometimes it half-works. More often, the model has to guess at a dozen decisions you never actually made: where the camera is standing, how long she looks at the note before it registers, whether we're close enough to see her face when it does. Hand a whole scene to a single prompt and you've quietly handed away the director's job along with it — the model is now blocking the scene, choosing the coverage and pacing the reveal, none of which it has any real basis for doing well.</p>

<p>A script isn't a video prompt. It's closer to a floor plan for a scene that hasn't been shot yet, and turning it into something a model can actually generate well means doing the same job a director does on a physical set: breaking the scene into individual shots, each with its own size, angle, movement and reason for existing. That decomposition is what gives you control — over pacing, over what the audience sees and when, and over how cleanly the pieces cut together afterward. This guide walks through how to do it, starting with the story and ending with the prompt, not the other way around.</p>

<h2>What Does It Mean to Break a Scene Into Shots?</h2>

<p>Three words get used loosely in AI filmmaking conversations, and it's worth pinning them down before going further.</p>

<p>A <strong>scene</strong> is a self-contained unit of story — usually one continuous stretch of time in one location, built around a single dramatic question. "Maya confronts her brother about the missing money" is a scene.</p>

<p>A <strong>dramatic beat</strong> is a turn inside that scene: a moment where something changes. Information gets revealed. An emotion shifts. A decision gets made or avoided. Most scenes are built from several beats stacked in sequence, not one flat stretch of action — the confrontation scene above probably has an entrance beat, a discovery beat, and a confrontation beat, at minimum.</p>

<p>A <strong>shot</strong> is the smallest unit you actually generate: one continuous piece of footage from one camera position, covering one beat, or sometimes part of one. A five-beat scene might need eight or ten shots once you account for the coverage that lets you actually cut it together — the reaction shot, the insert, the over-the-shoulder that wasn't a separate "beat" in the story but is very much a separate shot in the edit.</p>

<p>Generating a scene as a single shot skips two levels of decision-making at once. Break the scene into beats first. Then break each beat into the shots it needs.</p>

<h2>Read the Scene Before Thinking About the AI Model</h2>

<p>Before opening a generation tool, read the scene the way an actor or director would — for what it's actually about, not for what it will cost to render. What does each character want in this moment? What changes between the first line and the last? Where's the turn? A shot list built to serve that intent holds together even if you switch models halfway through production. A shot list built around "what's cheap and fast to generate" often serves neither the story nor, in the end, the budget — shots that don't serve the scene tend to get cut anyway, and by then you've already paid for generations you'll never use.</p>

<p>Model choice is a production decision, not a creative one. It affects <em>how</em> you achieve a shot, not whether the shot belongs in the scene. Decide what the story needs first. Decide which model renders each of those shots best second — that's a separate question, worth its own pass once the shot list exists (more on matching shots to models below).</p>

<h2>Identify the Dramatic Beats</h2>

<p>Once you know what the scene is about, break it into the moments where something changes. A useful general set to check any scene against:</p>

<ul>
<li><strong>Entrance</strong> — a character enters the space, or the scene establishes who's already there.</li>
<li><strong>Discovery</strong> — someone notices, finds or realizes something.</li>
<li><strong>Reaction</strong> — the emotional response to that discovery.</li>
<li><strong>Confrontation</strong> — the conflict the scene exists to stage.</li>
<li><strong>Decision</strong> — a choice gets made, spoken or implied.</li>
<li><strong>Exit</strong> — the scene resolves, or someone leaves.</li>
</ul>

<p>Not every scene uses all six, and not every beat needs its own shot — a decision can land entirely in a held expression without a line of dialogue. What matters is naming the beats before naming the shots. If you can't say which beat a shot is serving, that's usually a sign the shot doesn't need to exist, or that it's quietly trying to cover two beats at once and would work better split in two.</p>

<h2>Decide What the Audience Needs to See</h2>

<p>Not every line of dialogue and not every physical action needs a new shot. A shot list isn't a transcript of the scene — it's a plan for what the camera needs to show, and when.</p>

<p>If two characters trade four lines while standing still in a kitchen and nothing changes between the first line and the last, that can be one static two-shot. If the third line is the one where the accusation actually lands, that line probably earns its own close-up. The test isn't "did something happen" — something is always happening. The test is whether the audience needs a new piece of visual information to understand or feel that moment. Cutting on every line is as much a failure of direction as never cutting at all; both bury the moments that actually matter under a flat rhythm.</p>

<h2>Choose Your Establishing Shot</h2>

<p>An establishing shot orients the audience in space before the scene gets closer. It earns its place when the scene opens a new location, shifts scale, or needs the audience to understand geography before action starts — a character crossing a room only reads clearly if we've already seen the room.</p>

<p>It's unnecessary when the scene continues directly from the location the previous scene just established, when the scene is small and character-driven enough that geography isn't the point, or when withholding space is a deliberate choice — a handheld, in-the-room opening that drops the audience in without orientation, because disorientation is the intended feeling. An establishing shot used out of habit rather than need is usually the first shot worth cutting from a list.</p>

<h2>Build the Necessary Coverage</h2>

<p>Coverage is the set of shots that let an edit actually get made — the options a scene needs beyond whatever the "main" shot is, so a cut can move between them without missing anything the audience needed to see. The standard set, adapted for a single beat or a whole scene:</p>

<ul>
<li><strong>Master</strong> — a wide shot holding the full scene or beat, the safety net an editor can always cut back to.</li>
<li><strong>Medium</strong> — waist-up or similar, the default working distance for most dialogue and action.</li>
<li><strong>Close-up</strong> — isolates a face or detail for emotional weight.</li>
<li><strong>Over-the-shoulder</strong> — frames one character from behind another, establishing the relationship between them in the frame.</li>
<li><strong>Reaction</strong> — holds on a character responding to something, often more important than the thing they're reacting to.</li>
<li><strong>Insert</strong> — a tight shot of an object or detail: a hand, a note, a door lock.</li>
</ul>

<p>Not every scene needs all six for every beat, but a scene with none of them beyond a single master shot gives an editor nothing to cut to if a generation doesn't quite work, or if the pacing needs adjusting later. Planning coverage before generating is cheaper than discovering the gap after the fact — RevaultAI's <a href="/coverage">Coverage Planner</a> takes a scene and works out what an editor will actually need to cut it, including what's easy to forget until it's too late.</p>

<h2>Give Every Shot a Purpose</h2>

<p>Before a shot goes on the list, ask one question: <strong>what new information or emotion does this shot deliver?</strong> If the honest answer is "nothing the previous shot didn't already give the audience," that shot is decoration, not direction — and decoration is exactly where a limited generation budget gets wasted.</p>

<p>A wide shot that repeats the same information as the medium shot before it isn't coverage, it's redundancy. A close-up inserted because "close-ups look cinematic" without a reason tied to the beat is filler. Every shot on a working list should be able to answer the purpose question in one sentence — the reveal, the reaction, the detail, the geography — and if it can't, it either needs a clearer job or it needs to come off the list.</p>

<h2>Plan Camera Movement Carefully</h2>

<p>Camera movement should exist because the scene needs it, not because the model is capable of generating it. A push-in works because it mirrors a character's rising attention on something. A pan works because it's revealing something the audience hasn't seen yet. A locked, static camera is a completely valid choice — often the stronger one — when the point of the shot is stillness, tension, or an uninterrupted read on a performance.</p>

<p>Before adding movement to a shot, ask what it's doing that a static frame wouldn't. "The camera slowly pushes in as she notices" has a reason. "The camera moves" does not. If a shot's camera direction can't be tied to something happening in the story at that moment, it's usually safer — and easier for the model to hold together — locked off. Working through a beat's camera options deliberately, rather than defaulting to movement, is exactly what RevaultAI's <a href="/shot-director">Shot Director</a> is built for: describe the beat and get several distinct directorial approaches to it, including when the right answer is no movement at all.</p>

<h2>Think About Continuity Between Shots</h2>

<p>Once a scene exists as multiple shots instead of one, continuity becomes something you have to actively manage rather than something a single generation handled for you by default. The things worth tracking, shot to shot:</p>

<ul>
<li><strong>Character appearance</strong> — the same face, build and identity from one shot to the next.</li>
<li><strong>Wardrobe</strong> — what they're wearing doesn't drift or reset between shots of the same continuous scene.</li>
<li><strong>Props</strong> — an object held, set down or picked up needs to stay where the story left it.</li>
<li><strong>Location</strong> — the room, lighting fixtures and layout stay consistent across angles.</li>
<li><strong>Lighting</strong> — the direction, quality and color of light shouldn't reset between shots unless the scene has actually moved.</li>
<li><strong>Screen direction</strong> — characters and movement stay on the same side of the frame consistent with where they were looking or heading in the previous shot, so cuts don't flip geography the audience already learned.</li>
</ul>

<p>This is the same discipline covered in more depth in <a href="/blog/ai-video-character-consistency">how to keep characters consistent in AI video</a> — reusing stable descriptions, wardrobe notes and reference frames rather than reinventing the character in every shot's prompt. Once a shot list exists, it's worth reviewing it specifically for continuity before generating anything: RevaultAI's <a href="/continuity-check">Continuity Checker</a> reads a set of shot prompts the way a script supervisor would, flagging characters described two different ways, wardrobe that quietly changes, or lighting that isn't motivated by anything in the scene.</p>

<h2>Match Shot Duration to the Model</h2>

<p>Different AI video models support different maximum durations and handle different amounts of motion and complexity within them. A shot written for a model that comfortably holds ten or fifteen seconds of simple action won't necessarily translate to a model capped closer to five or eight seconds — and cramming that same shot's action into a shorter duration usually means the model compresses or drops part of it rather than slowing down gracefully.</p>

<p>Write the shot's duration with its target model's real limits in mind, not as an afterthought once the prompt is done. A shot that needs to run long is usually a shot that should stay visually simple; a shot with more happening in it needs a duration that actually fits the action, which sometimes means splitting it rather than stretching one model past what it does well. RevaultAI's <a href="/which-model">Which Model</a> tool takes a shot description and scores it against the available models — including how long the shot should realistically run and which model is most likely to deliver that duration cleanly. The duration-versus-complexity trade-off itself is covered in more detail in <a href="/blog/why-ai-video-generations-fail">why AI video generations fail</a>, particularly the sections on shots that ask for too much in too little time.</p>

<h2>Example: Turning One Scene Into a Shot List</h2>

<p>Here's a short scene, written the way it might appear in a script:</p>

<div class="example">Maya lets herself into the apartment, keys still in hand, and stops when she sees the desk drawer pulled open. Papers she hid before she left are scattered across the floor. She kneels and finds the safe-deposit box sitting open and empty. Behind her, the front door she was sure she'd locked creaks further open. She turns — her brother Daniel is standing in the doorway, soaked from the rain, saying nothing.</div>

<p>That's one scene, four beats — entrance, discovery, reaction, and the start of a confrontation. Broken into shots that give an editor something to actually cut:</p>

<div class="example"><strong>Shot 1</strong><br>Size: Wide (master)<br>Action: Maya opens the front door and steps into the dim apartment, keys still in hand.<br>Camera: Locked off, doorway to living room in frame.<br>Purpose: Establishes the location before anything in it is disturbed.</div>

<div class="example"><strong>Shot 2</strong><br>Size: Medium<br>Action: Maya stops mid-step, her focus shifting toward something off in the room.<br>Camera: Static, holds on her.<br>Purpose: Registers that something's wrong before the audience sees what it is.</div>

<div class="example"><strong>Shot 3</strong><br>Size: Insert / close-up<br>Action: The desk drawer, pulled open, papers spilling onto the floor.<br>Camera: Static, slight downward angle.<br>Purpose: Delivers the specific discovery without needing Maya in frame.</div>

<div class="example"><strong>Shot 4</strong><br>Size: Medium close-up<br>Action: Maya kneels beside the scattered papers, hands moving through them.<br>Camera: Slow push-in as she kneels.<br>Purpose: Ties the push-in to her rising urgency rather than moving for its own sake.</div>

<div class="example"><strong>Shot 5</strong><br>Size: Insert / close-up<br>Action: The safe-deposit box, open and empty, in her hands.<br>Camera: Static, shallow depth of field.<br>Purpose: The confirmation beat — the audience learns what's missing the same moment she does.</div>

<div class="example"><strong>Shot 6</strong><br>Size: Close-up<br>Action: Maya's face as the empty box registers.<br>Camera: Static, locked on her expression.<br>Purpose: The reaction shot — this is where the emotional weight of the discovery actually lands.</div>

<div class="example"><strong>Shot 7</strong><br>Size: Medium<br>Action: Maya goes still, the front door visible past her shoulder creaking further open behind her.<br>Camera: Static, held on Maya with the door in soft focus behind her.<br>Purpose: Builds tension through her reaction before revealing its cause.</div>

<div class="example"><strong>Shot 8</strong><br>Size: Wide (reveal)<br>Action: Maya turns; Daniel stands in the doorway, soaked, silent.<br>Camera: Camera pans with her turn to reveal him.<br>Purpose: The confrontation beat — the movement itself controls when the audience learns he's there.</div>

<p>Eight shots, four beats, and not one of them is trying to do more than one job. Compare that to a single prompt asking a model to generate the entrance, the discovery, the kneeling search, the reaction and the reveal all in one continuous take — the same scene, but with the director's decisions left for the model to guess at.</p>

<h2>Use AI to Build the Shot List</h2>

<p>Working through beats, coverage, purpose and continuity by hand is the right way to learn how to do it — but once the habit is there, RevaultAI's <a href="/scene-breakdown">Scene Breakdown</a> tool can do the mechanical part of it for you. Paste in a scene or even just a logline, and it returns a numbered shot list: shot size, camera movement, a lighting note, a suggested duration sized to your target model, and a full director-grade generation prompt for every shot.</p>

<p>The part worth knowing before you rely on it: character and location descriptions are written once and then repeated verbatim across every shot in which they appear, rather than rephrased shot to shot — that repetition is the tool's main continuity mechanism, not a guarantee that the model rendering each shot will hold identity perfectly. From there, any shot can be copied out or handed directly to <a href="/generate">Generate</a> with the model and aspect ratio already set. It's a strong first pass at the shot list, not a replacement for reading the scene the way this guide describes — it still helps to check the output against what the beat actually needs.</p>

<div class="cta-inline">
<strong>Break Your Scene Into Shots</strong>
<p>Turn a scene or logline into a structured, director-ready shot list before you start generating. Free. No account required. No credits required.</p>
<a class="cta-btn" href="/scene-breakdown">Break Down a Scene</a>
</div>

<h2>Frequently Asked Questions</h2>

<h3>How many shots should a scene have?</h3>
<p>There's no fixed number — it depends on how many dramatic beats the scene contains and how much coverage those beats need to cut together. A short two-person confrontation often lands somewhere between five and twelve shots once you include an establishing shot, singles, reactions and any inserts. A simple one-beat scene might need three.</p>

<h3>Should every line of dialogue get its own shot?</h3>
<p>No. A shot list isn't a transcript. If two characters trade several lines without anything changing emotionally or physically, a single held shot can cover all of them. Give a line its own shot when something turns on it — a reveal, a reaction, a decision — not simply because a new line started.</p>

<h3>How long should AI video shots be?</h3>
<p>It depends on the model and on how much is happening in the shot. A simple, mostly static shot can often hold for longer than a shot with a lot of action or camera movement, and different models support different maximum durations. Check your target model's limits before writing the shot, and keep the action simple enough to fit comfortably inside whatever duration you choose.</p>

<h3>What is the difference between a shot list and a storyboard?</h3>
<p>A shot list is the written breakdown — shot number, size, action, camera movement and purpose for every shot in a scene. A storyboard is a visual version of that same plan, usually simple drawings or reference frames showing composition. Many productions use both: the shot list to plan and generate, the storyboard to check composition and continuity before committing.</p>

<h3>Can AI create a shot list from a script?</h3>
<p>Yes, within limits. A tool like RevaultAI's Scene Breakdown can turn a scene or logline into a numbered shot list with shot size, camera movement, a lighting note and a generation prompt for each shot. It's a strong starting point, not a finished decision — you'll still want to read it back against the scene and adjust anything that doesn't serve the story.</p>
`,
  },
  {
    slug: "why-ai-video-generations-fail",
    title: "Why AI Video Generations Fail (and How to Fix Them)",
    seoTitle: "Why AI Video Generation Fails (and How to Fix It)",
    description:
      "Why AI video generation fails isn't usually the model. Learn the real causes — overloaded prompts, conflicting camera direction, too many actions, and how to fix each one.",
    date: "2026-09-15",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "11 min",
    faq: [
      ["Why does AI video ignore parts of my prompt?", "Most models weight a prompt rather than executing it as a strict checklist, and when a shot asks for several things at once, some instructions get less weight than others. The subject's action usually wins over camera behavior, and early details usually win over details buried at the end. If something keeps getting dropped, it's often competing with too many other instructions in the same shot rather than being unclear on its own."],
      ["Why do AI video characters change during a shot?", "Identity has to be reconstructed by the model for every frame rather than tracked the way a camera tracks a real actor. The more the shot asks the character to do — more duration, more movement, more interaction with other characters or objects — the more chances there are for the reconstruction to drift from where it started. Shorter shots, simpler action and a strong reference frame all reduce how much drift has room to happen."],
      ["Why are hands difficult in AI video?", "Hands have many small joints in constant relative motion, and that combination of fine detail and dense motion is exactly what current models handle least reliably. It gets worse the moment a hand interacts with an object, because the model has to resolve two shapes making convincing contact rather than one shape moving on its own. Framing hands smaller, keeping them still, or cutting away from the interaction all lower the risk."],
      ["Should I regenerate or rewrite the prompt?", "Regenerate first if the shot is close — one clean take out of five is a sign the shot is achievable and you just need a better roll. Rewrite if every take fails in the same place, because that's a sign the prompt itself is asking for something the model consistently can't deliver, and no amount of regenerating will fix it."],
      ["When should I split one shot into two?", "Split when a single shot description contains more than one distinct action, more than one camera instruction, or an interaction (a hand on an object, two characters meeting) alongside movement. If you can't describe the shot in one sentence without the word \"and\" doing a lot of work, it's usually two shots."],
    ],
    content: `
<p>You had a clear picture in your head. What came back doesn't match it — an arm bends wrong, the camera drifts somewhere you didn't ask it to, a second character's face never quite resolves. The easy conclusion is "the model is bad." Sometimes that's true. Far more often, the generation was set up to fail before it ever rendered.</p>

<p>AI video models don't execute a prompt like a checklist. They resolve a scene under a limited motion and attention budget, and when a shot asks for more than that budget allows, something gets dropped, blended or distorted — usually not the thing you'd choose. Most "bad generations" trace back to a specific, fixable cause: a prompt doing too much, camera instructions that contradict each other, an action too complex for the shot length, or a reference frame quietly fighting the motion you asked for.</p>

<p>This is a troubleshooting guide, not a list of prompting tricks. Each section below is a distinct failure mode, why it happens, and what to change about the shot — not just the wording — to fix it.</p>

<h2>The Prompt Is Trying to Do Too Much</h2>

<p>The single most common cause of a disappointing generation is a prompt that asks for several outcomes at once and expects all of them to land with equal clarity. Every additional instruction — another action, another camera move, another piece of scene description — competes for the same limited attention. The model doesn't fail loudly when this happens; it quietly deprioritizes something.</p>

<div class="example"><strong>Before:</strong> "A woman walks into the kitchen, opens the fridge, pulls out a bottle of wine, pours a glass, then turns and smiles at someone off-screen while the camera slowly circles her."</div>

<p>That's five distinct actions plus a camera move, asked to happen in one continuous shot. The result is usually a blurred or skipped step — the pour never quite happens, or the smile arrives before she's turned. Splitting the intent fixes it:</p>

<div class="example"><strong>After (Shot 1):</strong> "A woman opens a refrigerator and pulls out a bottle of wine. Static camera, waist-up."<br><br><strong>After (Shot 2):</strong> "The same woman pours wine into a glass on the counter, then looks up and smiles off-screen. Slow camera push-in."</div>

<p>Two clean, achievable shots cut together will almost always beat one overloaded shot — and they're cheaper to iterate on, because a failed five-second shot doesn't need a full re-roll of everything else that worked.</p>

<h2>Your Camera Instructions Conflict</h2>

<p>Camera direction fails less often because it's vague and more often because it's contradictory. A prompt can describe two camera behaviors that cannot both be true, and the model has to pick one — or worse, try to satisfy both and produce something unstable.</p>

<div class="example">"Locked camera" + "camera follows the subject"</div>

<p>A locked camera doesn't move. A camera that follows the subject does. Asked for both, the model might start locked and then drift, might follow erratically, or might average the two into a shot that looks subtly wrong without an obvious cause. This kind of contradiction is often accidental — a prompt built up in pieces, with one clause written early and another added later without checking whether they still agree.</p>

<p>Other common conflicts: "wide shot" paired with framing language that describes a close-up; "the camera stays behind her" paired with an action that requires seeing her face; a static tripod shot paired with "handheld energy." Before generating, read the camera instructions in isolation from the rest of the prompt and ask whether they describe one physical camera doing one thing. If it takes two different camera rigs to satisfy the prompt, the prompt needs to be resolved into one before it's sent.</p>

<h2>Too Many Actions Happen at Once</h2>

<p>This is related to an overloaded prompt, but it's specifically about temporal complexity — how much has to happen, in what order, within the shot's duration. A model generating video has to resolve motion across time, not just render a single convincing frame, and that gets exponentially harder as the number of sequential events increases.</p>

<p>A shot with one clear action — a character turns their head, a door opens, a car passes — gives the model a simple motion arc to resolve from start to finish. A shot with three or four sequential actions asks it to resolve three or four motion arcs, in the right order, within the same short window. The most common failure mode is compression: actions that should happen one after another get blended together, or the last action in the sequence gets rushed or dropped entirely because the shot ran out of duration before it ran out of instructions.</p>

<p>The fix isn't to write faster action — it's to reduce the number of discrete events. One clear action per shot is the safest default. If a sequence genuinely needs multiple beats, it usually needs multiple shots, not a longer single one.</p>

<h2>Hands and Small Objects Are High-Risk</h2>

<p>Hands fail more than almost any other part of the human body in AI video, and the reason is structural rather than a model oversight. A hand has many small joints in close proximity, in near-constant relative motion, and the model has to keep all of them coherent frame to frame while the rest of the body is also moving. That's a lot of fine detail packed into a small part of the frame — exactly the combination current models handle least reliably.</p>

<p>It gets substantially harder the moment a hand interacts with an object. Picking up a cup, buttoning a shirt, holding a phone, shuffling papers — each of these requires the model to resolve two separate forms (hand and object) making physically convincing contact, with correct occlusion, grip and object behavior, all while both may be moving. This is a much harder problem than a hand simply existing at rest.</p>

<p>Practical mitigations: frame hands smaller in the shot rather than in tight close-up, keep hand-object interaction to a minimum of one simple action, avoid asking for fast or fine manipulation (typing, dealing cards, tying a knot), and consider cutting away from the interaction itself — show the reach, cut, show the result. A convincing edit around a hard interaction often beats a full attempt to generate it in one continuous take.</p>

<h2>Multiple Characters Increase Complexity</h2>

<p>Every additional character in a shot multiplies the number of things that can go wrong, not just adds to it. With one character, the model manages one identity, one set of proportions, one line of action. With two or more, it also has to manage relative scale, believable blocking, eyelines that actually meet, and — often the most visible failure — keeping each character's identity distinct and consistent rather than letting features blend between them.</p>

<p>Common multi-character failure patterns: faces that drift toward resembling each other over the course of a shot, characters that pass through one another during movement, eyelines that don't land on anything, and one character's wardrobe or features bleeding into the other's. These get worse with camera movement, worse with dialogue-driven action, and worse the longer the shot runs.</p>

<p>If a scene needs multiple characters interacting, it's often more reliable as several single-character shots cut together — a shot on each character's reaction, an over-the-shoulder, an establishing wide — than one shot asking the model to manage everyone's identity and blocking simultaneously. Reserve true multi-character single shots for moments where the interaction itself is the point, and keep the action in them simple.</p>

<h2>The Shot Is Too Long</h2>

<p>Duration isn't free. Every additional second a model has to sustain the same character, environment and camera behavior is another chance for something to drift — a face to soften, a wardrobe detail to shift, a background element to warp. Continuity degrades gradually rather than failing all at once, which is why long single takes often start clean and end unrecognizable.</p>

<p>This is a direct trade-off against the complexity covered above: a long shot with one simple, continuous action (a slow push-in on a still subject) can hold up fine, while a short shot with several actions can already be too much. Duration and action count need to be budgeted together, not considered separately. If a shot needs to run long, strip the action down to almost nothing else — long and simple, not long and busy.</p>

<p>When a shot needs both length and complexity, that's usually a sign it should be several shots. A held long take is a specific, expensive choice in traditional filmmaking too — it should be a deliberate decision, not a default.</p>

<h2>The Model Is Wrong for the Shot</h2>

<p>Not every failure is a prompting problem. Video models have real differences in what they're strong at — some hold motion and physical action better, some are stronger on camera control, some prioritize single-frame polish over consistency across a longer take. A shot that's well-built on paper can still fail simply because it was sent to a model that isn't suited to that kind of shot.</p>

<p>Before spending a generation on a shot with real complexity — fast motion, an unusual camera move, a long duration, an object interaction — it's worth checking how hard that specific shot actually is to generate, and on which model it's most likely to hold up, before any credits are spent. RevaultAI's <a href="/which-model">Which Model</a> tool takes a shot description and scores its difficulty against the available models, naming what's likely to break and recommending the model most likely to deliver it in fewer takes.</p>

<h2>Your Reference Frame Is Working Against You</h2>

<p>When a shot starts from a reference image, the frame you choose isn't just a starting point — it's a set of constraints the motion has to respect. If the composition and the requested movement disagree, the model has to resolve that disagreement, and the result is often an awkward compromise rather than either version.</p>

<p>A frame with a character facing directly into camera doesn't leave obvious room for "the camera circles around her" — there's no established sense of the space behind her for the circle to move through. A tightly cropped frame doesn't leave room for a character to stand up or step back without immediately leaving frame in a way that reads as a cut, not a move. A frame with hard directional light doesn't hold up well against "the camera moves to reveal her from the other side," because the lighting logic breaks the moment the angle changes.</p>

<p>Before using a reference frame, look at it the way a cinematographer would: where's the headroom, where's the negative space, which way does the light suggest the world continues, and does the requested camera or subject movement actually have somewhere to go. If the frame and the motion argue with each other, either change the requested motion or pick a different frame — don't ask the model to referee the disagreement.</p>

<h2>Split Difficult Shots Into Simpler Shots</h2>

<p>Most of the fixes above point at the same underlying move: when a shot is failing, the answer is often not a better prompt for the same shot — it's fewer things asked of any single shot.</p>

<div class="example"><strong>One difficult shot:</strong> "A man sits at a desk, picks up a pen, signs a document, then stands and walks to the window while the camera pulls back and rises to a high angle."</div>

<p>That's a hand-object interaction, a stand from a seated position, a walk, and a compound camera move — three or four of this guide's highest-risk categories stacked into one shot. Split by action and by camera setup instead:</p>

<div class="example"><strong>Shot 1:</strong> "Close on a man's hand signing a document on a desk. Static camera." (isolates the hand interaction, framed to reduce risk)<br><br><strong>Shot 2:</strong> "A man stands from a desk and walks toward a window. Camera holds a medium wide shot, no movement."<br><br><strong>Shot 3:</strong> "Low-angle shot of the man at the window, camera slowly rises." (the compound camera move, now on its own with no competing action)</div>

<p>Three simple, achievable shots cut together tell the same story as the one difficult shot — and each one is far more likely to come back usable on the first or second try.</p>

<h2>Treat Generations Like Takes</h2>

<p>On a traditional set, nobody expects take one to be the take that makes the cut. Actors miss a beat, a camera move overshoots, the light changes — you shoot several takes and select the one that works. AI generation is the same process compressed into seconds instead of hours, and it's worth treating it with the same expectations: a failed generation isn't a verdict on the shot, it's take three of eight.</p>

<p>The part that traditional filmmaking does and most AI workflows skip is keeping the takes organized. RevaultAI's <a href="/takes">Takes</a> groups every generation from the same shot together automatically, so you can compare attempts side by side, mark the one that works, reject the ones that don't, and leave yourself a note on what changed between them — instead of losing track of which prompt tweak actually fixed the problem.</p>

<h2>Use Generation Autopsy</h2>

<p>Sometimes the cause isn't obvious just from reading the prompt back — it's clearer once someone (or something) that knows the common failure patterns looks at what you asked for and what went wrong. That's what RevaultAI's <a href="/autopsy">Generation Autopsy</a> tool is for.</p>

<p>Autopsy currently reads two things: the original prompt you used, and your own description of what went wrong with the result. It does not analyze the video clip itself — it can't watch the footage, and it doesn't claim to. What it diagnoses is the wording, based on the same failure patterns covered in this guide: stacked actions, conflicting camera direction, high-risk hand or object interaction, duration mismatched to complexity, and so on.</p>

<p>From that, it returns the likely causes ranked by confidence, the exact phrases in your prompt involved in each one, a specific fix for each cause, structural advice when the problem is bigger than wording (like a shot that needs to be split), a model suggestion when the issue is model-fit rather than prompt-fit, and a revised prompt built to hold up better on the next attempt.</p>

<div class="cta-inline">
<strong>Find Out Why Your Generation Failed</strong>
<p>Free. No account required.</p>
<a class="cta-btn" href="/autopsy">Run Generation Autopsy</a>
</div>

<p>The more specific your description of the failure, the sharper the diagnosis — "the hand melted into the cup" gives Autopsy far more to work with than "it looked wrong."</p>

<h2>Building the Shot Right the First Time</h2>

<p>Diagnosing a failed generation after the fact is useful, but the cheaper fix is building the shot correctly before you spend the generation. RevaultAI's <a href="/shot-director">Shot Director</a> and <a href="/frame-planner">Frame Planner</a> tools help structure a shot's camera, blocking and starting frame before it's sent to a model, and the <a href="/prompt-builder">Video Prompt Builder</a> scaffolds a complete prompt — subject, action, camera, lighting — so the structural problems this guide covers are less likely to end up in the prompt in the first place. When a shot is ready, <a href="/generate">Generate</a> is where it actually renders.</p>

<p>Most failed generations aren't a verdict on what's possible — they're a shot that asked for too much, in conflicting directions, in too little time. Isolate the cause, simplify the shot, and the same idea usually renders the second or third time.</p>
`,
  },
  {
    slug: "ai-video-character-consistency",
    title: "How to Keep Characters Consistent in AI Video",
    seoTitle: "AI Character Consistency: How to Keep the Same Character Across Video Shots",
    description:
      "Learn how to keep characters consistent across AI-generated video shots using reference images, visual anchors, controlled prompting, shot planning, first frames and practical filmmaking workflows.",
    date: "2026-09-05",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "15 min",
    faq: [
      ["Why do AI video characters change between shots?", "Each generation may need to reconstruct parts of the character from the information you provide. If visual references, descriptions, wardrobe or other identity cues change between shots, the output can drift. Using stable references and repeatable character descriptions can reduce that variation."],
      ["What is the best way to keep the same character in AI video?", "Start with strong reference images, maintain a stable identity description, lock important wardrobe and visual traits, reuse successful frames when possible and track continuity from shot to shot."],
      ["How can I keep character descriptions consistent across multiple AI video prompts?", "Create one stable character description and reuse it rather than rewriting the character for every shot. RevaultAI's Scene Breakdown tool can automate this part of the workflow by locking character and location descriptions and repeating them across each shot in the generated shot list."],
      ["Do reference images help with AI character consistency?", "Yes. Reference-image workflows can give supported video models visual information about the character instead of relying entirely on text. RevaultAI's Video Prompt Builder also accepts a reference still: it reads the subject, wardrobe, setting and lighting from the frame and structures the shot around them."],
      ["Should I use text-to-video or image-to-video for character consistency?", "Both can be useful, but image-to-video or reference-based workflows give you an existing visual identity to build from. Text-to-video can still work well for exploration and establishing initial character designs."],
      ["How many character reference images should I make?", "There is no universal number. A practical starting set is a clear portrait, three-quarter view, profile and full-body image, especially if those angles will appear in your film."],
      ["How do I keep wardrobe consistent in AI video?", "Write down the costume precisely and reuse the same description across relevant shots. Treat wardrobe changes as deliberate continuity events rather than letting each generation reinterpret what the character is wearing."],
      ["What should I do if a character starts changing during a generated clip?", "Use the portion that remains convincing and cut before the drift becomes distracting. Alternate angles, inserts and reaction shots can preserve both continuity and pacing."],
    ],
    content: `
<p>You generate the first shot. The character looks great. The second shot looks great too. There's just one problem: it looks like a different person.</p>

<p>The hairstyle shifted. The jacket changed. The face got narrower. The character aged ten years. By shot four, your protagonist has somehow become their own distant cousin.</p>

<p>Character consistency is one of the most important challenges in AI filmmaking, because a film depends on the audience believing that the person in shot one is the same person in shot two.</p>

<p>The solution is not simply "use the same prompt again." Consistency comes from building a repeatable visual identity and carrying that identity through your entire generation workflow. That means thinking more like a production designer, cinematographer and continuity supervisor — and less like someone generating isolated clips. Here's how.</p>

<h2>What Does Character Consistency Actually Mean?</h2>

<p>Character consistency does not mean every shot should look identical. A real character changes across a film. They turn their head. They change expressions. They walk into different lighting. They get wet in the rain. They remove a jacket. They move from a close-up to a wide shot.</p>

<p>Consistency means that beneath those changes, the character remains recognizably the same person. You're trying to preserve identity while allowing performance. Think of consistency in layers:</p>

<ul>
<li><strong>Identity</strong> — the features that make the character recognizable.</li>
<li><strong>Wardrobe</strong> — what they are wearing.</li>
<li><strong>Hair and makeup</strong> — color, shape, length, styling and distinctive details.</li>
<li><strong>Props</strong> — glasses, jewelry, bags, weapons, tools, accessories.</li>
<li><strong>Body characteristics</strong> — height, build, posture and silhouette.</li>
<li><strong>Visual style</strong> — realistic, animated, painterly, graphic, cinematic and so on.</li>
<li><strong>Continuity state</strong> — what has happened to the character so far.</li>
</ul>

<p>That last point matters: if a shirt became dirty in the previous shot, it shouldn't magically become clean in the next one. That's where AI filmmaking starts becoming actual filmmaking.</p>

<h2>1. Design the Character Before You Generate the Film</h2>

<p>Don't invent your protagonist again in every prompt. Create the character first. Before generating scene one, define the person clearly enough that you can recognize what belongs to them and what doesn't. The same principle that drives good <a href="/blog/how-to-write-ai-video-prompts">AI video prompting</a> applies here — decide what matters before you generate.</p>

<p>For example:</p>

<div class="example">Woman in her early 30s, angular face, deep brown skin, short natural curls, dark brown eyes, small scar through the left eyebrow, athletic build, charcoal field jacket over a faded burgundy shirt, thin silver chain.</div>

<p>Notice that some traits are ordinary and some are distinctive. The distinctive ones matter: short natural curls, a scar through the left eyebrow, the charcoal field jacket, the burgundy shirt, the silver chain. Those become visual anchors.</p>

<p>A generic description like "beautiful woman in a jacket" gives the model enormous freedom. Freedom is useful when exploring. It's less useful when you're trying to cast the same lead actor for twelve shots.</p>

<h2>2. Create a Character Reference Before Production</h2>

<p>One of the strongest ways to preserve a character is to establish visual references before generating your scenes. That might be:</p>

<ul>
<li>A clean portrait</li>
<li>A waist-up image</li>
<li>A full-body image</li>
<li>Front and side views</li>
<li>Several expressions</li>
<li>A simple turnaround sheet</li>
<li>Multiple angles of the same wardrobe</li>
</ul>

<p>The goal is not to make a pretty image. The goal is to create source material your later shots can reference. A good reference image should make the character easy to read. Avoid hiding important identity traits behind:</p>

<ul>
<li>Extreme shadows</li>
<li>Hair covering the face</li>
<li>Heavy motion blur</li>
<li>Tiny framing</li>
<li>Complicated foreground objects</li>
<li>Dramatic distortion</li>
</ul>

<p>You can make the film dramatic later. First, establish the actor.</p>

<h2>3. Separate Fixed Traits From Variable Traits</h2>

<p>Create two mental lists.</p>

<h3>Fixed</h3>

<p>Things that should remain stable: face, hair, eye color, body type, age, core wardrobe, distinctive accessories.</p>

<h3>Variable</h3>

<p>Things allowed to change: expression, pose, camera angle, lighting, environment, action, dirt, weather, temporary props.</p>

<div class="callout"><strong>Fixed:</strong> short natural curls, eyebrow scar, charcoal jacket, burgundy shirt, silver necklace.<br><br><strong>Variable:</strong> running, frightened expression, night lighting, rain, side-profile shot.</div>

<p>Now your prompt isn't redesigning the character. It's putting the same character into a new situation.</p>

<h2>4. Keep Your Character Description Stable</h2>

<p>If one prompt says "short curly black hair, angular face, dark brown skin" and the next says "soft curls, elegant face, warm brown complexion," you may understand those as the same person. The model may not.</p>

<p>When identity matters, don't rewrite for style every time. Use a stable core description — think of it as your character's production ID.</p>

<div class="example">Maya, early 30s, angular face, deep brown skin, short natural black curls, dark brown eyes, small scar through the left eyebrow, athletic build.</div>

<p>Reuse that core wording across relevant shots. The scene changes; the identity block doesn't. The <a href="/prompts">prompt examples</a> in the library show how a block like this sits inside a full shot prompt.</p>

<h2>5. Don't Overload the Character With Tiny Details</h2>

<p>Details matter, but useful details matter more than sheer quantity. A 200-word facial description isn't necessarily more consistent than five strong visual anchors.</p>

<p>Prioritize characteristics that survive different shot sizes. Ask: "What would make this character recognizable from across the room?" Those traits usually make the best anchors.</p>

<h2>6. Use Wardrobe as a Continuity Tool</h2>

<p>Wardrobe is underrated in AI character consistency. Even when facial identity drifts slightly, strong wardrobe continuity can help the viewer perceive the character as the same person.</p>

<p>Instead of "black clothes," use "charcoal canvas field jacket with four front pockets over a faded burgundy crew-neck shirt." For important characters, maintain a costume note:</p>

<div class="example">Maya — Scenes 1–4<br><br>Charcoal field jacket<br>Burgundy shirt<br>Black utility pants<br>Silver necklace<br>Brown boots</div>

<p>If the jacket comes off in scene five, record it. Traditional productions literally employ people to track continuity. AI filmmakers need the same mindset.</p>

<h2>7. Start New Shots From Strong Existing Frames</h2>

<p>When your workflow supports <a href="/generate">image-to-video</a>, a good frame from an existing shot can become extremely valuable. Instead of asking the model to reconstruct the character entirely from text, give it a visual starting point.</p>

<p>Say shot one ends with the character standing beside the elevator. Take a clean frame from that moment and use it as the starting image for shot two, where the character enters the elevator. Now shot two inherits visual information directly from shot one.</p>

<p>This can help carry costume, hair, lighting, environment, prop position and spatial composition. Think of strong frames as continuity assets — don't throw them away after generation.</p>

<p>RevaultAI's <a href="/prompt-builder">Video Prompt Builder</a> can also work directly from a reference still. Attach a frame and the Builder analyzes the subject, wardrobe, setting and lighting already visible in the image. You then add a note describing what should happen next — the character turning toward camera, walking through the scene, reacting to something off-screen — and the Builder structures the motion and camera direction around that starting image. The note can also be left blank. Reference images are downscaled in the browser for analysis and aren't stored.</p>

<p>This is useful when you already have a strong frame and don't want to reconstruct everything from text. For example:</p>

<div class="example">Reference frame: Maya standing beside an elevator in the established charcoal jacket and burgundy shirt.<br><br>Creator note: "She hears the elevator arrive, turns toward the doors and takes one cautious step backward. Slow camera push-in."</div>

<p>The image establishes most of the visual starting point — who she is, what she's wearing, where she is, how it's lit — while the note concentrates on what happens next. The Builder produces the structured prompt; generation itself still happens through your normal generation workflow.</p>

<h2>8. Build a Continuity Chain</h2>

<p>For longer films, don't think "generate 12 independent clips." Think "shot 1 creates material for shot 2, shot 2 creates material for shot 3."</p>

<ul>
<li><strong>Shot 1</strong> — medium shot of Maya entering the warehouse.</li>
<li><strong>Shot 2</strong> — use a frame from shot 1 as visual reference; side tracking shot as she crosses the warehouse.</li>
<li><strong>Shot 3</strong> — use a frame from shot 2; close-up as she sees something off-screen.</li>
<li><strong>Shot 4</strong> — use the established character reference again if the close-up has drifted.</li>
</ul>

<p>You're creating a chain instead of repeatedly returning to zero.</p>

<h2>9. Be Careful When Changing Camera Angle</h2>

<p>Characters often drift when the camera sees them from a dramatically different perspective. If a particular <a href="/blog/ai-video-camera-shots-movements">camera angle</a> matters, build references for it.</p>

<p>Your character sheet might include a front view, three-quarter view, profile, full body and rear silhouette. You're reducing how much visual information the system has to improvise.</p>

<p>This is especially useful for hair, jackets, tattoos, backpacks, hats, prosthetics and asymmetrical details. If your character has a scar over the left eyebrow, don't accidentally let it migrate to the right one every time the camera moves.</p>

<h2>10. Keep Style Consistent Too</h2>

<p>Sometimes the person stays recognizable but the world changes around them. Shot one looks like naturalistic 35mm photography. Shot two looks digitally sharp. Shot three suddenly becomes glossy commercial lighting. That's still a continuity problem.</p>

<p>Reuse important visual language: lens feel, lighting direction, contrast, color palette, texture, film grain, depth of field, aspect ratio and production design. Character consistency and style consistency reinforce each other.</p>

<h2>11. Control Lighting Changes Carefully</h2>

<p>The same face can look dramatically different under different light. That's true in real cinematography, and it's even more important with AI.</p>

<p>If your character starts under soft window light and the next shot puts them under harsh green overhead lighting, some perceived identity change is natural. Ask: "Did the facial structure change, or did the lighting change?" Those aren't the same problem.</p>

<p>When testing consistency, compare shots under reasonably similar lighting first. Then introduce intentional lighting variation once you're confident the identity is stable.</p>

<h2>12. Use Close-Ups Strategically</h2>

<p>Close-ups expose identity errors. That makes them difficult — but also useful. If a character will appear throughout a film, generate a few strong close-ups early. Those frames can become valuable identity references later.</p>

<p>A wide shot might preserve wardrobe while losing facial detail. A close-up does the opposite. Think face reference plus body reference plus wardrobe reference, not just one hero image.</p>

<h2>13. Maintain a Character Bible</h2>

<p>If you're making more than a few shots, create a simple character bible. For each major character, record identity, hair, eyes, distinguishing traits, wardrobe, behavior, visual references and continuity notes:</p>

<div class="example">Name: Maya Torres<br><br>Age / physical identity: early 30s, angular face, deep brown skin, athletic build.<br>Hair: short natural black curls.<br>Eyes: dark brown.<br>Distinguishing traits: small scar through left eyebrow.<br>Wardrobe: charcoal field jacket, burgundy shirt, black utility pants, thin silver chain.<br>Behavior: controlled, observant, rarely makes large gestures.<br>Visual references: front portrait, three-quarter portrait, full body, profile.<br>Continuity notes: Scene 3 onward — jacket wet. Scene 5 — cut on right cheek. Scene 7 onward — no jacket.</div>

<p>You're no longer relying on memory. You're managing production continuity.</p>

<h2>14. Treat Environments the Same Way</h2>

<p>Character consistency gets easier when the environment is also controlled. Maintain reusable environment descriptions too.</p>

<div class="example">Narrow underground parking garage, pale concrete columns, low fluorescent ceiling lights, yellow bay numbers, damp floor reflecting overhead fixtures.</div>

<p>Then reuse it when the character returns there. Consistency is often less about forcing one thing to remain stable and more about reducing unnecessary variation everywhere else.</p>

<h2>15. Generate Coverage, Not Miracles</h2>

<p>Don't expect one perfect generation to solve an entire sequence. Professional filmmaking is built from coverage. Generate options. For an important moment, you may want a wide shot, a medium shot, a close-up, a reaction shot, an insert and an alternate take.</p>

<p>Then edit the strongest consistent material together. If one generation looks perfect for six seconds and falls apart at the end, use the six seconds. You're making a film, not submitting the raw generation for inspection. Editing is part of the consistency workflow.</p>

<h2>16. Cut Before the Character Breaks</h2>

<p>AI-generated shots sometimes begin strong and deteriorate later. The face changes. Hands become strange. Clothing morphs. Background objects drift.</p>

<p>Do not feel obligated to use the entire clip. If the usable portion is 3.7 seconds, use 3.7 seconds. Cut to another angle. Cut to a reaction. Cut to an object. Cut to a wide shot. Filmmakers have been hiding imperfections with editing for more than a century. AI doesn't change that.</p>

<h2>17. Use Inserts to Protect Continuity</h2>

<p>Suppose your protagonist walks toward a safe, enters a combination and opens it. You don't necessarily need their face visible the entire time. Your sequence could be:</p>

<ul>
<li><strong>Shot 1</strong> — medium shot of Maya approaching the safe.</li>
<li><strong>Shot 2</strong> — insert of her hand turning the dial.</li>
<li><strong>Shot 3</strong> — close-up of the lock clicking.</li>
<li><strong>Shot 4</strong> — reaction shot of Maya as the door opens.</li>
</ul>

<p>That gives you more editorial control and reduces how long the model has to preserve full-body identity continuously. The insert also makes the sequence feel more cinematic. Consistency and storytelling can solve each other's problems.</p>

<h2>18. Build Sequences Around What AI Does Well</h2>

<p>Sometimes consistency problems begin at the script stage. If your scene requires twelve characters, constant costume changes, fast physical interactions, complex blocking, continuous dialogue, major lighting changes, multiple locations and no cuts, you've designed a difficult generation problem.</p>

<p>Instead, design the sequence as shots — the same discipline behind any <a href="/blog/how-to-make-ai-short-film">AI filmmaking workflow</a>. That doesn't mean making your story less ambitious. It means directing it. Break one complicated event into manageable visual beats.</p>

<h2>19. Don't Confuse Character Consistency With Character Stiffness</h2>

<p>There is a bad version of consistency: the character looks identical because they never move naturally. Same expression. Same angle. Same lighting. Same pose. That's not filmmaking.</p>

<p>Your goal is stable identity plus changing performance. The character should be able to smile, cry, run, turn away, enter another room, stand in sunlight and appear in shadow while remaining recognizable. Consistency is the foundation. Performance is what you build on top of it.</p>

<h2>Use Scene Breakdown to Lock Continuity Across Shots</h2>

<p>If you're turning a scene into multiple AI-generated shots, one of the easiest ways to create character drift is to rewrite the character and location slightly differently every time.</p>

<p>RevaultAI's free <a href="/scene-breakdown">Scene Breakdown</a> tool is designed around that problem. Paste in a scene or logline and it turns the sequence into a numbered shot list — shot size, camera movement, lighting, a suggested duration sized for your target model, and a full generation prompt for every shot.</p>

<p>The important part for continuity is what it doesn't change. Character and location descriptions are locked and repeated verbatim across the entire shot list. Instead of:</p>

<div class="example">Shot 1: "woman with short curly hair…"<br><br>Shot 2: "woman with soft natural curls…"<br><br>Shot 3: "woman with short dark hair…"</div>

<p>the same identity description carries from shot to shot. That doesn't guarantee perfect character consistency — the video model still has to generate the character — but it removes one unnecessary source of drift: changing the description yourself.</p>

<p>Each shot can then be copied or sent directly into <a href="/generate">RevaultAI Generate</a> with the selected model and aspect ratio already set. Signed-in creators can have their breakdowns saved and reopen the shot list later.</p>

<div class="cta-inline">
<strong>Break Your Scene Into Consistent Shots</strong>
<p>Turn a scene or logline into a structured shot list while keeping character and location descriptions locked across every shot. Free. No account required.</p>
<a class="cta-btn" href="/scene-breakdown">Break Down a Scene</a>
</div>

<h2>A Practical Character Consistency Workflow</h2>

<h3>Step 1: Define the character</h3>
<p>Write a short identity description with four to seven durable visual anchors — the traits that would make the character recognizable from across the room.</p>

<h3>Step 2: Create strong character references</h3>
<p>Generate a clean portrait, three-quarter view, profile and full-body image, plus any angle you know the film will need.</p>

<h3>Step 3: Lock wardrobe and distinguishing traits</h3>
<p>Write down exactly what they are wearing and the details that must not drift — a scar, a chain, a particular jacket — in wording you can reuse.</p>

<h3>Step 4: Establish visual style</h3>
<p>Fix the core cinematography, palette, contrast and texture so the world stays as stable as the character.</p>

<h3>Step 5: Write the scene</h3>
<p>Describe the beat you're shooting in plain prose before you think about individual shots.</p>

<h3>Step 6: Break the scene into shots</h3>
<p>Turn that prose into a shot list — sizes, angles, coverage. Scene Breakdown can do this automatically and, importantly, keeps the character and location wording identical across every shot it generates.</p>

<h3>Step 7: Keep character and location descriptions stable</h3>
<p>However you build the list, reuse the same identity and environment blocks in every shot prompt. The scene changes; the description doesn't.</p>

<h3>Step 8: Use reference frames when helpful</h3>
<p>When you already have a strong frame, start from it rather than from text. The reference-frame Video Prompt Builder can read a still and structure the motion and camera around what's already in the image.</p>

<h3>Step 9: Generate individual shots</h3>
<p>Generate one shot at a time so each gets the model's full attention. Treat a successful frame as a production asset.</p>

<h3>Step 10: Save strong frames as continuity assets</h3>
<p>Keep the best frames from each shot. They become reference material and starting images for everything that follows.</p>

<h3>Step 11: Generate coverage</h3>
<p>Create alternate angles and takes rather than expecting one generation to carry the whole scene.</p>

<h3>Step 12: Track continuity changes</h3>
<p>Record clothing damage, props, injuries, weather and location state as they change, the way a script supervisor would.</p>

<h3>Step 13: Edit aggressively</h3>
<p>Cut before visual identity deteriorates. The usable portion of a clip is the clip.</p>

<p>That workflow won't eliminate every inconsistency. But it changes the problem from "I hope the model remembers my character" to "I am actively controlling continuity." That's a much better filmmaking position.</p>

<h2>The Biggest Mistake: Starting Every Shot From Scratch</h2>

<div class="callout">If you remember only one thing from this guide, make it this: stop recreating your protagonist from zero every time you generate a shot.</div>

<p>Reuse character descriptions, reference images, wardrobe definitions, successful frames, visual style, location descriptions and continuity notes. The more of your film's visual language you carry forward, the less the model has to reinvent.</p>

<p>There are now two complementary ways to carry that information forward:</p>

<ul>
<li><strong>Textual continuity.</strong> Keep the character and location wording identical from shot to shot. <a href="/scene-breakdown">Scene Breakdown</a> does this across a multi-shot sequence by locking those descriptions and repeating them verbatim.</li>
<li><strong>Visual continuity.</strong> Start a shot from an established frame instead of redescribing everything. A reference still gives the <a href="/prompt-builder">Video Prompt Builder</a> visual information — subject, wardrobe, setting, light — to build the next shot around.</li>
</ul>

<p>Neither is a guarantee. The model still generates the character every time. Used together, they just narrow how much it has to invent.</p>

<h2>Final Thought: Consistency Is a Production Discipline</h2>

<p>Character consistency isn't one magic setting. It's a workflow. Traditional filmmakers maintain continuity through casting, wardrobe, hair, makeup, lighting, production design, camera logs, script supervision and editing. AI filmmakers need versions of the same disciplines. Your tools are different; the principle isn't.</p>

<p>Create the character. Define what makes them recognizable. Build references. Track what changes. Carry successful visual information from shot to shot. Then use editing to turn those pieces into a continuous performance.</p>

<p>The goal isn't to generate twelve perfect clips. The goal is to make the audience believe they're watching one character live through twelve shots. That's filmmaking.</p>

<div class="cta-inline">
<strong>Build a More Consistent Shot</strong>
<p>Already know who your character is? Use the RevaultAI Video Prompt Builder to turn your scene idea into a structured prompt with subject, action, environment, camera, lighting, style and motion. Free. No account required.</p>
<a class="cta-btn" href="/prompt-builder">Build a Video Prompt</a>
</div>

<h2>Frequently Asked Questions</h2>

<h3>Why do AI video characters change between shots?</h3>
<p>Each generation may need to reconstruct parts of the character from the information you provide. If visual references, descriptions, wardrobe or other identity cues change between shots, the output can drift. Using stable references and repeatable character descriptions can reduce that variation.</p>

<h3>What is the best way to keep the same character in AI video?</h3>
<p>Start with strong reference images, maintain a stable identity description, lock important wardrobe and visual traits, reuse successful frames when possible and track continuity from shot to shot.</p>

<h3>How can I keep character descriptions consistent across multiple AI video prompts?</h3>
<p>Create one stable character description and reuse it rather than rewriting the character for every shot. RevaultAI's Scene Breakdown tool can automate this part of the workflow by locking character and location descriptions and repeating them across each shot in the generated shot list.</p>

<h3>Do reference images help with AI character consistency?</h3>
<p>Yes. Reference-image workflows can give supported video models visual information about the character instead of relying entirely on text. RevaultAI's Video Prompt Builder also accepts a reference still: it reads the subject, wardrobe, setting and lighting from the frame and structures the shot around them.</p>

<h3>Should I use text-to-video or image-to-video for character consistency?</h3>
<p>Both can be useful, but image-to-video or reference-based workflows give you an existing visual identity to build from. Text-to-video can still work well for exploration and establishing initial character designs.</p>

<h3>How many character reference images should I make?</h3>
<p>There is no universal number. A practical starting set is a clear portrait, three-quarter view, profile and full-body image, especially if those angles will appear in your film.</p>

<h3>How do I keep wardrobe consistent in AI video?</h3>
<p>Write down the costume precisely and reuse the same description across relevant shots. Treat wardrobe changes as deliberate continuity events rather than letting each generation reinterpret what the character is wearing.</p>

<h3>What should I do if a character starts changing during a generated clip?</h3>
<p>Use the portion that remains convincing and cut before the drift becomes distracting. Alternate angles, inserts and reaction shots can preserve both continuity and pacing.</p>

<p class="editorial-note">AI video tools change quickly, and reference-image and character features vary between models and versions. The workflow here is deliberately model-agnostic — check the current capabilities of the tools you use.</p>
`,
  },
  {
    slug: "ai-video-camera-shots-movements",
    title: "15 Camera Shots & Movements Every AI Filmmaker Should Know",
    seoTitle: "15 AI Video Camera Shots & Movements (+ Prompt Examples)",
    description:
      "Learn 15 essential camera shots and movements for AI video, with cinematic prompt examples for dolly shots, tracking shots, crane shots, orbit shots, POV, handheld and more.",
    date: "2026-09-05",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "12 min",
    faq: [
      ["What camera movements work well in AI video prompts?", "Common movements include push-ins and pull-outs, tracking shots, pans, tilts, orbit shots, crane movements, aerial shots and handheld camera movement. The best choice depends on what the shot needs to communicate."],
      ["Should every AI-generated shot have camera movement?", "No. A locked camera can be more effective than movement when you want stillness, tension, symmetry or uninterrupted attention on a performance."],
      ["How do I describe camera movement in an AI video prompt?", "Be direct. Describe where the camera begins, how it moves relative to the subject and, when important, where it ends. For example: \"The camera slowly tracks backward in front of the subject at walking speed.\""],
      ["What's the difference between a pan and a tracking shot?", "A pan rotates the camera horizontally from its position. A tracking shot moves the camera through physical space with or around the subject."],
      ["How should I prompt camera movement for image-to-video?", "Focus primarily on what should change after the starting frame: subject movement, environmental movement and camera behavior. Avoid unnecessarily redescribing visual information already established by the source image."],
      ["Can I combine multiple camera movements?", "Yes, but use compound movements deliberately. A simple, well-defined movement is often easier to control than several competing camera instructions."],
    ],
    content: `
<p>Generating a beautiful image is one thing. Directing a shot is another.</p>

<p>One of the fastest ways to make AI-generated video feel more intentional is to stop treating the camera as an invisible observer. Where is the camera? How close is it to the subject? Is it moving? Why is it moving? What should the audience learn or feel because of that movement?</p>

<p>Modern AI video models increasingly understand the language of cinematography: close-ups, wide shots, tracking shots, push-ins, crane movements, handheld cameras, POV shots and more. But simply stuffing cinematic terminology into a prompt isn't enough. The goal isn't to make the camera move. The goal is to give the camera a reason to move.</p>

<p>Here are 15 shots and camera movements every AI filmmaker should have in their toolkit. If you want the wider framework first, it sits alongside our <a href="/blog/how-to-write-ai-video-prompts">prompting guide</a>.</p>

<h2>First: Shot Size and Camera Movement Aren't the Same Thing</h2>

<p>Before we start, there's an important distinction. A <strong>shot size</strong> describes how the subject is framed:</p>

<ul>
<li>Extreme wide shot</li>
<li>Wide shot</li>
<li>Medium shot</li>
<li>Close-up</li>
<li>Extreme close-up</li>
</ul>

<p>A <strong>camera movement</strong> describes what the camera does during the shot:</p>

<ul>
<li>Pan</li>
<li>Tilt</li>
<li>Dolly</li>
<li>Tracking</li>
<li>Crane</li>
<li>Orbit</li>
</ul>

<p>You can combine the two. For example:</p>

<div class="example">Medium close-up of a detective sitting alone at a diner counter. The camera slowly pushes toward her as she realizes the man reflected in the window has been watching her.</div>

<p>Now we know both how the shot begins and how the camera behaves. That's much more useful than simply writing "cinematic shot of a detective."</p>

<h2>1. Establishing Shot</h2>

<p>An establishing shot introduces the audience to a location and establishes geography before the story moves closer. These are often wide or extreme-wide compositions.</p>

<h3>Best for</h3>

<p>Opening scenes, introducing new locations, establishing scale, transitions between locations and giving the audience spatial context.</p>

<h3>Prompt example</h3>

<div class="example">Extreme wide establishing shot of an isolated research station surrounded by an enormous frozen landscape at blue hour. Tiny figures cross the snow toward the illuminated station. Wind drives loose snow across the foreground. The camera remains still, emphasizing the enormous scale and isolation of the environment.</div>

<h3>Directing tip</h3>

<p>Don't use an establishing shot simply because films have them. Ask what the environment tells us. A tiny character surrounded by a massive landscape can communicate isolation before the character says a word.</p>

<h2>2. Close-Up</h2>

<p>A close-up brings the audience directly into a character's emotional space. Faces are the obvious use, but close-ups can also focus on meaningful objects.</p>

<h3>Best for</h3>

<p>Emotion, reactions, important details, dialogue, suspense and reveals.</p>

<h3>Prompt example</h3>

<div class="example">Close-up of a woman sitting inside a parked car at night. Passing headlights briefly sweep across her face. Her eyes remain fixed on something outside the windshield as her expression slowly changes from confusion to recognition. Shallow depth of field. The camera remains locked.</div>

<p>Notice that the camera doesn't need to move. Sometimes stillness is the direction.</p>

<h2>3. Extreme Close-Up</h2>

<p>An extreme close-up isolates a tiny detail and makes it important. An eye. A trigger finger. A drop of sweat. A key turning inside a lock.</p>

<h3>Prompt example</h3>

<div class="example">Extreme close-up of an astronaut's eye behind a scratched helmet visor. A tiny blue light begins blinking in the reflection of her pupil. Her eye shifts toward it. Very shallow depth of field. Locked camera.</div>

<p>Extreme close-ups are particularly effective as inserts between wider shots.</p>

<h2>4. Low-Angle Shot</h2>

<p>Place the camera below the subject and point upward. The result can make a character or object appear powerful, imposing, heroic or threatening.</p>

<h3>Prompt example</h3>

<div class="example">Low-angle medium shot of a lone swordsman standing beneath towering neon signs in heavy rain. His coat moves in the wind as he slowly draws his sword. The camera remains low near street level, looking upward as glowing advertisements loom behind him.</div>

<p>The angle itself tells part of the story.</p>

<h2>5. High-Angle Shot</h2>

<p>Now reverse the relationship. Place the camera above the subject and look downward. A high angle can emphasize vulnerability, geography, isolation or simply reveal information unavailable from eye level.</p>

<h3>Prompt example</h3>

<div class="example">High-angle wide shot looking down into an abandoned hotel lobby. A single traveler enters through the revolving doors and stops beneath the enormous chandelier. The camera remains stationary as the traveler looks around the empty room.</div>

<p>Camera angle is not merely decoration. It changes the audience's relationship with the subject.</p>

<h2>6. Dolly Push-In</h2>

<p>A push-in physically moves the camera closer to the subject. It's one of the most useful movements in cinematic storytelling.</p>

<h3>Best for</h3>

<p>Realization, tension, emotional emphasis, discovery and drawing attention to an important moment.</p>

<h3>Prompt example</h3>

<div class="example">Medium shot of an elderly man opening an old wooden box in a dark attic. He discovers a photograph inside and freezes. The camera slowly dollies forward into a close-up as recognition appears on his face. Dust floats through a narrow beam of afternoon sunlight.</div>

<p>The important part isn't "camera pushes in." It's why it pushes in at that moment. Here, the camera reacts to the character's realization.</p>

<h2>7. Dolly Pull-Out</h2>

<p>A pull-out does the opposite. The camera moves away from the subject. This can reveal new information, increase scale or make someone appear increasingly alone.</p>

<h3>Prompt example</h3>

<div class="example">Close shot of a child standing beneath a streetlamp at night holding a red balloon. The camera slowly dollies backward, revealing dozens of identical abandoned balloons scattered across the empty street. The child remains perfectly still.</div>

<p>The movement becomes a reveal. We begin with one piece of information and end with another.</p>

<h2>8. Tracking Shot</h2>

<p>A tracking shot moves with the subject. Instead of watching someone cross the frame, the camera travels alongside, behind or ahead of them.</p>

<h3>Best for</h3>

<p>Walking scenes, running, action, exploration, entrances and immersive sequences.</p>

<h3>Prompt example</h3>

<div class="example">Side-profile tracking shot following a bicycle courier racing through a crowded futuristic market. The camera travels alongside her at matching speed as pedestrians, steam and holographic advertisements streak through the background. She weaves around a delivery vehicle without slowing.</div>

<p>The subject and camera now have a relationship, so specify that relationship. Don't just prompt "tracking shot" — try "the camera tracks beside her at matching speed." There are more <a href="/prompts">prompt examples</a> to adapt in the library.</p>

<h2>9. Pan</h2>

<p>A pan rotates the camera horizontally from a fixed position. Think of turning your head left or right.</p>

<h3>Best for</h3>

<p>Following movement, revealing information beside the subject, surveying environments and transitioning attention between characters.</p>

<h3>Prompt example</h3>

<div class="example">Wide shot inside an empty 1970s television studio. The camera slowly pans from left to right across abandoned cameras and dusty lighting equipment before revealing a single television monitor still broadcasting in the corner.</div>

<p>Again, the movement has a destination. The pan isn't there to look cinematic. It's there to reveal the monitor.</p>

<h2>10. Tilt</h2>

<p>A tilt rotates the camera vertically, up or down.</p>

<h3>Best for</h3>

<p>Revealing height, introducing characters, architecture, scale and dramatic entrances.</p>

<h3>Prompt example</h3>

<div class="example">The shot begins on polished black shoes stepping onto a rain-soaked sidewalk. The camera slowly tilts upward, revealing a tailored black suit, gloved hands and finally the expressionless face of the person wearing it. Neon reflections ripple across the pavement behind them.</div>

<p>This is essentially controlled information delivery. The audience doesn't see everything immediately. You decide when they see it.</p>

<h2>11. Orbit Shot</h2>

<p>The camera moves in an arc around the subject. Orbit shots can make a character feel important, create dramatic dimensionality, reveal the environment around them or heighten a pivotal moment.</p>

<h3>Prompt example</h3>

<div class="example">Medium shot of a violinist performing alone on the roof of a skyscraper at sunrise. The camera slowly orbits around her as the city skyline shifts behind her. Her coat and hair move naturally in the wind while she continues playing.</div>

<p>One warning: more camera movement isn't automatically better camera movement. If a gentle partial orbit communicates the shot, you may not need an enormous 360-degree rotation.</p>

<h2>12. Crane / Jib Shot</h2>

<p>A crane-style movement changes the camera's vertical position through space. It can begin close to the subject and rise to reveal the world around them, or descend from a large environment into an intimate scene.</p>

<h3>Prompt example</h3>

<div class="example">The shot begins at street level behind a musician performing beneath a flickering marquee. The camera rises slowly above him, then above the theater entrance, revealing an enormous crowd filling the entire city block.</div>

<p>This is a great scale-reveal movement. Start small. End big.</p>

<h2>13. Handheld Shot</h2>

<p>Not every shot should glide perfectly through space. Handheld movement introduces small imperfections that can make a scene feel immediate, documentary-like, chaotic or intimate.</p>

<h3>Prompt example</h3>

<div class="example">Handheld medium shot following a journalist moving quickly through a crowded train station during an evacuation. People rush past the lens in both directions. The camera struggles slightly to keep pace as she pushes through the crowd.</div>

<p>The important word here is not just "handheld." Describe the behavior of the handheld camera. Subtle? Nervous? Aggressive? Following someone? Trying to keep up? Those choices affect the feeling of the shot.</p>

<h2>14. POV Shot</h2>

<p>A point-of-view shot places the camera approximately where a character's eyes would be. The audience experiences the scene from that character's perspective.</p>

<h3>Prompt example</h3>

<div class="example">First-person POV moving slowly through a dark apartment while holding a flashlight. The beam sweeps across framed photographs, an overturned chair and an open bedroom door at the end of the hallway. The camera hesitates before approaching the doorway.</div>

<p>POV works especially well when camera behavior reflects character behavior. Notice the camera hesitates. That's not traditional camera terminology. It's direction.</p>

<h2>15. Aerial / Drone Shot</h2>

<p>An aerial shot places the camera high above the environment. It can establish geography, follow movement, reveal patterns or create tremendous scale.</p>

<h3>Prompt example</h3>

<div class="example">High aerial tracking shot above a lone vehicle crossing a winding desert road at sunrise. The camera follows from behind and gradually gains altitude, revealing hundreds of abandoned vehicles scattered across the surrounding desert.</div>

<p>Aerial shots become much more interesting when they do something besides simply say "drone shot of a desert." Give the shot a beginning and an end.</p>

<h2>The Most Important Technique: Give Camera Movement a Purpose</h2>

<p>Here's a useful rule. Don't ask what camera movement looks coolest. Ask what the audience should know or feel by the end of this shot that they didn't know at the beginning. Then choose the camera movement.</p>

<ul>
<li><strong>Reveal information</strong> — use a pan, tilt, pull-out or crane movement.</li>
<li><strong>Increase emotional intensity</strong> — try a slow push-in.</li>
<li><strong>Stay connected to a moving character</strong> — use a tracking shot.</li>
<li><strong>Communicate instability</strong> — consider handheld movement.</li>
<li><strong>Show scale</strong> — use a pull-out, crane or aerial movement.</li>
<li><strong>Make the audience inhabit the character's experience</strong> — use POV.</li>
</ul>

<p>Camera movement becomes storytelling instead of decoration.</p>

<h2>Combine Subject Motion, Environmental Motion and Camera Motion</h2>

<p>One of the biggest mistakes in writing <a href="/blog/how-to-write-ai-video-prompts">AI video prompts</a> is treating all motion as one thing. Instead, think in layers.</p>

<h3>Subject motion</h3>

<p>What does the character or object do? "A woman walks toward the elevator."</p>

<h3>Environmental motion</h3>

<p>What moves around the subject? "Her coat shifts in the wind while steam drifts from a nearby vent."</p>

<h3>Camera motion</h3>

<p>What does the camera do? "The camera tracks backward in front of her at walking speed."</p>

<p>Put them together:</p>

<div class="example">Medium tracking shot of a woman walking quickly toward an elevator in an underground parking garage. The camera tracks backward directly in front of her at walking speed. Her coat moves slightly as ventilation fans push air through the garage, while steam drifts from a pipe in the background.</div>

<p>Now the model receives three different kinds of movement instead of a vague request for a "dynamic cinematic shot."</p>

<h2>Don't Over-Direct Every Shot</h2>

<p>There's another trap. Once filmmakers discover camera terminology, prompts can turn into this:</p>

<div class="example">Dolly tracking orbit crane shot, camera pans left while tilting upward and zooming backward with handheld cinematic drone movement...</div>

<p>Congratulations. You've invented a camera operator's nightmare.</p>

<p>More instructions don't necessarily produce more control. Start with the one movement that matters most, then iterate. If the shot works but feels too static, add another carefully chosen element. If the camera is doing something strange, simplify. Direction is partly knowing what to leave out.</p>

<h2>Camera Movement for Image-to-Video</h2>

<p>Image-to-video deserves special attention. Your starting image already establishes much of the subject, composition, environment and visual style. That means the prompt can often spend more of its attention on what changes after frame one.</p>

<p>Instead of repeating everything visible in the image:</p>

<div class="example">Cinematic woman wearing a red coat standing on a rainy street with neon signs...</div>

<p>Try directing the motion:</p>

<div class="example">She slowly turns toward the camera as wind moves her hair and coat. The camera gently pushes closer while neon reflections ripple across the wet pavement behind her.</div>

<p>The image handles much of the <em>what</em>. The prompt directs much of the <em>what happens next</em> — the same is true whether you <a href="/generate">generate</a> the shot from a still or from text.</p>

<h2>A Reusable Camera Prompt Formula</h2>

<p>When you're unsure how to structure a shot, try:</p>

<div class="callout"><strong>[Shot size] + [subject / action] + [camera movement] + [environmental motion] + [lighting / style] + [end state]</strong></div>

<p>For example:</p>

<div class="example">Wide shot of a lone astronaut walking across a frozen lake. The camera slowly tracks beside her at matching speed while snow blows across the ice. Cold blue twilight, distant mountains barely visible through fog. The camera gradually falls behind as she continues toward a faint light in the distance.</div>

<p>Notice the last sentence. The shot has an ending. That's useful because filmmaking isn't just composition. It's change over time.</p>

<p>If assembling all of that by hand feels like a lot, the <a href="/prompt-builder">Video Prompt Builder</a> scaffolds each part for you.</p>

<h2>Before You Generate: Ask These Five Questions</h2>

<p>Before sending your next AI video prompt, ask yourself:</p>

<ul>
<li>Where is the camera?</li>
<li>How is the subject framed?</li>
<li>Does the camera move?</li>
<li>Why does it move?</li>
<li>Where should the shot end?</li>
</ul>

<p>If you can answer those five questions, you're no longer merely describing an image. You're beginning to direct a shot.</p>

<h2>Final Thought: Think Like a Director, Not a Prompt Engineer</h2>

<p>The terminology matters. But memorizing words like dolly, crane and tracking shot isn't the real skill. The real skill is understanding why a filmmaker would choose one over another.</p>

<p>A push-in can tell us: "Pay attention." A pull-out can tell us: "There's more here than you realized." A tracking shot can tell us: "Come with this character." A locked camera can tell us: "You aren't allowed to look away."</p>

<p>The best AI video prompts aren't necessarily the ones with the most technical terminology. They're the ones where the camera, subject, environment and story are all trying to accomplish the same thing. Shot choice is one piece of a larger <a href="/blog/how-to-make-ai-short-film">AI filmmaking workflow</a> — so don't just tell the model what the camera does. Decide what the shot means.</p>

<div class="cta-inline">
<strong>Build Your Next Shot</strong>
<p>Have the idea but don't want to assemble all the filmmaking language yourself? Use the RevaultAI Video Prompt Builder to turn a rough concept into a structured video prompt with camera direction, lighting, action, setting, visual style and more. Free. No account required.</p>
<a class="cta-btn" href="/prompt-builder">Build a Video Prompt</a>
</div>

<h2>Frequently Asked Questions</h2>

<h3>What camera movements work well in AI video prompts?</h3>
<p>Common movements include push-ins and pull-outs, tracking shots, pans, tilts, orbit shots, crane movements, aerial shots and handheld camera movement. The best choice depends on what the shot needs to communicate.</p>

<h3>Should every AI-generated shot have camera movement?</h3>
<p>No. A locked camera can be more effective than movement when you want stillness, tension, symmetry or uninterrupted attention on a performance.</p>

<h3>How do I describe camera movement in an AI video prompt?</h3>
<p>Be direct. Describe where the camera begins, how it moves relative to the subject and, when important, where it ends. For example: "The camera slowly tracks backward in front of the subject at walking speed."</p>

<h3>What's the difference between a pan and a tracking shot?</h3>
<p>A pan rotates the camera horizontally from its position. A tracking shot moves the camera through physical space with or around the subject.</p>

<h3>How should I prompt camera movement for image-to-video?</h3>
<p>Focus primarily on what should change after the starting frame: subject movement, environmental movement and camera behavior. Avoid unnecessarily redescribing visual information already established by the source image.</p>

<h3>Can I combine multiple camera movements?</h3>
<p>Yes, but use compound movements deliberately. A simple, well-defined movement is often easier to control than several competing camera instructions.</p>

<p class="editorial-note">AI video models evolve quickly, and their handling of camera language changes over time. The techniques here are deliberately model-agnostic — always check the current capabilities of the tools in your workflow.</p>
`,
  },
  {
    slug: "how-to-write-ai-video-prompts",
    title: "How to Write AI Video Prompts: A Filmmaker's Guide to Better Generations",
    seoTitle: "How to Write AI Video Prompts: Complete 2026 Guide",
    description:
      "Learn how to write better AI video prompts using camera direction, lighting, motion, composition, audio and cinematic storytelling. Includes examples, templates and practical prompting techniques.",
    date: "2026-08-16",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "16 min",
    faq: [
      ["How long should an AI video prompt be?", "There is no ideal word count. A prompt should be long enough to communicate the shot clearly without introducing unnecessary or contradictory instructions. Simple shots may require only a sentence or two, while highly directed shots may benefit from more detail."],
      ["Should I say \"cinematic\" in AI video prompts?", "You can, but the word alone provides relatively little direction. Shot size, camera movement, lighting, composition and visual style communicate what you mean by cinematic much more precisely."],
      ["Why doesn't my AI video follow my entire prompt?", "You may be asking too much of one generation. Simplify the action, eliminate conflicting directions and consider breaking a complex sequence into several shots."],
      ["What's the best structure for an AI video prompt?", "A useful starting framework is Subject, Action, Environment, Shot, Camera, Lighting, Style, Motion, Audio. Adapt it rather than treating it as a rigid formula."],
      ["Is image-to-video better than text-to-video?", "Neither is universally better. Text-to-video offers more freedom and exploration. Image-to-video gives you a strong visual starting point and can provide greater control over composition, character appearance and style."],
      ["How do I make AI video look more cinematic?", "Think like a filmmaker rather than simply adding the word cinematic. Make deliberate decisions about framing, camera movement, lighting, blocking, depth, environmental motion, sound and what the shot is supposed to communicate."],
      ["Should every AI video prompt include camera movement?", "No. A locked camera can be just as intentional as an elaborate tracking shot. Movement should serve the shot."],
    ],
    content: `
<p>AI video prompting is often treated like a contest to see who can write the longest description. It isn't. A great video prompt doesn't describe everything imaginable — it directs a shot.</p>

<p>That distinction matters. If you're generating an image, describing what something looks like may be enough. Video introduces another dimension: time. Something has to happen. A person moves, a camera follows, wind pushes through a room, light changes, someone hesitates before answering a question.</p>

<p>Good AI video prompting is less about piling adjectives into a paragraph and more about communicating the same things a director communicates to a cinematographer, a performer and a crew. This guide shows you how. If you want the wider context first, it sits alongside our <a href="/blog/how-to-make-ai-short-film">complete AI short film workflow</a>.</p>

<h2>The AI Video Prompting Framework</h2>

<p>A useful framework for building a prompt is:</p>

<div class="callout"><strong>Subject → Action → Environment → Shot → Camera → Lighting → Visual Style → Motion → Audio</strong></div>

<p>You won't need every element in every prompt. But understanding them gives you control.</p>

<h3>1. Subject</h3>

<p>Who or what are we looking at? Instead of "a woman," try "a woman in her early thirties wearing a weathered orange utility jacket." Instead of "a robot," try "a battered silver delivery robot with one flickering blue eye."</p>

<p>Give the model enough to establish the subject without burying it under irrelevant detail. Ask what visually defines them, and what actually matters to this shot. If a detail needs to stay consistent across multiple shots — clothing, hairstyle, age, a particular prop — it's worth establishing clearly, and worth reusing the same wording each time; our guide to <a href="/blog/ai-video-character-consistency">character consistency in AI video</a> covers the wider workflow.</p>

<h3>2. Action</h3>

<p>Now answer the most important video question: what happens?</p>

<p>Compare "a detective in a diner" with "a detective sits alone in a nearly empty diner, slowly stirring untouched coffee while watching someone outside through the rain-covered window." Now there's a shot.</p>

<p>Actions can be extremely subtle. Someone might slowly raise their eyes, hesitate before opening a door, tighten their grip on an object, turn toward a sound, stumble backward, or remain perfectly still while the environment moves around them. Don't mistake more action for better action — one meaningful action is usually more useful than six competing ones.</p>

<h3>3. Environment</h3>

<p>Environment gives the model spatial and atmospheric context. "A man walks" becomes "a man walks through an abandoned subway station partially flooded with ankle-deep water." Now the environment participates: water ripples around his shoes, lights reflect from the floor, the architecture establishes scale.</p>

<p>Think about location, time of day, weather, background activity, foreground objects and atmosphere — but don't turn the environment into a furniture inventory. Describe the details that matter visually.</p>

<h3>4. Choose the Shot</h3>

<p>Here's where prompting starts becoming filmmaking. Don't just tell the model what to see. Tell it how we're seeing it: extreme wide, wide, medium, medium close-up, close-up, extreme close-up, over-the-shoulder, two-shot, POV, low angle, high angle, top-down, macro.</p>

<p>The shot size changes the meaning. Consider "wide shot of a lone astronaut standing inside an enormous abandoned hangar" versus "extreme close-up of the astronaut's eyes reflecting the abandoned hangar." Same character, completely different storytelling — the first communicates scale and isolation, the second communicates reaction.</p>

<p>Ask what information the audience needs from this shot, then frame accordingly.</p>

<h3>5. Direct the Camera</h3>

<p>Camera movement is one of the most powerful and most frequently abused parts of a prompt. The useful vocabulary is small and precise:</p>

<ul>
<li><strong>Static / locked</strong> — the camera doesn't move</li>
<li><strong>Pan</strong> — rotates horizontally; <strong>tilt</strong> — rotates vertically</li>
<li><strong>Dolly in / out</strong> — physically moves toward or away from the subject</li>
<li><strong>Tracking shot</strong> — travels with the subject; <strong>truck</strong> — moves sideways</li>
<li><strong>Crane</strong> — moves vertically or through a sweeping elevated path</li>
<li><strong>Arc / orbit</strong> — circles the subject</li>
<li><strong>Handheld</strong> — introduces instability and immediacy</li>
<li><strong>Aerial / drone</strong> — moves through the scene from above</li>
</ul>

<p>These aren't interchangeable vocabulary words. They change how a shot feels, and movement should have a reason. If a character realizes she's being followed, "slow dolly inward as her expression changes from confusion to fear" gradually closes the space between us and her. But "static wide shot as she realizes someone is standing motionless behind her" creates tension precisely through stillness. Cinematic camera movement isn't automatically better than a locked camera — sometimes not moving is the directing choice. For a shot-by-shot tour of each move and when to reach for it, see our guide to the <a href="/blog/ai-video-camera-shots-movements">camera shots and movements</a> every AI filmmaker should know.</p>

<h3>6. Lighting Is Storytelling</h3>

<p>Instead of adding "cinematic lighting" to every prompt, describe where the light comes from and what it's doing. Compare that phrase with "cold moonlight enters through the blinds while a warm desk lamp illuminates one side of his face." The second gives the model something concrete.</p>

<p>Think about source, direction, intensity, color temperature, contrast, shadows and practical lights:</p>

<div class="example">Harsh fluorescent ceiling lights create pale green highlights and deep shadows beneath the eyes.</div>
<div class="example">Soft morning sunlight diffuses through sheer curtains, creating low-contrast natural light.</div>
<div class="example">Flashing red emergency lights intermittently illuminate the dark corridor.</div>

<p>Lighting shouldn't simply make the shot prettier. It should help establish the world.</p>

<h3>7. Define Style Without Drowning in Adjectives</h3>

<p>This is where prompts go off the rails: "cinematic, masterpiece, ultra cinematic, incredible, award-winning, stunning, breathtaking, 8K, hyperrealistic, professional cinematography." That isn't direction. It's enthusiasm.</p>

<p>Instead, define the visual language:</p>

<div class="example">Restrained 1970s science-fiction aesthetic, practical production design, muted earth tones, subtle film grain.</div>
<div class="example">Clean contemporary commercial photography, high-key lighting, crisp surfaces, controlled studio reflections.</div>
<div class="example">Naturalistic documentary aesthetic, available light, handheld observational camera.</div>

<p>Specific aesthetic decisions communicate more than stacks of generic quality words.</p>

<h3>8. Describe Motion, Not Just Objects</h3>

<p>Video models have to understand how the world changes over time, so don't forget secondary motion. "A woman stands on a train platform" becomes far more alive as: "a woman stands motionless on an outdoor train platform while wind pushes her coat and loose hair sideways. Commuters pass behind her in soft motion blur. A train approaches in the distance."</p>

<p>The subject barely moves, but the shot is alive. Look for motion in hair, clothing, smoke, steam, rain, dust, foliage, crowds, reflections, shadows, vehicles, water and background characters. Environmental movement can make an otherwise simple generation feel dramatically more convincing.</p>

<h3>9. Add Audio Intentionally</h3>

<p>Modern AI video models increasingly support native or prompt-directed audio. Think in three layers.</p>

<p><strong>Dialogue</strong> — what is said, and how? Consider emotion, volume, pace, vocal quality and pauses, not just the words. <strong>Sound effects</strong> — what would actually make sound here? "Soft electrical buzzing, rain hitting the metal roof, distant thunder." <strong>Music</strong> — if the shot needs it, describe its function: "sparse ambient synth score slowly increasing in tension."</p>

<p>But don't automatically add music. Sometimes "no music, only room tone and breathing" is the stronger choice.</p>

<h2>Putting It Together</h2>

<p>Let's build a prompt progressively.</p>

<p><strong>Weak:</strong></p>
<div class="example">A woman in a space station.</div>
<p>We know the subject and approximate location. Not much else.</p>

<p><strong>Better:</strong></p>
<div class="example">A woman sits alone inside an abandoned space station at night. She looks through a window at Earth.</div>
<p>We have an action now, but we're still leaving most of the filmmaking to the model.</p>

<p><strong>Directed:</strong></p>
<div class="example">Medium close-up of a woman in her early thirties wearing a faded orange utility jacket, sitting alone inside the dark observation deck of an abandoned orbital station. She slowly raises her eyes toward a large window as Earth comes into view beyond the glass. The camera performs a subtle dolly inward. Cold blue light from Earth illuminates her face while dim amber instrument lights glow behind her. Restrained cinematic science-fiction realism, shallow depth of field, subtle natural movement. Quiet electrical hum, distant structural creaks, no music.</div>

<p>We've now directed the subject, the action, the environment, the shot size, the camera, the lighting, the style, the motion and the audio. The prompt isn't better because it's longer. It's better because the additional words have jobs.</p>

<h2>One Shot, One Purpose</h2>

<p>One of the easiest ways to break a generation is asking too much of it:</p>

<div class="example">A man enters a bar, sits down, orders a drink, notices his ex-wife across the room, walks over to her, they argue, she throws her drink at him and he leaves.</div>

<p>That's not a shot. That's a scene. Break it up:</p>

<ul>
<li><strong>Shot 1</strong> — Wide tracking shot following a tired man entering a dim hotel bar and walking toward an empty stool.</li>
<li><strong>Shot 2</strong> — Medium shot as he sits at the bar and quietly signals the bartender.</li>
<li><strong>Shot 3</strong> — Close-up. He suddenly stops moving as something across the room catches his attention.</li>
<li><strong>Shot 4</strong> — Over-the-shoulder shot revealing a woman seated at a corner table.</li>
</ul>

<p>Now the model has manageable jobs. And more importantly, you have an edit.</p>

<h2>Prompt for What the Audience Sees</h2>

<p>Avoid relying too heavily on abstract backstory. "Marcus is devastated because his brother died ten years ago and this is the first time he's returned home since the funeral" may help establish context, but almost none of it is visible.</p>

<p>Translate emotion into performance instead: "Marcus stands silently in the doorway of his childhood bedroom. His shoulders remain tense. He reaches toward an old photograph on the desk, hesitates before touching it, then slowly lowers his hand."</p>

<p>AI video models generate pictures and sound. Give internal ideas external evidence.</p>

<h2>Image-to-Video Prompting Is Different</h2>

<p>When you start from an image, that frame has already established much of the shot — what the character looks like, what they're wearing, where they are, the composition, the color, the lighting and the visual style. You don't need to describe all of that again.</p>

<p>Concentrate instead on what changes after frame one. If your starting image shows a woman beneath a neon sign in the rain, don't re-describe her hair and jacket. Write:</p>

<div class="example">She slowly looks over her shoulder as wind moves her hair and jacket. Rain continues falling around her. The camera gently pushes toward her face. Her expression changes from calm to concerned as she notices something behind the camera.</div>

<p>The image handles appearance. The prompt handles time. That's the division of labor.</p>

<div class="cta-inline">
<strong>Put the technique into practice.</strong>
<p>Generate from text or a starting image with leading AI video models directly on RevaultAI.</p>
<a class="cta-btn" href="/generate">Generate Video</a>
</div>

<h2>Prompting Dialogue</h2>

<p>Dialogue deserves restraint. If a shot contains dialogue, give the character enough time to actually perform it. Don't ask someone to deliver five sentences while running down a hallway, firing a weapon and changing expression six times in an eight-second clip.</p>

<p>Break the scene apart:</p>

<div class="example">Medium close-up. The woman stares at the radio, barely breathing. After a short pause she quietly says: "I know that voice."</div>

<p>Then cut, and let another shot carry the response. Treat dialogue as a performance, not a caption.</p>

<h2>Camera Movement Without Chaos</h2>

<p>A common mistake is stacking every move at once: "dolly zoom tracking orbit crane shot cinematic camera movement." Pick one movement and know why you're using it.</p>

<ul>
<li><strong>For intimacy</strong> — slow dolly inward</li>
<li><strong>For isolation</strong> — slow dolly backward, gradually revealing the enormous empty room around him</li>
<li><strong>For energy</strong> — fast handheld tracking shot following alongside the runner</li>
<li><strong>For revelation</strong> — camera slowly cranes upward, revealing thousands of people beyond the wall</li>
<li><strong>For importance</strong> — slow controlled arc around the subject</li>
<li><strong>For tension</strong> — locked camera, no movement at all</li>
</ul>

<h2>How Much Detail Is Too Much?</h2>

<p>There's no magic prompt length. Ask instead whether every instruction is helping the shot. A fifty-word prompt can be excellent. A 250-word prompt can be excellent. A 250-word prompt can also be a confused pile of contradictions.</p>

<p>Watch for instructions fighting each other: static handheld camera, fast slow movement, bright low-key lighting, extreme close-up showing the entire city. More detail doesn't fix contradictory direction. Clarity beats volume.</p>

<h2>Change One Thing at a Time</h2>

<p>Suppose the generation is almost right, but the camera moves too aggressively. Don't rewrite the character, location, lighting, lens, action and style all at once. Change "fast dolly inward" to "extremely slow, subtle dolly inward" and generate again.</p>

<p>Treat prompting like an experiment and change variables deliberately. Otherwise, when the next generation improves, you won't know why.</p>

<h2>Use References and Frames When Available</h2>

<p>Text isn't your only directing tool. Depending on the model and workflow, you may be able to use starting images, ending images, character references, scene references, previous video, reference audio or seeds.</p>

<p>Use them when available. Trying to force exact visual continuity entirely through prose is inefficient — a picture communicates character appearance, costume, composition and production design instantly. When a model supports first-and-last-frame generation, the two images can establish where a shot begins and ends, leaving the model to generate the transition between them.</p>

<p>Model behavior varies here, so it's worth knowing which tool you're working in. Our <a href="/blog/which-ai-video-model-to-use-seedance-veo-kling-wan">comparison of Seedance 2.0, Veo 3.1, Kling 3.0 and Wan 2.6</a> covers where each one is strongest.</p>

<h2>Advanced: Prompt With Time</h2>

<p>For more complicated generations, think temporally. Instead of describing a collection of actions, specify their order:</p>

<div class="example"><strong>0–3 seconds:</strong> Wide shot. A man stands alone beneath a streetlight while heavy snow falls around him. Camera remains locked.<br><br><strong>3–6 seconds:</strong> He notices something offscreen and slowly turns his head.<br><br><strong>6–10 seconds:</strong> The camera begins a subtle dolly inward as his expression changes from confusion to recognition.</div>

<p>This can be useful when the model responds well to structured prompting. But don't use timestamps merely because they look sophisticated — use them when timing actually matters.</p>

<h2>Negative Prompts: Use Them Surgically</h2>

<p>If your model supports negative prompting, use it to address recurring unwanted results rather than turning it into a giant superstition list copied from somewhere online. Start with the positive direction, then exclude specific problems: "no camera shake, no additional people entering frame."</p>

<p>Behavior and availability vary by model, so use the controls provided by the system you're generating with rather than assuming every model interprets negative prompts identically.</p>

<h2>The Prompt Is Not Sacred</h2>

<p>This might be the most useful advice in the guide. If a generation contains four incredible seconds and six broken ones, use the four seconds. Don't spend another twenty generations trying to make the original prompt produce a flawless ten-second shot just because that's what you first imagined.</p>

<p>AI filmmaking isn't a prompt-writing competition. The prompt is a production tool. The footage is what matters.</p>

<h2>A Reusable Prompt Template</h2>

<div class="callout"><strong>[Shot / composition]</strong> of <strong>[subject + important visual details]</strong> <strong>[performing a clear action]</strong> in <strong>[environment + relevant atmospheric details]</strong>. <strong>[Camera movement]</strong>. <strong>[Lighting direction and quality]</strong>. <strong>[Visual style]</strong>. <strong>[Secondary motion]</strong>. <strong>[Dialogue / sound / ambience / music if needed]</strong>.</div>

<p>In practice:</p>

<div class="example">Low-angle medium shot of a battered service robot standing in the doorway of an abandoned roadside diner at dawn. The robot slowly steps inside and looks around the empty room. Camera gently tracks backward as it approaches. Pale morning sunlight enters through dusty windows, creating long shadows across the floor. Restrained retro-futurist realism, weathered practical design, muted colors. Dust drifts through the light and a broken ceiling fan turns slowly overhead. Quiet wind outside, soft mechanical footsteps, distant electrical buzz, no music.</div>

<p>That's a prompt with a job.</p>

<h2>A Quick Checklist</h2>

<p>Before generating, ask:</p>

<ul>
<li><strong>Subject</strong> — is it obvious what we're looking at?</li>
<li><strong>Action</strong> — does something clearly happen?</li>
<li><strong>Environment</strong> — do we know where the action occurs?</li>
<li><strong>Composition</strong> — have I chosen the right shot size?</li>
<li><strong>Camera</strong> — should the camera move? If so, how and why?</li>
<li><strong>Lighting</strong> — where is the light coming from?</li>
<li><strong>Style</strong> — have I defined a visual language instead of stacking buzzwords?</li>
<li><strong>Motion</strong> — what else moves in the scene?</li>
<li><strong>Audio</strong> — what should we hear?</li>
<li><strong>Timing</strong> — am I asking for too much within the clip?</li>
<li><strong>Purpose</strong> — what does this shot contribute to the film?</li>
</ul>

<p>You don't need to specify all eleven every time. But you should know the answers.</p>

<h2>Frequently Asked Questions</h2>

<h3>How long should an AI video prompt be?</h3>
<p>There's no ideal word count. A prompt should be long enough to communicate the shot clearly without introducing unnecessary or contradictory instructions. Simple shots may require only a sentence or two, while highly directed shots may benefit from more detail.</p>

<h3>Should I say "cinematic" in AI video prompts?</h3>
<p>You can, but the word alone provides relatively little direction. Shot size, camera movement, lighting, composition and visual style communicate what you mean by "cinematic" much more precisely.</p>

<h3>Why doesn't my AI video follow my entire prompt?</h3>
<p>You may be asking too much of one generation. Simplify the action, eliminate conflicting directions and consider breaking a complex sequence into several shots.</p>

<h3>What's the best structure for an AI video prompt?</h3>
<p>A useful starting framework is subject, action, environment, shot, camera, lighting, style, motion, audio. Adapt it rather than treating it as a rigid formula.</p>

<h3>Is image-to-video better than text-to-video?</h3>
<p>Neither is universally better. Text-to-video offers more freedom and exploration. Image-to-video gives you a strong visual starting point and greater control over composition, character appearance and style.</p>

<h3>How do I make AI video look more cinematic?</h3>
<p>Think like a filmmaker rather than adding the word "cinematic." Make deliberate decisions about framing, camera movement, lighting, blocking, depth, environmental motion, sound and — most importantly — what the shot is supposed to communicate.</p>

<h3>Should every AI video prompt include camera movement?</h3>
<p>No. A locked camera can be just as intentional as an elaborate tracking shot. Movement should serve the shot.</p>

<h2>Better Prompting Is Better Directing</h2>

<p>The most important shift is simple. Stop asking "how do I describe this image?" and start asking "how would I direct this shot?"</p>

<p>Where is the camera? What does the subject do? What moves in the background? Where does the light come from? What changes between the first frame and the last? What should we hear? And why does this shot exist?</p>

<p>As AI video models improve, they'll handle more of the technical work. That doesn't make direction less important — it makes taste, intention and decision-making more valuable. The goal isn't to write the world's most impressive prompt. It's to make a shot worth putting in your film.</p>

<div class="cta-inline">
<strong>Turn your prompt into a film.</strong>
<p>Generate your next shot on RevaultAI, then submit the finished work to the Gallery for consideration.</p>
<a class="cta-btn" href="/generate">Generate Video</a>
<a class="cta-btn cta-btn-ghost" href="/submit">Submit Your Film</a>
</div>

<p class="editorial-note">AI filmmaking is evolving quickly. Model capabilities and available tools can change over time, so always check the current capabilities of the tools in your workflow.</p>
`,
  },
  {
    slug: "how-to-make-ai-short-film",
    title: "How to Make an AI Short Film in 2026: From Idea to Final Cut",
    seoTitle: "How to Make an AI Short Film in 2026: Complete Workflow",
    description:
      "Learn how to make an AI short film from idea to final cut. A practical 2026 workflow covering scripts, shot lists, prompting, continuity, AI video generation, sound, editing and upscaling.",
    date: "2026-08-16",
    author: "Richard Garland",
    category: "Guides",
    readingTime: "14 min",
    faq: [
      ["Can you make an entire short film with AI?", "Yes. AI can now contribute to nearly every stage of short-film production, including concept development, imagery, video generation, dialogue, sound and post-production. In practice, creators still need to direct individual shots, select takes, maintain continuity and assemble the finished work in an edit."],
      ["How long should my first AI short film be?", "There is no required length, but starting small is useful. A focused 30 to 90 second film can teach you more about continuity, pacing and editing than attempting a ten-minute project you never finish."],
      ["Should I use text-to-video or image-to-video?", "Use both. Text-to-video is excellent for exploration and shots where exact composition matters less. Image-to-video provides a stronger visual anchor when character appearance, wardrobe, location or composition needs to remain consistent."],
      ["Do I need to use the same AI model for every shot?", "No. Different models have different strengths. Using multiple models within one project can work well as long as your visual direction and final edit make the footage feel like part of the same film."],
      ["How do I make an AI film look less like disconnected AI clips?", "Plan before generating. Establish recurring visual rules, build character and location references, generate from a shot list, preserve continuity between shots, and pay close attention to editing and sound. A coherent film comes from the decisions connecting the shots, not merely the quality of each generation."],
      ["What makes a good AI film?", "The same thing that makes any short film work: an idea worth watching, intentional direction, compelling images, strong pacing, thoughtful sound and an edit that serves the story."],
    ],
    content: `
<p>AI can generate a beautiful ten-second clip in minutes. Making a film is different.</p>

<p>A film needs intention. Shots need to belong together. Characters need to remain recognizable. Camera choices need purpose. Sound needs to support the story. And somewhere along the way, a collection of generated clips has to become something worth watching from beginning to end.</p>

<p>The good news is that AI filmmaking in 2026 is capable enough that an individual creator can tackle projects that once required a much larger production. The trick is to stop thinking like someone generating videos and start thinking like a filmmaker. This guide walks through the process.</p>

<h2>1. Start With the Story, Not the Model</h2>

<p>It's tempting to open an AI video generator before you know what you're making. Don't. Start with a simple question: what should the audience feel by the end? Fear, wonder, grief, relief, curiosity, laughter. That answer gives the film direction.</p>

<p>For an early AI short, smaller ideas are usually better. Instead of a sprawling ten-minute science-fiction epic with twelve characters and eight locations, build around one central character, one or two locations, one clear conflict, one visual idea and one emotional turn.</p>

<div class="example">Every night, a woman working alone in a radio observatory receives a transmission from Earth — except Earth disappeared twenty years ago.</div>

<p>That's enough. You don't need pages of mythology before making the first shot. You need a situation, a character, and a reason for the audience to keep watching.</p>

<h3>Write a logline</h3>

<p>Try reducing the film to one sentence: character, situation, conflict. If you can't explain the movie simply, generating more footage usually won't solve the problem.</p>

<h2>2. Write for Shots</h2>

<p>Traditional screenwriting and AI filmmaking aren't quite the same. Most AI video models still work best when you ask them to create relatively contained moments, so while your story should flow continuously, your production plan should think in shots.</p>

<p>Take this: "Maya enters the abandoned station, discovers an old radio still operating, hears a voice, realizes it's her own, and runs outside." That's a scene. But it's several shots:</p>

<ul>
<li><strong>Shot 1 — Exterior establishing</strong> — An abandoned desert radio station at dusk.</li>
<li><strong>Shot 2 — Interior tracking</strong> — Maya walks through a dark control room with a flashlight.</li>
<li><strong>Shot 3 — Insert</strong> — An analog radio suddenly illuminates.</li>
<li><strong>Shot 4 — Close-up</strong> — Maya freezes when a voice comes through the speaker.</li>
<li><strong>Shot 5 — Extreme close-up</strong> — Recognition crosses her face.</li>
<li><strong>Shot 6 — Wide tracking</strong> — She runs from the station into the desert.</li>
</ul>

<p>Now you have something generative models can work with.</p>

<h3>Build a shot list before generating</h3>

<p>For each shot, decide the subject, action, location, shot size, camera angle, camera movement, lighting, approximate duration, dialogue or sound, and what must remain consistent from the previous shot. This simple step saves a remarkable amount of wasted generation. If you're still building that vocabulary, our guide to <a href="/blog/ai-video-camera-shots-movements">camera shots and movements</a> breaks down the options one at a time.</p>

<h2>3. Establish the Visual Language</h2>

<p>Before generating twenty unrelated clips, decide what world they belong to. Think like a cinematographer. What's the aspect ratio? How does the camera move? What lenses would this imaginary production use? Is the lighting soft and naturalistic or harsh and theatrical? Are the colors warm, cold, muted, saturated? Does the camera feel observational or aggressive?</p>

<p>A film might establish rules such as:</p>

<div class="example">Muted earth tones. Naturalistic lighting. Shallow depth of field. Mostly locked-off compositions with slow deliberate camera movement. No handheld movement until the final sequence.</div>

<p>Those rules become part of the film's visual identity. You don't have to repeat every detail word-for-word in every generation, but a consistent visual bible gives you something to direct toward.</p>

<h3>Build references</h3>

<p>If your film has recurring characters, costumes, props or locations, create reference material before serious video generation begins: character references, wardrobe, locations, important props, color palette, lighting, representative frames.</p>

<p>The goal isn't pretty concept art. You're establishing continuity anchors.</p>

<h2>4. Decide Between Text-to-Video and Image-to-Video</h2>

<p>Both approaches are useful, but they solve different problems.</p>

<p><strong>Text-to-video</strong> lets you describe the shot and have the model interpret it. It's useful when you're exploring ideas, when exact composition isn't critical, when you want the model to surprise you, and when the environment matters more than character continuity. It can be fantastic for establishing shots and atmospheric sequences.</p>

<p><strong>Image-to-video</strong> starts from a frame you provide, giving considerably more control over the opening composition. It's especially useful when a recurring character must look consistent, when wardrobe matters, when composition needs to match another shot, or when you've already created the exact frame you want.</p>

<p>For narrative filmmaking you'll often use both. The mistake is treating the choice as ideological — use whichever gives you the control the shot requires.</p>

<h2>5. Choose the Model for the Shot</h2>

<p>There doesn't have to be one AI model behind an entire film. Think of models as tools in a production kit. One may give you the visual quality you want for a quiet dialogue scene. Another may perform better when five people are running through a chaotic environment. Another might be ideal for inexpensive iterations before committing to a final shot.</p>

<p>Ask what's difficult about this particular generation. Is it complex motion, dialogue, camera control, physical realism, facial performance, speed, or cost? That answer should drive your model choice.</p>

<p>A finished AI film can contain shots generated by several different systems and still feel cohesive, as long as the direction, cinematography, edit and sound are consistent.</p>

<p>Not sure which model fits the shot? Read our <a href="/blog/which-ai-video-model-to-use-seedance-veo-kling-wan">comparison of Seedance 2.0, Veo 3.1, Kling 3.0 and Wan 2.6</a> to see where each one excels.</p>

<div class="cta-inline">
<strong>Ready to make your first shot?</strong>
<p>Generate AI video with Seedance, Veo, Kling and Wan using one RevaultAI credit balance — no separate subscriptions or API keys.</p>
<a class="cta-btn" href="/generate">Generate Video</a>
</div>

<h2>6. Prompt Like a Director</h2>

<p>A useful AI video prompt describes what should happen on screen. One practical structure is subject, action, environment, shot, camera movement, lighting, style, motion, audio. You won't need every element every time.</p>

<div class="example">A woman in her early thirties wearing a faded orange utility jacket sits alone inside an abandoned radio observatory at night. She slowly turns toward an analog receiver as its indicator light flickers on. Medium close-up, slow dolly inward. Cold moonlight enters through the windows while warm amber equipment lights illuminate one side of her face. Restrained cinematic realism, subtle natural movement. The room is nearly silent except for electrical hum and distant desert wind.</div>

<p>Notice what the prompt is doing. It isn't merely describing an aesthetic — it's directing an event.</p>

<p>A common mistake is asking for too much: "she enters the building, crosses the room, notices the radio, turns it on, hears the transmission, cries, looks through the window, sees a spacecraft and runs outside." That's practically a sequence. Break it apart. Giving a generation one clear dramatic purpose produces stronger footage than cramming half the screenplay into ten seconds.</p>

<p>For a deeper treatment of this, see our <a href="/blog/how-to-write-ai-video-prompts">full guide to writing AI video prompts</a>.</p>

<h2>7. Generate Takes, Not Answers</h2>

<p>This is one of the biggest mindset changes in AI filmmaking. Don't think in terms of generate, then success or failure. Think take one, take two, take three.</p>

<p>Traditional filmmakers don't expect every take to be perfect, and neither should you. Maybe one generation has the perfect performance but mediocre camera movement. Another nails the camera. Another contains three incredible seconds at the end. Keep them all. AI video generation produces raw material, and your film is discovered partly in the edit.</p>

<p>When something isn't working, avoid rewriting the entire prompt immediately. Ask what failed — the motion, composition, performance, camera, continuity — then adjust that part. Iteration becomes much easier when you know what variable you're testing.</p>

<h2>8. Protect Continuity</h2>

<p>Continuity remains one of the hardest parts of generative filmmaking. Your protagonist shouldn't mysteriously change jackets. The room shouldn't gain another door. A scar shouldn't switch sides. Night shouldn't become afternoon between consecutive shots.</p>

<p>Keep a simple continuity sheet covering character details (hair, face, age, wardrobe, accessories), location details (architecture, major objects, lighting, time of day) and cinematography (palette, lens character, depth of field, camera behavior). Where possible, use approved frames from earlier shots as references for later ones.</p>

<p>Perfect pixel-level consistency isn't always necessary. Perceptual consistency is. The audience needs to believe they're still watching the same person in the same world. For a full workflow, see our guide to how to <a href="/blog/ai-video-character-consistency">keep characters consistent across shots</a>.</p>

<h2>9. Extend When a Shot Needs More Time</h2>

<p>Sometimes you generate exactly the shot you wanted, except it ends too soon. Don't automatically regenerate it. Video extension can continue from an existing clip while preserving its motion, composition and visual language — useful for holding a reaction longer, continuing camera movement, extending an action, creating breathing room before a cut, or building longer continuous sequences.</p>

<p>Extensions can themselves be extended, which means the maximum duration of an individual generation doesn't have to determine the maximum duration of your scene. But use extension intentionally. A shot being longer doesn't automatically make it better, and sometimes the best edit is still the cut.</p>

<h2>10. Treat Dialogue as Performance</h2>

<p>Dialogue isn't just words. It's timing, expression, breathing, pauses and body language. If you're generating spoken dialogue natively, write for what can comfortably happen within the shot. A character delivering a paragraph while simultaneously performing complicated physical actions is asking a lot from one generation.</p>

<p>Simplify. Let a character speak. Let another react. Cut between them. That's filmmaking.</p>

<p>If you've generated the visual performance separately, <a href="/ai-video-generator">lip-sync tools</a> let you build the vocal performance independently and align the character's mouth to the finished audio, giving you more control over delivery, emotion and timing.</p>

<h2>11. Don't Forget Sound</h2>

<p>Beautiful visuals with weak sound still feel unfinished. Sound sells a world that the image only suggests. Think in layers: dialogue (what characters actually say), ambience (rain, traffic, air conditioning, forest insects, machinery, crowd murmur, wind), effects (footsteps, doors, fabric, engines, glass, interface sounds) and music (what emotional job is the score performing?).</p>

<p>And don't be afraid of silence. A sudden absence of sound can be more powerful than another giant cinematic boom.</p>

<p>Native-audio video generation is increasingly useful, but generated audio should still be treated as material to evaluate and edit — not something you must keep simply because it arrived attached to the video.</p>

<h2>12. Upscale the Shots That Earn It</h2>

<p>Generating every experiment at maximum quality gets expensive. A more efficient workflow is draft, evaluate, refine, then upscale the keeper.</p>

<p>Use lower-cost generations to determine composition, movement, timing, performance and whether the idea works at all. Then spend additional resources on the shots that survive. <a href="/ai-video-generator">Upscaling</a> can improve final delivery resolution while maintaining temporal consistency across frames.</p>

<p>But remember: upscaling can improve a good shot. It cannot rescue bad direction.</p>

<h2>13. Edit Ruthlessly</h2>

<p>This is where your AI clips finally become a film. Bring your selects into an editor and forget how difficult they were to generate. The audience doesn't care that shot seventeen took forty attempts. If it hurts the movie, cut it.</p>

<p>Watch for pacing, redundant shots, awkward movement, continuity errors, shots that overstay their welcome, emotional beats that need more room, and places where sound can replace exposition.</p>

<p>A ten-second generation doesn't have to remain ten seconds. Maybe the film needs 2.7 seconds of it — use 2.7 seconds. Your generation is footage. The edit decides what the shot actually is.</p>

<h2>14. Watch the Film Without Looking at the Pictures</h2>

<p>Seriously. Play the rough cut and just listen. Does the sound tell a coherent story? Are dialogue levels consistent? Do transitions feel intentional? Does the ambience suddenly disappear between shots?</p>

<p>Then do the opposite and mute it. Can you still understand what's happening? These two passes reveal problems that are easy to miss when you're watching the complete audiovisual experience.</p>

<h2>15. Export, Then Watch It Like a Stranger</h2>

<p>Before publishing, export the entire film and get away from it for a little while. Then watch it start to finish without touching the timeline. Don't analyze prompts. Don't think about models. Don't remember how many credits a shot cost. Just watch the movie.</p>

<p>Ask: was I interested? Did I understand what was happening? Did I feel what the film wanted me to feel? Where did my attention drift? Those questions matter more than whether every frame is technically perfect.</p>

<h2>A Simple AI Short Film Workflow</h2>

<div class="flow">
<span>Idea</span><span>Logline</span><span>Script</span><span>Visual Bible</span><span>Storyboard / Shot List</span><span>Character &amp; Location References</span><span>Choose Model Per Shot</span><span>Generate Takes</span><span>Select &amp; Iterate</span><span>Extend / Lip Sync / Upscale Where Needed</span><span>Edit</span><span>Sound Design &amp; Music</span><span>Color &amp; Finishing</span><span>Final Export</span><span>Publish</span>
</div>

<p>Notice how little of that workflow is simply "write a prompt." That's the point.</p>

<h2>The Real Skill Is Direction</h2>

<p>AI video models will keep getting better. Resolution will increase, generation times will decrease, characters will become more consistent, longer generations will become easier. Today's technical limitations won't all remain limitations forever.</p>

<p>But better generation doesn't eliminate creative decisions. It makes them more important. When everyone can generate impressive images, which images you choose, how you sequence them, what you say with them and why they exist become the differentiators.</p>

<p>The AI filmmaker isn't simply the person operating the model. They're the person deciding what the model should make — and what belongs in the final film. That is directing.</p>

<h2>Frequently Asked Questions</h2>

<h3>Can you make an entire short film with AI?</h3>
<p>Yes. AI can now contribute to nearly every stage of short-film production, including concept development, imagery, video generation, dialogue, sound and post-production. In practice, creators still need to direct individual shots, select takes, maintain continuity and assemble the finished work in an edit.</p>

<h3>How long should my first AI short film be?</h3>
<p>There's no required length, but starting small is useful. A focused 30 to 90 second film can teach you more about continuity, pacing and editing than a ten-minute project you never finish.</p>

<h3>Should I use text-to-video or image-to-video?</h3>
<p>Use both. Text-to-video is excellent for exploration and shots where exact composition matters less. Image-to-video provides a stronger visual anchor when character appearance, wardrobe, location or composition needs to remain consistent.</p>

<h3>Do I need to use the same AI model for every shot?</h3>
<p>No. Different models have different strengths. Using multiple models within one project can work well as long as your visual direction and final edit make the footage feel like part of the same film.</p>

<h3>How do I make an AI film look less like disconnected AI clips?</h3>
<p>Plan before generating. Establish recurring visual rules, build character and location references, generate from a shot list, preserve continuity between shots, and pay close attention to editing and sound. A coherent film comes from the decisions connecting the shots, not merely the quality of each generation.</p>

<h3>What makes a good AI film?</h3>
<p>The same thing that makes any short film work: an idea worth watching, intentional direction, compelling images, strong pacing, thoughtful sound and an edit that serves the story. The technology may be new. The audience still wants to feel something.</p>

<div class="cta-inline">
<strong>Made something worth showing?</strong>
<p>Submit your finished AI film to the RevaultAI Gallery for consideration. Every submission is personally reviewed before publication.</p>
<a class="cta-btn" href="/submit">Submit Your Film</a>
</div>

<p class="editorial-note">AI filmmaking is evolving quickly. Model capabilities and available tools can change over time, so always check the current capabilities of the tools in your workflow.</p>
`,
  },
  {
    slug: "which-ai-video-model-to-use-seedance-veo-kling-wan",
    title: "Which AI Video Model Should You Use? Seedance, Veo, Kling and Wan, Shot by Shot",
    description:
      "A working breakdown of Seedance 2.0, Veo 3.1, Kling 3.0 and Wan 2.6 — which model to use for which shot, plus the finishing tools that actually get a film done.",
    date: "2026-08-13",
    author: "Richard Garland",
    category: "Craft",
    readingTime: "9 min",
    content: `
<p>The question I get asked most is which AI video model is best. It's the wrong question, and answering it honestly took me a few hundred generations to figure out.</p>

<p>There is no best model. There are models that are very good at specific things and mediocre at others, and the filmmakers producing work worth watching in 2026 aren't loyal to one — they route each shot to whichever handles it. That sounds obvious written down. It's expensive in practice, because it usually means four subscriptions, four accounts, four billing pages, and an API key you regenerate every time you switch machines.</p>

<p>This is a breakdown of what each of the four models I run is actually for, and then the part nobody writes about: the finishing tools that decide whether a good clip becomes a finished film.</p>

<h2>Seedance 2.0 — when the camera is the performance</h2>

<p>ByteDance's flagship sits at or near the top of the public leaderboards, and the reason is control. Dolly zooms, rack focus, tracking shots, POV switches — describe the move and it executes rather than approximating. Physics hold up under pressure too: collisions have weight, fabric tears believably, and fight choreography doesn't dissolve into smear at the moment of contact.</p>

<p>It also generates synchronized audio natively, at no extra cost, and it will cut between multiple shots inside a single generation. A 15-second Seedance output can genuinely feel edited rather than continuous.</p>

<p>The catch is price. It's the most expensive model I run by a wide margin, which is why I offer it at two resolutions. The 480p tier costs half as much and exists for one reason: to let you find the shot before you pay for the shot.</p>

<p><strong>Reach for it when:</strong> the camera move is the idea, the scene has real physical action, or you want multiple cuts out of one generation.</p>

<h2>Veo 3.1 — when it has to look expensive</h2>

<p>Google's model has the strongest out-of-the-box image of the four. Prompt-following is precise, lighting reads as intentional rather than lucky, and subtle motion — breathing, wind, water, fabric at rest — lands better than anything else on this list.</p>

<p>Its real separator is dialogue. Veo generates lip-synced spoken lines in the same pass as the picture. Put your dialogue in quotes in the prompt and it comes back spoken, in sync, with ambience underneath. For a single character delivering a line, nothing else gets you there in one step.</p>

<p><strong>Reach for it when:</strong> it's a hero shot, a beauty shot, or someone has to talk.</p>

<h2>Kling 3.0 — when things move fast</h2>

<p>Kling is the motion specialist. Running, dancing, sport, crowds, anything where multiple bodies move quickly through frame — this is where it separates from models that look better in a still. The failure mode of AI video is movement that doesn't obey the world, and Kling breaks that trust less often than its price suggests it should.</p>

<p>It gives you less granular camera control than Seedance and less polish than Veo. It's not trying to be either. It's trying to make motion that holds together, and it does.</p>

<p><strong>Reach for it when:</strong> the shot is kinetic and the budget isn't unlimited.</p>

<h2>Wan 2.6 — the workhorse you'll use most</h2>

<p>Wan is open-weight, fast, and cheap enough that you stop rationing takes. That matters more than any single-shot quality comparison, because rationed takes show on screen. The films that look considered are the films where somebody generated fifteen versions and kept one.</p>

<p>It won't beat Veo on polish or Seedance on camera control. It doesn't need to. It's what you block a film in, test a prompt structure with, and previz an idea on before spending real money on the take you keep.</p>

<p><strong>Reach for it when:</strong> you're figuring out what the shot even is.</p>

<h2>The part nobody writes about: finishing</h2>

<p>Every comparison article stops at generation. That's not where AI films die. They die at the point where you have a good ten-second clip and no way to turn it into a film.</p>

<p><strong>Start from an image.</strong> Every one of these models will animate from a still you provide instead of a description it has to interpret. If you've already made an image you love — in Midjourney, Flux, a camera — that frame is a far more reliable starting point than any paragraph of prompt.</p>

<p><strong>Extend past the ceiling.</strong> Every model on this list caps somewhere between 8 and 15 seconds. Extension continues an existing clip with consistent motion, style, and audio, and you can chain extensions. That's how a 10-second generation becomes a minute of film.</p>

<p><strong>Upscale the keeper.</strong> Temporally consistent upscaling takes a clip to 1080p or 4K without the frame-to-frame shimmer that gives cheap upscalers away. Paired with a cheap draft tier this changes your whole economy: iterate at 480p, upscale only the take that survives.</p>

<p><strong>Re-sync the dialogue.</strong> Lip sync takes a finished clip and an audio track and re-times the mouth to match, carrying emotion and delivery from the recording. It's how you fix a line without regenerating the shot, and how you dub a film into another language without reshooting it.</p>

<h2>The workflow that actually works</h2>

<p>Put together, the pipeline looks like this. Block the film cheap — Wan, or Seedance at 480p — until you know what each shot is. Generate hero shots on whichever model suits them: Seedance where the camera moves, Veo where it has to be beautiful or someone speaks, Kling where bodies move fast. Extend the shots that end too early. Upscale the ones you keep. Fix dialogue with lip sync rather than regenerating. Then take the whole thing into a real edit with a real sound pass, because sound design is still where AI films most often feel cheap.</p>

<p>The model is a lens. You still have to own the cut.</p>

<h2>Why I put them all in one place</h2>

<p>I built the generator on RevaultAI because I was doing all of the above across four accounts and hating it. Now it's ten models and four finishing tools behind a single credit balance — pay per second of output, no subscription, no API keys, and credits come back automatically if a generation fails. Cheap models cost less, the top tiers cost more, and you choose per shot instead of per month.</p>

<p>You can <a href="/ai-video-generator">see how it works here</a>. If you're building a film rather than a single shot, our <a href="/blog/how-to-make-ai-short-film">complete AI short film workflow</a> covers the whole process end to end.</p>

<p>The other half of why it exists: when the film is done, it should have somewhere to go that isn't a feed. RevaultAI is a curated gallery for AI film — every submission reviewed, nothing buried, and creators keep 80% of net revenue on anything they sell. We're selecting a founding cohort of filmmakers right now, and if you're making work you're proud of, <a href="/founding-creators">apply as a founding creator</a>. Every application gets a personal reply either way.</p>
`,
  },
  {
    slug: "kling-vs-runway-vs-veo-best-ai-video-model-filmmakers-2026",
    title: "Kling 3.0 vs Runway Gen-4.5 vs Veo 3.1: Which Model Should Filmmakers Use in 2026?",
    description:
      "A working filmmaker's comparison of Kling 3.0, Runway Gen-4.5, and Google Veo 3.1 — motion, camera control, audio, cost, and what to use now that Sora is gone.",
    date: "2026-08-12",
    author: "Richard Garland",
    category: "Comparisons",
    readingTime: "8 min",
    content: `
<p>If you make AI short films, 2026 has been the year the tool question got real. The novelty phase is over: every serious model can make a pretty ten-second clip. The question that matters now is which one holds up across a whole film — consistent characters, deliberate camera work, motion that obeys physics, and a cost per finished minute that doesn't kill the project.</p>

<p>This is a filmmaker's comparison, not a spec sheet. I run an AI film platform and generate with these models daily, so the opinions below come from finished work, not demo reels.</p>

<h2>First, the elephant: Sora is gone</h2>
<p>If your pipeline was built on Sora, you already know. OpenAI discontinued the Sora web and app experiences in April 2026, and the API shuts down on September 24, 2026. Whatever you thought of the model — and its physics were genuinely impressive — it is no longer a tool you can build a filmmaking practice on. Every Sora filmmaker is now choosing between the three models below, which is exactly why this comparison exists.</p>

<h2>The short answer</h2>
<p>There is no single best model — there's a best model per job:</p>
<ul>
<li><strong>Kling 3.0</strong> if your film lives or dies on motion: action, dance, physical performance, anything where bodies and objects need to move believably. It's also the cheapest of the three per second, which matters enormously across a full short.</li>
<li><strong>Runway Gen-4.5</strong> if you think like a director. Its keyframes, camera controls, and video-to-video tools give you the most say over <em>how</em> a shot unfolds, and its editing environment means fewer round trips to other software.</li>
<li><strong>Veo 3.1</strong> if you want the strongest all-around image out of the box — cinematic prompt-following, native synchronized audio, and the polish that makes single shots look expensive.</li>
</ul>

<h2>What actually matters in a short film</h2>
<p>Most comparisons test one prompt and rank the outputs. Films fail differently. Across dozens of finished shorts, these are the five criteria that decide whether a model works for narrative filmmaking:</p>

<h3>1. Motion and physics</h3>
<p>The fastest way for an AI film to break the audience's trust is movement that doesn't obey the world — floaty walks, hands that smear, fabric that ignores gravity. Kling 3.0 is the strongest of the three here, particularly on fast, complex motion; it's the model I reach for when a shot involves running, fighting, sport, or crowds. Veo 3.1 is close behind and often more polished on subtle motion like breathing, wind, and water. Runway is capable but occasionally softens under aggressive camera moves.</p>

<h3>2. Camera control</h3>
<p>Direction is the difference between generating clips and making films. Runway Gen-4.5 wins this category and it isn't close: keyframes, explicit camera direction, and video-to-video restyling let you decide the shot rather than gamble on it. Veo follows written camera language well ("slow dolly in," "handheld tracking shot") but gives you less to grab when it guesses wrong. Kling sits in between — good sustained camera moves, less granular control.</p>

<h3>3. Character consistency</h3>
<p>The hardest problem in AI filmmaking is the same face in shot two. All three have improved with reference-image workflows; Runway's reference controls are the most production-ready, and Veo's image-to-video path is a strong second. Whatever model you choose, plan your film around this limitation: fewer characters, distinctive wardrobe, and cutaways are still your friends.</p>

<h3>4. Native audio</h3>
<p>Veo 3.1 generates synchronized audio — ambience, effects, even dialogue — which can genuinely accelerate rough cuts. Kling's newest tier adds native audio and multilingual lip-sync as well. Runway remains video-first. My honest take for filmmakers: treat native audio as a sketching tool. Finished films still deserve a real sound pass, and sound design is where AI films most often feel cheap.</p>

<h3>5. Cost per finished minute</h3>
<p>The number nobody advertises. You will generate five to fifteen takes per usable shot, so per-second pricing compounds fast. Kling 3.0 is the value leader at roughly a third to half the cost of comparable tiers elsewhere; Veo's fast mode is mid-priced; Runway's credit subscriptions are predictable but can pinch on heavy iteration. For a three-minute short, the difference between models can be the difference between iterating freely and rationing takes — and rationed takes show on screen.</p>

<h2>Worth watching: Seedance, Wan, and the open-weight wave</h2>
<p>Two names belong on your radar even though they aren't the headline three. ByteDance's Seedance 2.0 sits at or near the top of the public leaderboards, but access remains limited — a leaderboard score you can't buy is a research result, not a tool. And Alibaba's Wan line has quietly become the workhorse of cost-conscious AI filmmaking: open-weight, fast, and cheap enough to iterate without fear. It won't beat Veo on single-shot polish, but for drafts, previz, and high-volume projects it's the best value in the field.</p>

<h2>The workflow that actually works</h2>
<p>The filmmakers producing the strongest work in 2026 aren't loyal to one model — they route shots. A typical pipeline: block the film in a cheap fast model (Wan), generate hero shots in whichever model suits each shot (Kling for motion, Veo for beauty shots, Runway where the camera move is the point), then finish with a real edit, grade, and sound pass. The model is a lens, not a religion. Own the cut.</p>

<h2>Verdict</h2>
<p><strong>Choose Kling 3.0</strong> for motion-heavy films and the best cost-to-quality ratio. <strong>Choose Runway Gen-4.5</strong> if directorial control and an integrated workflow matter more than raw output. <strong>Choose Veo 3.1</strong> for maximum single-shot polish and native audio. And if you're migrating off Sora with a deadline: Veo is the closest like-for-like replacement, Kling is the budget-safe one.</p>

<h2>Where the finished films go</h2>
<p>Whichever model you shoot on, the harder problem is what happens after: great AI films get three seconds in a feed and disappear. That's the problem RevaultAI exists to fix — a curated gallery for AI-generated films where the work is shown with intention and creators keep 80% of net revenue. We're selecting a small founding cohort of filmmakers right now. If you're making work you're proud of, <a href="/founding-creators">apply as a founding creator</a> — every submission gets a personal review and a reply either way.</p>
`,
  },
];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug) || null;
}