/* sclosr interactions. Vanilla JS, no dependencies. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const body = document.body;
  body.classList.add("sclosr-page");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Nav: scrolled state, hide on scroll down, mobile sheet ---------- */
  const nav = $(".nav");
  const burger = $(".burger");
  let lastY = scrollY;
  const prog = $(".prog");
  const onScroll = () => {
    const y = scrollY;
    if (nav) {
      nav.classList.toggle("scrolled", y > 24);
      nav.classList.toggle("hide", y > lastY + 6 && y > 400 && !body.classList.contains("menu-open"));
      if (y < lastY - 6) nav.classList.remove("hide");
    }
    lastY = y;
    if (prog) {
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
    scrub();
    pinUpdate();
  };
  if (burger) {
    burger.addEventListener("click", () => {
      const open = body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
      body.style.overflow = open ? "hidden" : "";
    });
    $$(".sheet a").forEach((a) => a.addEventListener("click", () => { body.classList.remove("menu-open"); body.style.overflow = ""; }));
  }

  /* ---------- Split headlines into masked words ---------- */
  function wrapWords(node, counter) {
    const frag = document.createDocumentFragment();
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const ln = document.createElement("span");
          ln.className = "ln";
          const s = document.createElement("span");
          s.style.setProperty("--i", counter.i++);
          s.textContent = part;
          ln.appendChild(s);
          frag.appendChild(ln);
        });
      } else if (n.nodeType === 1) {
        const c = n.cloneNode(false);
        c.appendChild(wrapWords(n, counter));
        frag.appendChild(c);
      }
    });
    return frag;
  }
  $$("[data-split]").forEach((el) => {
    const label = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", label);
    const frag = wrapWords(el, { i: 0 });
    el.textContent = "";
    el.appendChild(frag);
    $$(".ln", el).forEach((l) => l.setAttribute("aria-hidden", "true"));
    el.classList.add("split");
  });

  /* ---------- Reveal on scroll ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  $$("[data-reveal],.split").forEach((el) => revealIO.observe(el));

  /* ---------- Page theme follows the section in view ---------- */
  const themed = $$("section[data-theme]");
  if (themed.length) {
    body.dataset.theme = themed[0].dataset.theme;
    const themeIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) body.dataset.theme = e.target.dataset.theme; });
    }, { rootMargin: "-48% 0px -48% 0px" });
    themed.forEach((s) => themeIO.observe(s));
  }

  /* ---------- Scrubbed paragraph: words light up with scroll ---------- */
  const scrubEls = $$("[data-scrub]").map((el) => {
    const words = [];
    const walk = (node, isEm) => {
      const frag = document.createDocumentFragment();
      node.childNodes.forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w" + (isEm ? " em" : "");
            w.textContent = p;
            words.push(w);
            frag.appendChild(w);
          });
        } else if (n.nodeType === 1) {
          frag.appendChild(walk(n, n.tagName === "EM"));
        }
      });
      return frag;
    };
    const label = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", label);
    const f = walk(el, false);
    el.textContent = "";
    el.appendChild(f);
    return { el, words };
  });
  function scrub() {
    scrubEls.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      const p = clamp((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.25));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    });
  }

  /* ---------- Pinned process steps (desktop) ---------- */
  const pin = $(".pin");
  const steps = pin ? $$(".pin-step", pin) : [];
  const nums = pin ? $$(".pin-num span", pin) : [];
  const desktop = matchMedia("(min-width:861px)");
  function pinUpdate() {
    if (!pin || !desktop.matches) return;
    const r = pin.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - innerHeight));
    const idx = Math.min(steps.length - 1, Math.floor(p * steps.length));
    steps.forEach((s, i) => s.classList.toggle("on", i === idx));
    nums.forEach((s, i) => { s.classList.toggle("on", i === idx); s.classList.toggle("past", i < idx); });
    pin.style.setProperty("--p", p.toFixed(3));
  }

  /* ---------- Magnetic buttons + card spotlight + cursor glow ---------- */
  if (fine && !reduce) {
    $$(".btn").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--bx", (e.clientX - r.left - r.width / 2) * 0.22 + "px");
        b.style.setProperty("--by", (e.clientY - r.top - r.height / 2) * 0.3 + "px");
      });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--bx", "0px"); b.style.setProperty("--by", "0px"); });
    });
    const glow = document.createElement("div");
    glow.className = "glow";
    body.appendChild(glow);
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add("on"); }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.1; gy += (ty - gy) * 0.1;
      glow.style.transform = `translate(${gx}px,${gy}px)`;
      requestAnimationFrame(loop);
    })();
  }
  $$(".card").forEach((c) => c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }));

  /* ---------- Diagnostic tabs ---------- */
  const tabs = $$(".diag-tabs button");
  const panels = $$(".diag-body");
  tabs.forEach((t, i) => t.addEventListener("click", () => {
    tabs.forEach((x, j) => x.setAttribute("aria-selected", i === j));
    panels.forEach((p, j) => { p.hidden = i !== j; });
  }));

  /* ---------- Before / after message ---------- */
  const sw = $(".switch");
  if (sw) {
    const msg = $("#ba-msg"), verdict = $("#ba-verdict"), text = $("#ba-text");
    const data = {
      before: { m: msg.dataset.before, v: verdict.dataset.before, c: "bad" },
      after: { m: msg.dataset.after, v: verdict.dataset.after, c: "good" },
    };
    $$("button", sw).forEach((b) => b.addEventListener("click", () => {
      const v = b.dataset.v;
      sw.dataset.v = v;
      $$("button", sw).forEach((x) => x.setAttribute("aria-pressed", x === b));
      msg.textContent = data[v].m;
      msg.classList.remove("swap"); void msg.offsetWidth; msg.classList.add("swap");
      text.textContent = data[v].v;
      verdict.className = "verdict " + data[v].c;
    }));
  }

  /* ---------- Forms ---------- */
  $$("form[data-inquiry]").forEach((form) => {
    const wrap = form.closest(".form");
    const msg = $(".form-msg", wrap);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.className = "form-msg";
      const btn = $("button[type=submit]", form);
      const label = btn.firstChild.textContent;
      btn.disabled = true; btn.firstChild.textContent = "Sending";
      const data = Object.fromEntries(new FormData(form));
      data.page = location.pathname;
      try {
        const res = await fetch(window.SCLOSR_API || "/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "failed");
        wrap.classList.add("sent");
      } catch (err) {
        msg.textContent = err.message && err.message !== "failed" ? err.message : "That did not go through. Please try again in a moment.";
        msg.classList.add("err");
        btn.disabled = false; btn.firstChild.textContent = label;
      }
    });
  });

  /* ---------- Hero visual: leads fall through a funnel, some leak, the rest close ---------- */
  const cv = $("#funnel");
  if (cv) initFunnel(cv);

  function initFunnel(cv) {
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, running = true;
    const P = [];
    const COL = { lead: "238,242,234", leak: "244,147,79", won: "63,209,154" };
    const stages = [
      { y: 0.0, label: "Lead in" },
      { y: 0.27, label: "First call" },
      { y: 0.46, label: "Proposal" },
      { y: 0.64, label: "sclosr", gate: true },
      { y: 0.97, label: "Closed" },
    ];
    const gateY = () => H * 0.64;
    const hw = (y) => {
      const t = clamp(y / gateY());
      const top = W * 0.46, narrow = W * 0.14;
      if (y <= gateY()) return top - (top - narrow) * Math.pow(t, 0.85);
      return narrow * 0.78;
    };
    function resize() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    new ResizeObserver(resize).observe(cv);
    resize();

    let acc = 0, pulse = 0;
    function spawn() {
      const leaks = [0.27, 0.46, 0.58];
      const r = Math.random();
      // about 55% of warm leads leak before the gate, spread across the stages
      let leakAt = null;
      if (r < 0.55) leakAt = leaks[Math.floor(Math.random() * leaks.length)] + (Math.random() - 0.5) * 0.04;
      P.push({ u: (Math.random() * 2 - 1) * 0.9, y: -6, vy: 34 + Math.random() * 28, s: 2 + Math.random() * 2.2, leakAt, state: "lead", t: 0, vx: 0, x: 0, wob: Math.random() * 6.28 });
    }
    function step(dt) {
      acc += dt;
      const rate = W < 500 ? 0.17 : 0.12;
      while (acc > rate) { acc -= rate; if (P.length < 120) spawn(); }
      pulse = Math.max(0, pulse - dt * 1.6);
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        if (p.state === "lead" || p.state === "won") {
          p.y += p.vy * dt * (p.state === "won" ? 1.5 : 1);
          p.wob += dt * 2;
          const base = (hw(p.y) * p.u) + Math.sin(p.wob) * 3;
          p.x = W / 2 + base;
          if (p.state === "lead" && p.leakAt !== null && p.y > p.leakAt * H) {
            p.state = "leak"; p.vx = Math.sign(p.u || 1) * (50 + Math.random() * 40); p.t = 0; p.x0 = p.x;
          } else if (p.state === "lead" && p.y > gateY()) {
            p.state = "won"; p.u *= 0.35; pulse = 1;
          }
        } else if (p.state === "leak") {
          p.t += dt; p.x += p.vx * dt; p.vx *= 1 + dt * 0.8; p.y += p.vy * dt * 0.55;
        }
        if (p.y > H + 10 || p.t > 1.6 || p.x < -20 || p.x > W + 20) P.splice(i, 1);
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const gy = gateY();
      // funnel outline
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,.16)";
      ctx.beginPath();
      for (let y = 0; y <= gy; y += 6) ctx.lineTo(W / 2 - hw(y), y);
      ctx.lineTo(W / 2 - hw(gy), H);
      ctx.moveTo(W / 2 + hw(0), 0);
      for (let y = 6; y <= gy; y += 6) ctx.lineTo(W / 2 + hw(y), y);
      ctx.lineTo(W / 2 + hw(gy), H);
      ctx.stroke();
      // closed channel glow
      const g = ctx.createLinearGradient(0, gy, 0, H);
      g.addColorStop(0, `rgba(${COL.won},${0.16 + pulse * 0.2})`); g.addColorStop(1, "rgba(63,209,154,0)");
      ctx.fillStyle = g;
      ctx.fillRect(W / 2 - hw(gy), gy, hw(gy) * 2, H - gy);
      // gate ring
      ctx.strokeStyle = `rgba(244,147,79,${0.7 + pulse * 0.3})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(W / 2, gy, hw(gy) + 6 + pulse * 6, 7 + pulse * 3, 0, 0, 6.283); ctx.stroke();
      // stage labels
      ctx.font = `500 ${W < 400 ? 10 : 11}px Geist, sans-serif`;
      ctx.textBaseline = "middle";
      stages.forEach((s) => {
        const y = s.gate ? gy : Math.max(10, Math.min(H - 8, s.y * H));
        ctx.fillStyle = s.gate ? "rgba(244,147,79,1)" : "rgba(238,242,234,.5)";
        ctx.textAlign = "left";
        const lx = Math.max(2, W / 2 - hw(y) - 8);
        if (s.gate) { ctx.fillText(s.label.toUpperCase(), W / 2 + hw(gy) + 18, y); }
        else { ctx.fillText(s.label.toUpperCase(), 4, y); ctx.fillRect(4, y + 10, 16, 1); }
      });
      // particles
      P.forEach((p) => {
        let c = COL.lead, a = 0.85, r = p.s;
        if (p.state === "leak") { c = COL.leak; a = Math.max(0, 1 - p.t / 1.5); }
        if (p.state === "won") { c = COL.won; r = p.s + 0.8; }
        ctx.fillStyle = `rgba(${c},${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.283); ctx.fill();
        if (p.state === "won") { ctx.fillStyle = `rgba(${c},.18)`; ctx.beginPath(); ctx.arc(p.x, p.y, r * 3.2, 0, 6.283); ctx.fill(); }
      });
    }
    let last = performance.now();
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (running) { step(dt); draw(); }
      requestAnimationFrame(loop);
    }
    new IntersectionObserver(([e]) => { running = e.isIntersecting; last = performance.now(); }).observe(cv);
    if (reduce) { for (let i = 0; i < 400; i++) step(0.03); draw(); running = false; }
    else requestAnimationFrame(loop);
  }

  /* ---------- Boot ---------- */
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { scrub(); pinUpdate(); });
  onScroll();
  $$(".year").forEach((y) => (y.textContent = new Date().getFullYear()));
  document.fonts && document.fonts.ready.then(() => { scrub(); pinUpdate(); });
})();
