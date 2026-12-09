/* Data Science portfolio — interactions */
(() => {
  const D = window.DS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const ytId = (u) => {
    if (!u) return "";
    const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : "";
  };
  const hours = (m) => { const h = Math.floor(m / 60), r = m % 60; return (h ? h + " h" : "") + (h && r ? " " : "") + (r ? r + " min" : ""); };
  const toast = (t) => { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200); };

  /* ---------- intro ---------- */
  requestAnimationFrame(() => document.body.classList.add("loaded"));

  /* ---------- theme ---------- */
  $("#theme").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    if (dark) document.documentElement.dataset.theme = "dark"; else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("ds-theme", dark ? "dark" : "light"); } catch (e) {}
  });

  /* ---------- menu ---------- */
  const nav = $("#nav"), burger = $("#burger");
  burger.addEventListener("click", () => {
    const o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o); burger.textContent = o ? "CLOSE" : "MENU";
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); burger.textContent = "MENU"; burger.setAttribute("aria-expanded", false); }));

  /* ---------- cursor ---------- */
  const cur = $("#cursor");
  if (matchMedia("(pointer:fine)").matches && !reduce) {
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.left = cx + "px"; cur.style.top = cy + "px"; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor],a,button,.crow");
      cur.className = "cursor";
      cur.textContent = "";
      if (!t) return;
      const lab = t.dataset.cursor;
      if (lab) { cur.classList.add("label"); cur.textContent = lab.toUpperCase(); }
      else cur.classList.add("big");
    });
  }

  /* ---------- scroll: bar, progress, timecode, active nav ---------- */
  const bar = $("#bar"), prog = $("#progress"), tc = $("#tc");
  const secs = $$("main section[id]");
  const navA = $$("#nav a");
  const pad = (n) => String(n).padStart(2, "0");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    prog.style.transform = `scaleX(${p})`;
    bar.classList.toggle("solid", scrollY > 30);
    const f = Math.round(p * 25 * 60 * 3); // 3 minutes "sequence"
    if (tc) tc.textContent = `00:${pad(Math.floor(f / 1500))}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`;
    let on = "";
    secs.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) on = s.id; });
    navA.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + on));
    taskFill();
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- reveal + counters + scramble ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  const observeReveal = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));

  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, sup = el.querySelector("sup");
    const t0 = performance.now(), dur = reduce ? 1 : 1400;
    (function tick(t) {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      el.firstChild.nodeValue = v;
      if (sup && !el.contains(sup)) el.appendChild(sup);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
    cio.unobserve(el);
  }), { threshold: 0.5 });
  $$("[data-count]").forEach((el) => cio.observe(el));

  const GLYPH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&";
  const sio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting || reduce) return;
    sio.unobserve(e.target);
    const nodes = [];
    (function walk(n) { n.childNodes.forEach((c) => (c.nodeType === 3 ? nodes.push(c) : walk(c))); })(e.target);
    nodes.forEach((n) => {
      const final = n.nodeValue; let f = 0;
      const id = setInterval(() => {
        f++;
        n.nodeValue = final.split("").map((ch, i) => (ch === " " || i < f / 1.6 ? ch : GLYPH[(Math.random() * GLYPH.length) | 0])).join("");
        if (f / 1.6 >= final.length) { n.nodeValue = final; clearInterval(id); }
      }, 32);
    });
  }), { threshold: 0.6 });
  $$(".scramble").forEach((el) => sio.observe(el));

  /* ---------- copy ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => toast("Copied: " + b.dataset.copy), () => toast(b.dataset.copy));
  });

  /* ---------- intro video ---------- */
  (function () {
    const box = $("#introVideo"), id = ytId(D.person.introVideo);
    if (id) {
      box.innerHTML = `<div class="poster"><span class="mono">Intro video</span><span class="big">Who is<br>Seyran?</span><span class="playb"></span></div>`;
      box.addEventListener("click", () => { box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Intro video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; }, { once: true });
    } else {
      // animated intro: "who is Seyran" in 6 scenes, like a short motion piece
      const S = [
        { k: "Hello", t: "I'm Seyran<br>Gurbanov", s: "Seiran Abdullah · Riga, Latvia" },
        { k: "Profession", t: "Graphic &amp;<br>Motion Designer", s: "10 years · branding, social media, 2D animation" },
        { k: "Video", t: "Video Editor<br>&amp; Colorist", s: "Premiere Pro · After Effects · DaVinci Resolve" },
        { k: "Education", t: "MSc Computer<br>Systems", s: "Riga Nordic University · BSc Computer Engineering" },
        { k: "Data &amp; AI", t: "11 IBM<br>certificates", s: "4 live AI prototypes · Python · AI agents" },
        { k: "Goal", t: "Creative<br>Technologist", s: "I build AI tools for creative teams" }
      ];
      box.innerHTML = `<div class="intro" aria-label="Animated introduction of Seyran Gurbanov">
        <div class="ibg"><i></i><i></i><i></i></div>
        <div class="ihead mono"><span>INTRO · ANIMATION</span><span class="itc">00:00:00</span></div>
        <div class="iscenes">${S.map((x, i) => `<div class="isc" data-i="${i}"><span class="mono ik">${String(i + 1).padStart(2, "0")} · ${x.k}</span><b>${x.t}</b><span class="is">${x.s}</span></div>`).join("")}</div>
        <div class="ibar">${S.map(() => "<span><i></i></span>").join("")}</div>
        <button class="iplay" aria-label="Pause animation">❚❚</button></div>`;
      const sc = $$(".isc", box), bars = $$(".ibar i", box), tcd = $(".itc", box), btn = $(".iplay", box);
      const DUR = 3200; let i = 0, t0 = performance.now(), paused = false, pausedAt = 0;
      const show = (n) => { sc.forEach((e, k) => e.classList.toggle("on", k === n)); bars.forEach((b, k) => { b.style.width = k < n ? "100%" : "0%"; }); };
      show(0);
      (function tick(now) {
        if (!paused) {
          const el = now - t0, k = Math.min(1, el / DUR);
          bars[i].style.width = k * 100 + "%";
          const total = (i * DUR + el) / 1000;
          tcd.textContent = `00:${String(Math.floor(total / 60)).padStart(2, "0")}:${String(Math.floor(total % 60)).padStart(2, "0")}`;
          if (k >= 1) { i = (i + 1) % S.length; t0 = now; show(i); }
        }
        requestAnimationFrame(tick);
      })(t0);
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); paused = !paused;
        if (paused) { pausedAt = performance.now(); btn.textContent = "▶"; btn.setAttribute("aria-label", "Play animation"); }
        else { t0 += performance.now() - pausedAt; btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Pause animation"); }
      });
      if (reduce) { paused = true; btn.textContent = "▶"; }
    }
  })();

  /* ---------- journey timeline ---------- */
  (function () {
    const Y0 = 1999, Y1 = 2028, span = Y1 - Y0;
    const pct = (y) => ((y - Y0) / span) * 100;
    let html = `<div class="ruler" style="grid-template-columns:64px repeat(${span},1fr)"><span></span>`;
    for (let y = Y0; y < Y1; y++) html += `<span>${(y - Y0) % 3 === 0 ? y : ""}</span>`;
    html += "</div>";
    const lanes = { work: "V1", edu: "V2" };
    Object.entries(lanes).forEach(([kind, lab]) => {
      html += `<div class="trk"><div class="lab">${lab}</div><div class="lane">`;
      D.journey.filter((j) => j.kind === kind).forEach((j, i) => {
        const a = pct(+j.from), b = pct(+j.to);
        html += `<div class="clip ${j.now ? "now" : kind}" style="left:${a}%;width:calc(${b - a}% - 4px);transition-delay:${0.15 * i}s" title="${esc(j.from + "–" + j.to + " · " + j.title)}"><small>${j.from}–${j.to}</small>${esc(j.title)}</div>`;
      });
      html += "</div></div>";
    });
    html += `<div class="playhead" id="playhead"></div>`;
    $("#tlInner").innerHTML = html;
    const tl = $("#tl");
    new IntersectionObserver((es, o) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      tl.classList.add("in");
      const ph = $("#playhead"), lane = $(".lane", tl);
      setTimeout(() => { ph.style.left = `calc(64px + ${(pct(2026.9) / 100)} * (100% - 64px))`; }, 300);
      o.disconnect();
    }), { threshold: 0.3 }).observe(tl);
  })();

  /* ---------- projects ---------- */
  (function () {
    $("#projGrid").innerHTML = D.projects.map((p, i) => {
      const acts = [];
      if (p.live) acts.push(`<a class="btn acc sm" href="${p.live}" ${p.live.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} data-cursor="live">Live demo ↗</a>`);
      if (p.repo) acts.push(`<a class="btn sm" href="${p.repo}" target="_blank" rel="noopener" data-cursor="code">GitHub ↗</a>`);
      (p.links || []).forEach((l) => acts.push(`<a class="btn sm" href="${l.url}"${/^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : ' target="_blank"'}>${esc(l.label)} ↗</a>`));
      if (p.slides) acts.push(`<a class="btn sm" href="${p.slides}" download>Slides ↓</a>`);
      return `<article class="proj reveal" style="--pc:${p.color};transition-delay:${(i % 2) * 0.1}s">
        <span class="num">PRJ_0${i + 1}</span>
        <span class="tagp">${esc(p.tag)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <div class="stack2">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="acts">${acts.join("")}</div>
      </article>`;
    }).join("");
    if (matchMedia("(pointer:fine)").matches && !reduce) {
      $$(".proj").forEach((c) => {
        c.addEventListener("mousemove", (e) => {
          const r = c.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
          c.style.transform = `perspective(900px) rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) translateY(-4px)`;
        });
        c.addEventListener("mouseleave", () => { c.style.transform = ""; });
      });
    }
  })();

  /* ---------- certifications ---------- */
  const C = D.certs;
  $("#mosaic").innerHTML = C.map((c) => `<img src="certificates/img/${c.n}.png" alt="" loading="lazy">`).join("");
  $("#clistInner").innerHTML = C.map((c, i) => `
    <button class="crow" data-i="${i}" style="transition-delay:${0.06 * i}s" aria-label="Open certificate ${esc(c.name)}">
      <span class="no">${c.n}</span>
      <img src="certificates/img/${c.n}.png" alt="" loading="lazy">
      <span class="nm">${esc(c.name)}</span>
      <span class="lv">${esc(c.level)}</span>
      <span class="dt">${esc(c.issued)} · ${hours(c.minutes)}</span>
      <span class="go">→</span>
    </button>`).join("");
  const rb = $("#renderBtn"), cl = $("#clist");
  rb.addEventListener("click", () => {
    const o = !cl.classList.contains("open");
    cl.classList.toggle("open", o); rb.classList.toggle("open", o);
    rb.setAttribute("aria-expanded", o);
    rb.firstElementChild.firstChild.nodeValue = o ? "Hide certificates " : "Render 11 certificates ";
  });
  $$(".crow").forEach((b) => b.addEventListener("click", () => openCert(+b.dataset.i)));

  const modal = $("#modal"); let cur_i = 0, curTab = "pdf", lastFocus = null;
  const abs = (p) => new URL(p, location.href).href;
  function viewer(tab) {
    const c = C[cur_i], v = $("#viewer"), act = $("#mAct");
    v.slide = null;
    const pdf = `certificates/pdf/${c.file}.pdf`, ppt = `certificates/ppt/${c.file}.pptx`;
    curTab = tab;
    $$(".tab[data-tab]", modal).forEach((t) => t.classList.toggle("on", t.dataset.tab === tab));
    if (tab === "pdf") {
      let k = 0;
      v.innerHTML = `<div class="slides"><img alt="Slide 1 of 10"><button class="sl prev" aria-label="Previous slide">‹</button><button class="sl next" aria-label="Next slide">›</button><span class="cnt mono">01 / 10</span><div class="dots">${Array.from({ length: 10 }, (_, i) => `<i data-k="${i}"></i>`).join("")}</div></div>`;
      const img = $("img", v), cnt = $(".cnt", v), dots = $$(".dots i", v);
      const show = (n) => {
        k = (n + 10) % 10;
        img.classList.remove("on");
        img.onload = () => img.classList.add("on");
        img.src = `certificates/slides/${c.n}/s-${String(k + 1).padStart(2, "0")}.jpg`;
        img.alt = `Slide ${k + 1} of 10`;
        cnt.textContent = `${String(k + 1).padStart(2, "0")} / 10`;
        dots.forEach((d, i) => d.classList.toggle("on", i === k));
      };
      $(".prev", v).onclick = () => show(k - 1);
      $(".next", v).onclick = () => show(k + 1);
      dots.forEach((d) => (d.onclick = () => show(+d.dataset.k)));
      v.slide = (d) => show(k + d);
      show(0);
      act.innerHTML = `<a class="btn ink sm" href="${pdf}" target="_blank" rel="noopener">Open PDF ↗</a><a class="btn sm" href="${pdf}" download>Download PDF ↓</a>`;
    } else if (tab === "ppt") {
      const online = location.protocol.startsWith("http") && !/^(localhost|127\.)/.test(location.hostname);
      v.innerHTML = online
        ? `<iframe src="https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(abs(ppt))}" title="PowerPoint presentation"></iframe>`
        : `<div class="empty"><b>PowerPoint</b><span class="mono">Preview works on the live site</span></div>`;
      act.innerHTML = `<a class="btn ink sm" href="${ppt}" download>Download PPTX ↓</a>`;
    } else if (tab === "video") {
      const id = ytId(c.video), pl = D.person.certPlaylist, idx = parseInt(c.n, 10) - 1;
      if (id) {
        v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="Screen recording" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        act.innerHTML = `<a class="btn ink sm" href="${c.video}" target="_blank" rel="noopener">Watch on YouTube ↗</a>` + (pl ? `<a class="btn sm" href="https://www.youtube.com/playlist?list=${pl}" target="_blank" rel="noopener">All 11 videos ↗</a>` : "");
      } else if (pl) {
        v.innerHTML = `<div id="ytp"></div>`;
        const make = () => new YT.Player("ytp", { width: "100%", height: "100%", host: "https://www.youtube-nocookie.com", playerVars: { listType: "playlist", list: pl, index: idx, rel: 0 } });
        if (window.YT && YT.Player) make();
        else { (window.__ytq = window.__ytq || []).push(make); if (!window.__ytl) { window.__ytl = 1; window.onYouTubeIframeAPIReady = () => window.__ytq.forEach((f) => { try { f(); } catch (e) {} }); const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s); } }
        act.innerHTML = `<a class="btn ink sm" href="https://www.youtube.com/watch?list=${pl}&index=${idx + 1}" target="_blank" rel="noopener">Watch on YouTube ↗</a><a class="btn sm" href="https://www.youtube.com/playlist?list=${pl}" target="_blank" rel="noopener">All 11 videos ↗</a>`;
      } else {
        v.innerHTML = `<div class="empty"><b>Screen recording</b><span class="mono">Video is being uploaded</span></div>`;
        act.innerHTML = "";
      }
    } else {
      v.innerHTML = `<div class="proofs"><p class="mono">Credly · badge issued to Seyran Gurbanov</p><img src="certificates/proof/${c.n}_credly.jpg" alt="Credly badge page" loading="lazy"><p class="mono">IBM SkillsBuild · learning plan 100% complete</p><img src="certificates/proof/${c.n}_ibm.jpg" alt="IBM SkillsBuild progress" loading="lazy"></div>`;
      act.innerHTML = `<a class="btn ink sm" href="https://www.credly.com/badges/${c.credly}" target="_blank" rel="noopener">Verify on Credly ↗</a><a class="btn sm" href="certificates/img/${c.n}.png" download>Badge image ↓</a>`;
    }
  }
  function openCert(i) {
    cur_i = (i + C.length) % C.length;
    const c = C[cur_i];
    $("#mImg").src = `certificates/img/${c.n}.png`; $("#mImg").alt = c.name + " badge";
    $("#mNo").textContent = `Certificate ${c.n} / 11 · IBM SkillsBuild`;
    $("#mTitle").textContent = c.name;
    $("#mFacts").innerHTML = `<dt>Level</dt><dd>${esc(c.level)}</dd><dt>Issued</dt><dd>${esc(c.issued)}</dd><dt>Study</dt><dd>${hours(c.minutes)}</dd><dt>Issuer</dt><dd>IBM SkillsBuild · Credly</dd>`;
    $("#mMods").innerHTML = c.modules.map((m) => `<li>${esc(m)}</li>`).join("");
    viewer(curTab);
    if (!modal.classList.contains("show")) {
      lastFocus = document.activeElement;
      modal.classList.add("show"); document.body.style.overflow = "hidden";
      requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add("anim")));
      $(".close", modal).focus();
    }
  }
  function closeModal() {
    modal.classList.remove("anim");
    setTimeout(() => { modal.classList.remove("show"); $("#viewer").innerHTML = ""; document.body.style.overflow = ""; lastFocus?.focus(); }, 300);
  }
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", closeModal));
  $$(".tab[data-tab]", modal).forEach((t) => t.addEventListener("click", () => viewer(t.dataset.tab)));
  $("#mPrev").addEventListener("click", () => openCert(cur_i - 1));
  $("#mNext").addEventListener("click", () => openCert(cur_i + 1));
  addEventListener("keydown", (e) => {
    if (!modal.classList.contains("show")) return;
    if (e.key === "Escape") closeModal();
    const v = $("#viewer");
    if (e.key === "ArrowRight") (curTab === "pdf" && v.slide ? v.slide(1) : openCert(cur_i + 1));
    if (e.key === "ArrowLeft") (curTab === "pdf" && v.slide ? v.slide(-1) : openCert(cur_i - 1));
  });
  window.openCertByNo = (n) => { const i = C.findIndex((c) => c.n === n); if (i >= 0) openCert(i); };

  /* ---------- tasks ---------- */
  let order = "asc";
  function fmtDate(s) { const [y, m, d] = s.split("-"); return `${d}.${m}.${y}`; }
  function renderTasks() {
    const list = [...D.tasks].sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : a.date < b.date ? -1 : 1));
    if (order === "desc") list.reverse();
    const box = $("#tasksList");
    $$(".task", box).forEach((t) => t.remove());
    box.insertAdjacentHTML("beforeend", list.map((t, i) => {
      const [y, m, d] = t.date.split("-");
      const files = t.files.map((f) => {
        if (f.cert) return `<a class="chip" href="#certifications" data-cert="${f.cert}">${esc(f.label)} ⧉</a>`;
        if (f.pending) return `<span class="chip pending" title="Will be added soon">${esc(f.label)} · soon</span>`;
        const ext = /^https?:/.test(f.url) ? ' target="_blank" rel="noopener"' : "";
        const dl = /\.(pptx|docx|ipynb|py)$/.test(f.url) ? " download" : "";
        return `<a class="chip${f.hot ? " hot" : ""}" href="${f.url}"${ext}${dl}>${esc(f.label)} ${ext ? "↗" : dl ? "↓" : "→"}</a>`;
      }).join("");
      return `<article class="task reveal">
        <div class="when"><span class="date">${fmtDate(t.date)}</span><span class="tcd">${d} ${MONTHS[+m - 1]} ${y}</span></div>
        <h3>${esc(t.title)}</h3><p>${esc(t.text)}</p><div class="files">${files}</div></article>`;
    }).join(""));
    observeReveal(); taskFill();
  }
  $$(".tsort .tab").forEach((b) => b.addEventListener("click", () => {
    order = b.dataset.sort;
    $$(".tsort .tab").forEach((x) => x.classList.toggle("on", x === b));
    renderTasks();
  }));
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cert]");
    if (!a) return;
    e.preventDefault(); window.openCertByNo(a.dataset.cert);
  });
  function taskFill() {
    const box = $("#tasksList"); if (!box) return;
    const r = box.getBoundingClientRect();
    const k = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
    $("#taskFill").style.height = k * 100 + "%";
    $$(".task", box).forEach((t) => t.classList.toggle("lit", t.getBoundingClientRect().top < innerHeight * 0.6));
  }
  renderTasks();

  /* ---------- contact form ---------- */
  const form = $("#cform"), st = $("#cstatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get("_honey")) return;
    const name = fd.get("name").trim(), email = fd.get("email").trim(), msg = fd.get("message").trim();
    if (!name || !msg || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { st.className = "status err"; st.textContent = "Please fill in your name, a valid email and a message."; return; }
    const btn = $("button[type=submit]", form); btn.disabled = true; st.className = "status"; st.textContent = "Sending…";
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + D.person.email, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message: msg, _subject: "Data Science portfolio: message from " + name, _template: "table", _captcha: "false" })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false || j.success === "false") throw new Error(j.message || "send failed");
      st.className = "status ok"; st.textContent = "Thank you! Your message was sent."; form.reset();
    } catch (err) {
      st.className = "status err";
      st.innerHTML = `Could not send right now. <a href="mailto:${D.person.email}?subject=${encodeURIComponent("Data Science portfolio")}&body=${encodeURIComponent(msg)}" style="text-decoration:underline">Send by email instead</a>.`;
    } finally { btn.disabled = false; }
  });

  observeReveal(); onScroll();
})();
