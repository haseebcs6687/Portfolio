(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const links = p => `<div class="row"><a class="btn" href="${p.code}">View code</a>${p.live ? `<a class="btn line-btn" href="${p.live}">Live demo</a>` : ""}</div>`;
  const shot = p => `<img src="${p.img}" alt="${p.name} screenshot" width="1200" height="750">`;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const small = matchMedia("(max-width:860px)");

  /* ---- build ---- */
  const two = n => String(n).padStart(2, "0"), N = PROJECTS.length;
  $(".stack").innerHTML = PROJECTS.map((p, i) => `<article class="panel"><div class="face"><div class="info"><p class="no">${two(i + 1)} / ${two(N)}</p><h3>${p.name}</h3><p class="what">${p.what}</p><p class="text">${p.text}</p><p class="num"><b data-count>${p.num}</b> ${p.unit}</p><p class="tech">${p.tech}</p>${links(p)}</div><div class="shot">${shot(p)}</div></div></article>`).join("");
  const names = [["LangGraph", "FastAPI", "MCP", "Docker", "ChromaDB", "PostgreSQL"], ["RAG", "Prometheus", "Redis", "Gemini", "Grafana", "Ansible"]];
  const runs = $$(".run");
  runs.forEach((r, i) => { const once = names[i].map(n => `<span>${n}</span>`).join(""); r.innerHTML = once.repeat(3); });
  /* words, for the opening statement; a screen reader still gets whole sentences */
  const say = $(".say"), plain = say.textContent;
  (function split(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType !== 3) return split(n);
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const s = document.createElement("span"); s.className = "w"; s.textContent = t; f.append(s); });
      n.replaceWith(f);
    });
  })(say);
  say.innerHTML = `<span class="sr">${plain}</span><span aria-hidden="true">${say.innerHTML}</span>`;

  /* ---- numbers count up once, when they come into view ---- */
  const count = el => {
    const end = el.textContent, first = end.match(/[\d,.]+/); if (!first) return;
    const goal = parseFloat(first[0].replace(/,/g, "")), digits = (first[0].split(".")[1] || "").length, t0 = performance.now();
    el.style.minWidth = el.offsetWidth + "px"; el.style.display = "inline-block";
    (function step(now) {
      const k = clamp((now - t0) / 1100), v = goal * (1 - (1 - k) ** 3);
      el.textContent = k < 1 ? end.replace(first[0], v.toLocaleString("en", { minimumFractionDigits: digits, maximumFractionDigits: digits })) : end;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  };
  if (!calm) {
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); count(e.target); } }), { threshold: .8 });
    $$("[data-count]").forEach(el => seen.observe(el));
  }

  /* ---- everything that follows the scroll ---- */
  const words = $$(".say .w"), skills = $(".skills"), track = $(".track"), cards = $$(".track li"), nr = $(".count b"), bar = $(".bar"), night = $(".night"), exp = $(".exp"), ol = $(".journey ol"), years = $$(".journey li"), slabs = $$(".slab");
  const panels = $$(".panel"), faces = $$(".face"), shots = $$(".panel .shot"), stack = $(".stack"), hero = $(".hero"), band = $(".band");
  const navs = $$(".bar a:not(.who)"), targets = navs.map(a => $(a.getAttribute("href")));
  let far = 0, stacks = true, vh = innerHeight, ticking = 0;
  const measure = () => {
    vh = innerHeight;
    const pinned = !small.matches && !calm;
    far = pinned ? Math.max(0, track.scrollWidth - document.documentElement.clientWidth) : 0;
    stacks = getComputedStyle(panels[0]).position === "sticky";
    skills.style.height = pinned ? `calc(100svh + ${far * 1.15}px)` : "";
    if (!pinned) { track.style.transform = ""; cards.forEach(c => c.style.transform = ""); }
    update();
  };
  const update = () => {
    ticking = 0;
    const past = hero.getBoundingClientRect().bottom < 80;
    bar.classList.toggle("on", past); bar.inert = !past;
    let here = -1, low = -1e9; targets.forEach((t, i) => { const y = t.getBoundingClientRect().top; if (y < vh * .45 && y > low) { low = y; here = i; } });
    navs.forEach((a, i) => i === here ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    night.classList.toggle("dark", exp.getBoundingClientRect().top < vh * .6);
    if (calm) return;

    const r = say.getBoundingClientRect();
    if (r.bottom > -50 && r.top < vh) { const k = clamp((vh * .88 - r.top) / (r.height + vh * .3)) * (words.length + 5); words.forEach((w, i) => w.style.setProperty("--o", clamp((k - i) / 5))); }
    const b = band.getBoundingClientRect();
    if (b.bottom > 0 && b.top < vh) { const k = (vh - b.top) / (vh + b.height), third = i => runs[i].scrollWidth / 3; runs[0].style.transform = `translateX(${-k * third(0) * .9}px)`; runs[1].style.transform = `translateX(${(k * .9 - 1) * third(1)}px)`; }

    const s = skills.getBoundingClientRect();
    if (!small.matches && s.bottom > 0 && s.top < vh) {
      const k = far ? clamp(-s.top / (s.height - vh)) : 1, come = clamp(s.top / vh);
      track.style.transform = `translateX(${-k * far + come * 260}px)`; skills.style.setProperty("--p", k);
      nr.textContent = two(1 + Math.round(k * (cards.length - 1)));
      cards.forEach(c => { const x = c.offsetLeft - k * far + come * 260, t = clamp((x - innerWidth * .5) / (innerWidth * .6)); c.style.transform = `rotateY(${-t * 38}deg) translateY(${t * 40}px)`; });
    }
    /* each project tilts flat as it arrives, then steps back when the next one covers it */
    const top = stack.getBoundingClientRect().top;
    panels.forEach((p, i) => {
      const h = p.offsetHeight, y = stacks ? top + i * h : p.getBoundingClientRect().top, come = clamp(y / vh), gone = stacks && i < N - 1 ? clamp(-y / h) : 0;
      if (come >= 1 && y > vh * 1.2) return;
      faces[i].style.transform = gone ? `scale(${1 - gone * .09})` : ""; faces[i].style.opacity = 1 - gone * .6;
      const q = small.matches ? .4 : 1;
      shots[i].style.setProperty("--ry", `${(-6 - come * 34) * q}deg`); shots[i].style.setProperty("--rx", `${come * 16 * q}deg`); shots[i].style.setProperty("--ty", `${come * 90 * q}px`);
      p.style.background = gone ? "#000" : "";
    });
    const o = ol.getBoundingClientRect(); ol.style.setProperty("--p", clamp((vh * .7 - o.top) / o.height));
    years.forEach(y => { const e = y.getBoundingClientRect(); y.style.setProperty("--p", clamp((vh * .82 - e.top) / (vh * .42))); });
    slabs.forEach((e, i) => { const k = clamp((vh * (1.02 - i * .04) - exp.getBoundingClientRect().top) / (vh * .7)); e.style.transform = `translateY(${(1 - k) * -120}px) rotateX(${18 + (1 - k) * 50}deg) rotateZ(${-2 - (1 - k) * 6}deg)`; });
  };
  const kick = () => { ticking ||= requestAnimationFrame(update); };
  addEventListener("scroll", kick, { passive: true }); addEventListener("resize", measure); addEventListener("load", measure); document.fonts?.ready.then(measure); measure();
  /* a covered panel or card has to come forward when the keyboard reaches it */
  $(".stack").addEventListener("focusin", e => { const i = panels.indexOf(e.target.closest(".panel")); if (!calm && getComputedStyle(panels[i]).position === "sticky") scrollTo({ top: stack.getBoundingClientRect().top + scrollY + i * panels[i].offsetHeight, behavior: "instant" }); });


  /* ---- hero: the pointer is the lamp, shadows fall away from it ---- */
  const L = $(".lamp"), S = $(".me-shadow"), M = $(".me"), NS = $(".name-shadow"), NT = $(".name-top");
  let lx = .15, ly = .08, tx = lx, ty = ly, hr = 0;
  const light = () => {
    lx += (tx - lx) * .08; ly += (ty - ly) * .08;
    const narrow = innerWidth <= 860, dx = (narrow ? .5 : .62) - lx, dy = .45 - ly, base = narrow ? "translate(-50%,0)" : "translate(-50%,-50%)";
    L.style.transform = `translate(${lx * innerWidth}px,${ly * innerHeight}px)`;
    S.style.transform = `translateX(-50%) translate(${dx * (narrow ? 110 : 230)}px,${Math.max(-20, dy * 60)}px) scale(1.04)`;
    NS.style.transform = `${base} translate(${dx * 60}px,${dy * 60 + 6}px)`;
    NT.style.transform = `${base} translate(${dx * 8}px,0)`;
    M.style.transform = `translateX(-50%) translate(${-dx * 12}px,0)`;
    hr = Math.abs(tx - lx) + Math.abs(ty - ly) > .001 ? requestAnimationFrame(light) : 0;
  };
  light(); addEventListener("resize", () => hr ||= requestAnimationFrame(light));
  if (!calm) addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    tx = e.clientX / innerWidth; ty = e.clientY / innerHeight; hr ||= requestAnimationFrame(light);
      });

  /* ---- ask the gate: a small keyword matcher with an allowlist ---- */
  const status = $(".status"), sheet = $(".sheet"), q = $("#q");
  const tell = (t, c = "") => { status.textContent = t; status.className = "status " + c; };
  $(".chips").innerHTML = ["show edugen", "show kestrel", "experience", "read api keys"].map(t => `<button type="button">${t}</button>`).join("");
  const open = p => { sheet.innerHTML = `<button class="x" aria-label="Close">&times;</button>${shot(p)}<h2 style="margin-top:14px">${p.name}</h2><p>${p.text}</p>${links(p)}`; sheet.classList.add("on"); };
  const ask = async raw => {
    const t = raw.toLowerCase().trim(); if (!t) return q.focus();
    sheet.classList.remove("on"); tell("Checking your request"); await wait(calm ? 0 : 400);
    if (/key|password|secret|token|delete|drop table|hack/.test(t)) return tell("Denied. That tool is not on your allowlist.", "no");
    const p = PROJECTS.find(p => t.replace(/\s/g, "").includes(p.key) || t.includes(p.name.toLowerCase()));
    if (p) { tell(`Allowed. Here is ${p.name}.`, "ok"); return open(p); }
    if (/resume|\bcv\b/.test(t)) { tell("Allowed. Use the Resume button at the top.", "ok"); return $(".cv").focus(); }
    const to = /contact|email|hire|talk/.test(t) ? "#contact" : /project|work/.test(t) ? "#work" : /experience|intern|itu/.test(t) ? "#experience" : /skill|stack|education/.test(t) ? "#skills" : "";
    if (!to) return tell("Not on the allowlist. Try a project name, skills or contact.", "no");
    tell("Allowed. Taking you there.", "ok"); await wait(calm ? 0 : 450); $(to).scrollIntoView();
  };
  $(".ask form").onsubmit = e => { e.preventDefault(); ask(q.value); };
  $(".chips").onclick = e => { const b = e.target.closest("button"); if (b) { q.value = b.textContent; ask(b.textContent); } };
  sheet.onclick = e => { if (e.target.closest(".x")) { sheet.classList.remove("on"); q.focus(); } };
  addEventListener("keydown", e => { if (e.key === "Escape") sheet.classList.remove("on"); });
})();
