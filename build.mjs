// Static site generator for sclosr. Run: node build.mjs  ->  dist/
import { mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";

const arrow = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;
const btn = (label, href = "/contact/", cls = "btn-primary") => `<a class="btn ${cls}" href="${href}">${label}${arrow}</a>`;

const links = [
  ["/services/", "Services"],
  ["/process/", "Process"],
  ["/about/", "About"],
  ["/contact/", "Contact"],
];

const registry = [];
function layout({ title, desc, path, body, theme = "forest", lp = false }) {
  const navLinks = lp
    ? `<div class="nav-links"><a class="btn btn-primary" href="#apply">Explain your issue${arrow}</a></div>`
    : `<nav class="nav-links" aria-label="Main">${links.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ""}>${l}</a>`).join("")}<a class="btn btn-primary" href="/contact/">Explain your issue${arrow}</a></nav>
       <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>`;
  const sheet = lp ? "" : `<div class="sheet" aria-label="Menu">${links.map(([h, l]) => `<a class="big" href="${h}">${l}</a>`).join("")}<a class="btn btn-primary" href="/contact/">Explain your issue${arrow}</a></div>`;
  const footer = lp
    ? `<footer class="foot"><div class="wrap"><div class="foot-bar"><span>&copy; <span class="year">2026</span> sclosr</span><a href="/">See the full site</a></div></div></footer>`
    : `<footer class="foot"><div class="wrap">
        <div class="foot-top">
          <p class="tag">Closing is a skill. Borrow mine.</p>
          <nav aria-label="Footer"><div><b>Explore</b>${links.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</div><div><b>Start</b><a href="/contact/">Explain your issue</a><a href="/lp/">Leads not closing?</a></div></nav>
        </div>
        <div class="foot-word" aria-hidden="true">sclosr</div>
        <div class="foot-bar"><span>&copy; <span class="year">2026</span> sclosr. All rights reserved.</span><span>Built for people who sell.</span></div>
      </div></footer>`;
  const header = `<header class="nav"><div class="wrap"><a class="logo" href="/" aria-label="sclosr home">sclosr<i></i></a>${navLinks}</div></header>`;
  registry.push({ title, path, header, sheet, body, footer });
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0c1f17">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary">
${lp ? '<meta name="robots" content="noindex">' : ""}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/schibsted.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
</head>
<body data-theme="${theme}">
<a class="skip" href="#main">Skip to content</a>
<div class="prog" aria-hidden="true"></div>
<header class="nav"><div class="wrap"><a class="logo" href="/" aria-label="sclosr home">sclosr<i></i></a>${navLinks}</div></header>
${sheet}
<main id="main">${body}</main>
${footer}
<script src="/assets/main.js" defer></script>
</body>
</html>`;
}

const orbs = `<div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>`;
const cta = (theme, h, extra = "") => `<section class="sec cta" data-theme="${theme}"><div class="big-ring" aria-hidden="true"></div><div class="wrap"><h2 class="h-lg" data-split>${h}</h2>${extra}<div data-reveal>${btn("Explain your issue")}</div></div></section>`;

/* ---------------- HOME ---------------- */
const objections = ["Let me think about it.", "Send me a proposal.", "Now isn't the right time.", "We'll circle back.", "Can you do a discount?", "I need to ask my partner.", "Just email me the details.", "We're talking to a few other people."];
const mqRow = (arr) => [...arr, ...arr].map((t) => `<span>${t}</span>`).join("");

const diag = [
  ["Before the first call", "Leads cool off before you ever speak.", "Slow or generic first replies tell a buyer they are one of many. I rework your opening message and set a response rhythm that earns the call.", "Rewrite the first touch and tighten your speed to reply."],
  ["After the first call", "The call felt great. Nothing followed.", "Friendly chats without real discovery leave the buyer with no reason to move. I sharpen the questions that reveal what the problem is costing them.", "Rebuild discovery and lock a next step before the call ends."],
  ["After the proposal", "Proposals get opened, then ghosted.", "A proposal sent before the buyer is convinced is just a PDF. I fix what happens before it lands and how it gets presented.", "Present it live instead of sending it cold."],
  ["At the price", "Price becomes the whole conversation.", "When value is vague, cost is all that is left to discuss. I help you frame your number so it holds without a discount.", "Anchor on value first, then defend the number calmly."],
  ["At the final yes", "Everyone agrees. Nobody signs.", "Usually there is a hidden decision maker or a missing next step. I help you find both and close the loop.", "Map who actually signs, then book the signature instead of another catch up."],
];

const home = layout({
  title: "sclosr | Sales closing, done with you",
  desc: "sclosr joins your sales process and helps you close the leads you already have. One person, no handoffs, real conversations.",
  path: "/",
  body: `
<section class="hero" data-theme="forest">${orbs}
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <span class="eyebrow" data-reveal>Sales closing, done with you</span>
        <h1 class="h-xl" data-split>Warm leads. Cold outcomes. <em>Let's fix that.</em></h1>
        <p class="lead" data-reveal style="--d:.25s">I step into your sales process and help you close the deals you already paid to find. Personally, not through a team of juniors.</p>
        <div class="btn-row" data-reveal style="--d:.35s">${btn("Explain your issue")}${btn("See how it works", "/process/", "btn-ghost")}</div>
      </div>
      <div class="hero-viz" data-reveal style="--d:.3s" role="img" aria-label="Animation of leads moving through a funnel. Some drop out along the way, the rest pass through sclosr and close."><canvas id="funnel"></canvas></div>
    </div>
    <div class="facts" data-reveal>
      <div><b>1</b><span>closer on your deals</span></div>
      <div><b>0</b><span>handoffs or middlemen</span></div>
      <div><b>Live</b><span>work inside real conversations</span></div>
    </div>
  </div>
</section>

<section class="marquee-s" data-theme="forest"><div class="marquee" aria-label="Things buyers say when a deal stalls"><div class="mq-row">${mqRow(objections)}</div><div class="mq-row">${mqRow([...objections].reverse())}</div></div></section>

<section class="sec" data-theme="ink"><div class="wrap">
  <span class="eyebrow">The quiet part</span>
  <p class="scrub" data-scrub>You paid for the ad, the intro call and the follow up. Then the lead went quiet. That is not a lead problem. It is a <em>closing</em> problem, and closing can be learned, fixed and, honestly, enjoyed.</p>
</div></section>

<section class="sec" data-theme="maroon"><div class="wrap">
  <div class="head">
    <div><span class="eyebrow" data-reveal>Quick diagnosis</span><h2 class="h-lg" data-split>Where does your pipeline <em>go quiet?</em></h2></div>
    <p class="lead" data-reveal>Pick the moment your deals stall. I'll show you what is usually behind it.</p>
  </div>
  <div class="diag" data-reveal>
    <div class="diag-tabs" role="tablist" aria-label="Where deals stall">
      ${diag.map((d, i) => `<button role="tab" aria-selected="${i === 0}"><span>${d[0]}</span><small>0${i + 1}</small></button>`).join("")}
    </div>
    <div class="diag-panel">
      ${diag.map((d, i) => `<div class="diag-body" role="tabpanel"${i ? " hidden" : ""}><div><span class="tag">Leak 0${i + 1}</span><h3>${d[1]}</h3><p>${d[2]}</p></div><div class="fix"><span class="tag">My move</span><p>${d[3]}</p></div></div>`).join("")}
    </div>
  </div>
  <div style="margin-top:44px" data-reveal>${btn("Not sure which one? Tell me what you see", "/contact/", "btn-ghost")}</div>
</div></section>

<section class="sec" data-theme="navy"><div class="wrap">
  <span class="eyebrow" data-reveal>What changes</span>
  <h2 class="h-lg" data-split style="margin-bottom:clamp(40px,6vw,80px)">Less chasing. <em>More signing.</em></h2>
  <div class="outs" data-reveal>
    <article><span class="big">01</span><h3>Deals that finish</h3><p>Stalled conversations get a clear path to a yes or a clean no.</p></article>
    <article><span class="big">02</span><h3>Calls with a point</h3><p>Every conversation ends with a next step someone actually agreed to.</p></article>
    <article><span class="big">03</span><h3>Time back</h3><p>You stop babysitting dead leads and spend hours on the live ones.</p></article>
  </div>
</div></section>

<section class="sec" data-theme="olive"><div class="wrap">
  <div class="head">
    <div><span class="eyebrow" data-reveal>Built for</span><h2 class="h-lg" data-split>People who sell <em>something real.</em></h2></div>
    <p class="lead" data-reveal>If a human has to say yes before money moves, this is for you.</p>
  </div>
  <div class="chips" data-reveal><span>Founders</span><span>Agencies</span><span>Consultants</span><span>B2B startups</span><span>Service businesses</span><span>Small sales teams</span><span>Freelancers with big quotes</span><span>Coaches</span></div>
</div></section>

${cta("ember", "Your next close is probably <em>already in your inbox.</em>")}
`,
});

/* ---------------- SERVICES ---------------- */
const svc = [
  ["Live call support", "I join your calls, quietly or not, and step in when a deal needs a closer. Afterward you get notes you can actually use."],
  ["Deal reviews", "We go through your open deals one by one. Which are real, which are polite maybes, and what to do about each."],
  ["Follow up systems", "Sequences and cadences that sound like a person wrote them, because one did."],
  ["Objection playbooks", "Price, timing, \"let me think\". Answers written in your voice and tested on your own leads."],
  ["Proposal and pricing", "How you present, how you frame the number, and how you hold it without flinching."],
  ["Pipeline audit", "A full read of your funnel from first touch to signature, ending in a ranked list of where money leaks."],
];
const services = layout({
  title: "Services | sclosr",
  desc: "Live call support, deal reviews, follow up systems, objection playbooks, pricing help and pipeline audits. All inside your real sales process.",
  path: "/services/",
  theme: "forest",
  body: `
<section class="page-hero" data-theme="forest">${orbs}<div class="wrap">
  <span class="eyebrow" data-reveal>Services</span>
  <h1 class="h-xl" data-split>Six ways I get inside your <em>sales process.</em></h1>
  <p class="lead" data-reveal>Pick one, stack a few, or just describe the mess and I'll point at the right starting place.</p>
</div></section>

<section class="sec" data-theme="ink" style="padding-top:0"><div class="wrap">
  <div class="head"><h2 class="h-lg" data-split>Hands on, <em>not hands off.</em></h2><p class="lead" data-reveal>Everything below happens inside your real deals. No slide decks about pipelines.</p></div>
  <div class="grid-3">${svc.map((s, i) => `<article class="card" data-reveal style="--d:${(i % 3) * 0.08}s"><span class="num">0${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join("")}</div>
</div></section>

<section class="sec" data-theme="paper"><div class="wrap">
  <div class="head"><div><span class="eyebrow">Engagement</span><h2 class="h-lg" data-split>Three ways to <em>work together.</em></h2></div><p class="lead" data-reveal>Every engagement is scoped to your pipeline, your deal size and how deep you want me in.</p></div>
  <div class="fmt">
    <article class="card" data-reveal><span class="num">Sprint</span><h3>A focused stretch</h3><p>A defined window to audit, patch and prove the fixes on live leads.</p><div class="best"><b>Best when</b>You know something is broken and want it found fast.</div></article>
    <article class="card" data-reveal style="--d:.08s"><span class="num">Embedded</span><h3>Inside your week</h3><p>I sit in your process on an ongoing basis and join the deals that matter.</p><div class="best"><b>Best when</b>Leads arrive steadily and you want a closer on call.</div></article>
    <article class="card" data-reveal style="--d:.16s"><span class="num">Single deal</span><h3>One big one</h3><p>A single high value opportunity gets a dedicated closer from first call to signature.</p><div class="best"><b>Best when</b>One contract could change your quarter.</div></article>
  </div>
</div></section>

${cta("violet", "Not sure what fits? <em>Describe the mess.</em>")}
`,
});

/* ---------------- PROCESS ---------------- */
const proc = [
  ["You explain the mess", "A short conversation. You tell me what is stuck and I ask the annoying but useful questions."],
  ["I read your pipeline", "I look at your leads, your messages and your offer. Patterns show up faster than you would think."],
  ["I join live deals", "I step into real conversations with real stakes. No role play, no mock calls."],
  ["We patch the leaks", "Scripts, follow ups and habits get rewritten exactly where they were failing."],
  ["I step back", "As your team gets sharper, I pull away. The goal is not to need me forever."],
];
const process = layout({
  title: "Process | sclosr",
  desc: "Five clear steps from stuck to signed. How sclosr joins your pipeline, works live deals and hands the skill back to you.",
  path: "/process/",
  theme: "navy",
  body: `
<section class="page-hero" data-theme="navy">${orbs}<div class="wrap">
  <span class="eyebrow" data-reveal>Process</span>
  <h1 class="h-xl" data-split>Five steps from <em>stuck to signed.</em></h1>
  <p class="lead" data-reveal>No mystery method. Just a sensible order of operations.</p>
</div></section>

<section class="pin" data-theme="violet" style="--n:${proc.length}">
  <div class="pin-in wrap">
    <div class="pin-num" aria-hidden="true">${proc.map((_, i) => `<span class="${i === 0 ? "on" : ""}">${i + 1}</span>`).join("")}</div>
    <div class="pin-steps">${proc.map((p, i) => `<div class="pin-step${i === 0 ? " on" : ""}" data-n="STEP 0${i + 1}"><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("")}</div>
    <div class="rail" aria-hidden="true"><i></i></div>
  </div>
</section>

<section class="sec" data-theme="paper"><div class="wrap about-grid">
  <div class="sticky"><span class="eyebrow">Your side</span><h2 class="h-lg" data-split>Bring <em>three things.</em></h2></div>
  <div>
    <ul class="ticks" style="margin-top:0;gap:0">
      <li style="padding:28px 0;border-bottom:1px solid var(--line);font:650 clamp(1.3rem,2.4vw,2rem)/1.2 var(--f-display);letter-spacing:-.03em" data-reveal>A list of your live deals</li>
      <li style="padding:28px 0;border-bottom:1px solid var(--line);font:650 clamp(1.3rem,2.4vw,2rem)/1.2 var(--f-display);letter-spacing:-.03em" data-reveal>Access to your inbox, CRM or a plain spreadsheet</li>
      <li style="padding:28px 0;border-bottom:1px solid var(--line);font:650 clamp(1.3rem,2.4vw,2rem)/1.2 var(--f-display);letter-spacing:-.03em" data-reveal>Thirty honest minutes about what is going wrong</li>
    </ul>
    <p class="muted" style="margin-top:28px" data-reveal>That is the whole shopping list. I bring the rest.</p>
  </div>
</div></section>

${cta("maroon", "Ready to <em>start at step one?</em>")}
`,
});

/* ---------------- ABOUT ---------------- */
const about = layout({
  title: "About | sclosr",
  desc: "sclosr is one person, on purpose. Meet the closer who joins your sales process and the beliefs behind how it works.",
  path: "/about/",
  theme: "olive",
  body: `
<section class="page-hero" data-theme="olive">${orbs}<div class="wrap">
  <span class="eyebrow" data-reveal>About</span>
  <h1 class="h-xl" data-split>One person. <em>On purpose.</em></h1>
  <p class="lead" data-reveal>sclosr is small by design. When you work with sclosr, you work with me. No strangers with a template, no ticket queue.</p>
</div></section>

<section class="sec" data-theme="paper"><div class="wrap about-grid">
  <div class="sticky"><span class="eyebrow">Why this exists</span><h2 class="h-lg" data-split>I like the moment <em>a deal turns.</em></h2></div>
  <div>
    <p class="h-md" style="font-weight:600;margin-bottom:28px" data-reveal>The silence breaks. The buyer relaxes. The next step suddenly feels obvious.</p>
    <p class="muted" data-reveal>That moment is the best part of selling, and most businesses never get to make it happen on purpose.</p>
    <p class="muted" data-reveal>I started sclosr to be in that moment more often, on your side of the table. I join your process, work your leads next to you and make sure good conversations actually finish.</p>
  </div>
</div></section>

<section class="sec" data-theme="ink"><div class="wrap about-grid">
  <div class="sticky"><span class="eyebrow">How I think</span><h2 class="h-lg" data-split>Three <em>convictions.</em></h2></div>
  <div>
    <div class="belief" data-reveal><h3>Closing is clarity, not pressure.</h3><p>Buyers do not resist a clear next step. They resist confusion. I help you clear the fog instead of pushing harder.</p></div>
    <div class="belief" data-reveal><h3>Most deals are lost earlier than you think.</h3><p>The no you heard at the price was often decided three messages ago. So we look upstream.</p></div>
    <div class="belief" data-reveal><h3>Good selling sounds like helping.</h3><p>If your offer solves a real problem, selling it is a service. I help you say so in plain words.</p></div>
  </div>
</div></section>

<section class="sec" data-theme="navy"><div class="wrap">
  <div class="head"><h2 class="h-lg" data-split>Fit check, <em>in both directions.</em></h2><p class="lead" data-reveal>Better to find out now than three weeks in.</p></div>
  <div class="split2">
    <div class="card" data-reveal><h3>Good fit</h3><ul class="ticks"><li>You already have leads or inbound interest</li><li>You are open to changing how you sell</li><li>You want a closer, not a lecture</li></ul></div>
    <div class="card" data-reveal style="--d:.1s"><h3>Not a fit</h3><ul class="ticks no"><li>You have no leads yet and need lead generation</li><li>You expect guaranteed results with zero effort</li><li>You want someone to vanish with your leads and report back later</li></ul></div>
  </div>
</div></section>

${cta("forest", "Let's see if <em>we're a fit.</em>")}
`,
});

/* ---------------- CONTACT ---------------- */
const stageOpts = ["Before the first call", "After the first call", "After the proposal", "At the price", "At the final yes", "Not sure yet"];
const faq = [
  ["Do you replace my sales team?", "No. I work alongside them, join live conversations and leave your team stronger than I found it."],
  ["Do I need a CRM?", "No. A spreadsheet and an inbox are enough to start."],
  ["Do you guarantee results?", "No, and be wary of anyone who does. What I promise is honest effort, plain talk and a clear plan."],
  ["How is pricing handled?", "We scope it on a call, based on how many deals you have and how much involvement you want."],
  ["Will my leads know you are an outsider?", "That is your call. I can join as part of your team or openly as an advisor."],
];
const contact = layout({
  title: "Contact | sclosr",
  desc: "Explain where your leads stall. A real person reads every message and replies with a straight answer.",
  path: "/contact/",
  theme: "ink",
  body: `
<section class="page-hero" data-theme="ink" style="padding-bottom:clamp(40px,6vw,80px)">${orbs}<div class="wrap">
  <span class="eyebrow" data-reveal>Contact</span>
  <h1 class="h-xl" data-split>Explain your issue. <em>I'll read every word.</em></h1>
  <p class="lead" data-reveal>Skip the polished pitch. Tell me where your leads stall and what you have already tried.</p>
</div></section>

<section class="sec" data-theme="ink" style="padding-top:0"><div class="wrap contact-grid">
  <div class="form" data-reveal>
    <form data-inquiry novalidate>
      <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Jane Doe"></label>
      <label class="fld"><span>Email or WhatsApp</span><input name="contact" autocomplete="email" required placeholder="you@company.com or +1 555 0100"></label>
      <label class="fld"><span>Where do deals stall?</span><select name="stage">${stageOpts.map((o) => `<option>${o}</option>`).join("")}</select></label>
      <label class="fld"><span>Roughly how many leads a month?</span><select name="volume"><option>Under 20</option><option>20 to 100</option><option>100 or more</option><option>No idea yet</option></select></label>
      <label class="fld"><span>What's going on?</span><textarea name="issue" required placeholder="We get plenty of interest, then people go quiet after the proposal..."></textarea></label>
      <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn btn-primary" type="submit">Send it over${arrow}</button>
      <div class="form-msg" role="alert"></div>
      <p class="fine">No newsletters. No spam. Just a reply.</p>
    </form>
    <div class="done"><div class="check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3>Got it.</h3><p class="sub">Your message is with me now. Expect a reply from a human, not an autoresponder.</p></div>
  </div>
  <div data-reveal style="--d:.1s">
    <span class="eyebrow">What happens next</span>
    <ol class="steps-mini">
      <li><b>01</b><div><h4>I read it myself</h4><p>No inbox triage and no bots.</p></div></li>
      <li><b>02</b><div><h4>You get a straight answer</h4><p>A few sharp questions, a call invite or an honest "not for me".</p></div></li>
      <li><b>03</b><div><h4>We look at real deals</h4><p>If it fits, we start with your actual pipeline, not theory.</p></div></li>
    </ol>
  </div>
</div></section>

<section class="sec" data-theme="violet"><div class="wrap about-grid">
  <div class="sticky"><span class="eyebrow">FAQ</span><h2 class="h-lg" data-split>Questions people <em>ask first.</em></h2></div>
  <div data-reveal>${faq.map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div>
</div></section>
`,
});

/* ---------------- LANDING PAGE (ads) ---------------- */
const lpForm = (id, h, sub) => `<div class="form" ${id ? `id="${id}"` : ""}>
  <form data-inquiry novalidate>
    <h2>${h}</h2><p class="sub">${sub}</p>
    <input type="hidden" name="source" value="landing">
    <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Jane Doe"></label>
    <label class="fld"><span>Email or WhatsApp</span><input name="contact" autocomplete="email" required placeholder="you@company.com or +1 555 0100"></label>
    <label class="fld"><span>What's not closing?</span><textarea name="issue" required placeholder="Leads say they love it, then disappear..."></textarea></label>
    <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn btn-primary" type="submit">Send it over${arrow}</button>
    <div class="form-msg" role="alert"></div>
    <p class="fine">Your details stay with me.</p>
  </form>
  <div class="done"><div class="check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3>Received.</h3><p class="sub">I'll read it and reply personally. Keep an eye on your inbox.</p></div>
</div>`;

const lp = layout({
  title: "Leads not closing? We'll do that. | sclosr",
  desc: "I join your sales process and help you close the leads you already have. Explain your issue and get a personal reply.",
  path: "/lp/",
  theme: "forest",
  lp: true,
  body: `
<section class="lp-hero" data-theme="forest">${orbs}
  <div class="wrap lp-grid">
    <div>
      <div class="ticker" data-reveal><i></i>Now taking on new clients</div>
      <h1 data-split>Leads not getting closed? <em>We'll do that.</em></h1>
      <p class="lead" data-reveal style="--d:.2s">I join your sales process and work your leads alongside you. Explain your issue and I'll tell you what is going wrong.</p>
      <div class="facts" data-reveal style="--d:.3s;margin-top:36px"><div><b>1</b><span>person, start to finish</span></div><div><b>0</b><span>junior handoffs</span></div></div>
    </div>
    <div data-reveal style="--d:.25s">${lpForm("apply", "Explain your issue", "Two minutes. A real reply.")}</div>
  </div>
</section>

<section class="sec" data-theme="maroon"><div class="wrap">
  <div class="head"><div><span class="eyebrow" data-reveal>Sound familiar?</span><h2 class="h-lg" data-split>You've lived <em>at least one</em> of these.</h2></div></div>
  <div class="signs">
    ${["The call went brilliantly. Then silence.", "They asked for a proposal and vanished.", "They love it, but need to check with someone.", "You keep cutting your price just to get a yes."].map((t, i) => `<div class="card sign" data-reveal style="--d:${(i % 2) * 0.1}s"><small>0${i + 1}</small><span>${t}</span></div>`).join("")}
  </div>
</div></section>

<section class="sec" data-theme="ink"><div class="wrap">
  <div class="head"><div><span class="eyebrow" data-reveal>The fix</span><h2 class="h-lg" data-split>Here's what changes <em>once I'm in.</em></h2></div></div>
  <div class="beats">
    <div class="beat" data-reveal><span>01</span><h3>I study your deals</h3><p>I read your threads and sit in on calls to find the exact point where momentum dies.</p></div>
    <div class="beat" data-reveal><span>02</span><h3>I step in where it counts</h3><p>On the calls and messages that decide the outcome, I'm the one in the room.</p></div>
    <div class="beat" data-reveal><span>03</span><h3>We make it repeatable</h3><p>Whatever worked becomes your standard way of selling, not a lucky streak.</p></div>
  </div>
</div></section>

<section class="sec" data-theme="navy"><div class="wrap ba">
  <div>
    <span class="eyebrow" data-reveal>Same lead, different message</span>
    <h2 class="h-lg" data-split>Small rewrite. <em>Big difference.</em></h2>
    <p class="lead" data-reveal style="margin-top:22px">Most stalled deals don't need more follow up. They need better follow up.</p>
    <div class="switch" data-v="before" data-reveal><i></i><button data-v="before" aria-pressed="true">Before</button><button data-v="after" aria-pressed="false">After</button></div>
  </div>
  <div class="phone" data-reveal style="--d:.15s">
    <div class="bar"><span>Priya, Northline</span><span>Tuesday</span></div>
    <div class="bubble them">Sounds interesting. Let me think about it and get back to you.</div>
    <div class="bubble me" id="ba-msg" data-before="Hi! Just checking in to see if you had any thoughts on our proposal." data-after="You said the Q1 launch is the hard deadline. If we start by the 15th, you make it. Want me to hold a slot while you check with your partner?">Hi! Just checking in to see if you had any thoughts on our proposal.</div>
    <div class="verdict bad" id="ba-verdict" data-before="Easy to ignore" data-after="Specific, useful, hard to ignore"><i></i><span id="ba-text">Easy to ignore</span></div>
  </div>
</div></section>

<section class="sec" data-theme="olive"><div class="wrap lp-grid">
  <div>
    <span class="eyebrow" data-reveal>Your move</span>
    <h2 class="h-lg" data-split>Let's get those leads <em>over the line.</em></h2>
    <p class="lead" data-reveal style="margin-top:22px">Describe the stall in your own words. The messier, the better.</p>
  </div>
  <div data-reveal>${lpForm("", "Start here", "Tell me what's stuck.")}</div>
</div></section>
`,
});

/* ---------------- WRITE ---------------- */
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("assets", "dist/assets", { recursive: true });
const write = (p, c) => { mkdirSync(`dist${p}`, { recursive: true }); writeFileSync(`dist${p}index.html`, c); };
write("/", home); write("/services/", services); write("/process/", process); write("/about/", about); write("/contact/", contact); write("/lp/", lp);
writeFileSync("dist/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0c1f17"/><text x="30" y="46" font-family="Arial,sans-serif" font-weight="800" font-size="44" text-anchor="middle" fill="#eef2ea">s</text><circle cx="49" cy="43" r="5" fill="#d9631e"/></svg>`);
writeFileSync("dist/robots.txt", "User-agent: *\nAllow: /\nDisallow: /lp/\n");
console.log("built 6 pages");

/* ---------------- ELEMENTOR TEMPLATES ----------------
   SITE_URL = where style.css, main.js and fonts are served from (your Vercel URL, or a folder on your WordPress host).
   Usage: SITE_URL=https://your-project.vercel.app node build.mjs */
const BASE = (globalThis.process.env.SITE_URL || "https://YOUR-VERCEL-URL.vercel.app").replace(/\/$/, "");
const hex = (seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7); };
const zero = { unit: "px", top: "0", right: "0", bottom: "0", left: "0", isLinked: true };
const widget = (seed, html) => ({ id: hex(seed), elType: "widget", widgetType: "html", settings: { html }, elements: [] });
rmSync("elementor", { recursive: true, force: true }); // generated only; docs live in ELEMENTOR.md
mkdirSync("elementor", { recursive: true });
const names = { "/": "home", "/services/": "services", "/process/": "process", "/about/": "about", "/contact/": "contact", "/lp/": "landing" };
for (const pg of registry) {
  const slug = names[pg.path];
  const sections = pg.body.split(/(?=<section )/).map((x) => x.trim()).filter(Boolean);
  sections[0] = sections[0].replace("<section ", '<section id="main" ');
  const head = `<link rel="stylesheet" href="${BASE}/assets/style.css">\n<link rel="stylesheet" href="${BASE}/assets/wp-overrides.css">\n<div class="prog" aria-hidden="true"></div>\n${pg.header}\n${pg.sheet}`;
  const foot = `${pg.footer}\n<script>window.SCLOSR_API="${BASE}/api/inquiry";</script>\n<script src="${BASE}/assets/main.js" defer></script>`;
  const parts = [["head", head], ...sections.map((h, i) => [`s${i}`, h]), ["foot", foot]];
  const tpl = {
    version: "0.4",
    title: `sclosr ${slug}`,
    type: "page",
    content: [{
      id: hex("root" + slug), elType: "container", isInner: false,
      settings: { content_width: "full", flex_direction: "column", flex_gap: { unit: "px", column: "0", row: "0", isLinked: true }, padding: zero, margin: zero, css_classes: "sclosr-root" },
      elements: parts.map(([k, h]) => widget(slug + k, h)),
    }],
    page_settings: { template: "elementor_canvas", hide_title: "yes", post_title: pg.title.replace(/"/g, "") },
  };
  writeFileSync(`elementor/sclosr-${slug}.json`, JSON.stringify(tpl, null, 1));
}
console.log("elementor templates written for", BASE);
