document.body.classList.add("loading");

/* Hide the loader as soon as the page is usable (not after every image has downloaded) */
(function () {
  let done = false;
  const hide = () => {
    if (done) return; done = true;
    const pre = document.getElementById("preloader");
    if (pre) pre.classList.add("hidden");
    document.body.classList.remove("loading");
  };
  if (document.readyState !== "loading") setTimeout(hide, 150);
  else document.addEventListener("DOMContentLoaded", () => setTimeout(hide, 150));
  setTimeout(hide, 1500); // safety net
})();



/* ---------- Service detail page (service.html?s=slug) ---------- */
function renderServicePage() {
  const root = document.getElementById("servicePage");
  if (!root || typeof SERVICES === "undefined") return;
  const slug = new URLSearchParams(location.search).get("s");
  const s = SERVICES.find((x) => x.slug === slug) || SERVICES[0];
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const quote = `index.html?service=${encodeURIComponent(s.formName)}#contact`;
  const name = `${s.title} ${s.accent}`.replace(/&amp;/g, "&");
  document.title = `${name} | Anirban Das, Full Stack Developer`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", s.intro);
  document.querySelectorAll("[data-quote]").forEach((a) => (a.href = quote));

  const projectCard = (p) => `
    <div class="project-card reveal">
      <div class="project-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <div class="overlay">${p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${p.linkText}</a>`
      : `<a href="${quote}" class="btn btn-primary btn-sm"><i class="fa-solid fa-comments"></i> Build Similar</a>`}</div>
      </div>
      <div class="project-info"><span class="cat">${p.cat}</span><h3>${p.title}</h3><p>${p.text}</p></div>
    </div>`;

  root.innerHTML = `
  <section class="svc-hero">
    <canvas id="particles"></canvas>
    <div class="container svc-hero-grid">
      <div class="reveal">
        <div class="breadcrumb"><a href="index.html">Home</a><i class="fa-solid fa-chevron-right"></i><a href="index.html#services">Services</a><i class="fa-solid fa-chevron-right"></i><span>${name}</span></div>
        <div class="svc-icon"><i class="${s.icon}"></i></div>
        <h1>${s.title} <span>${s.accent}</span></h1>
        <p class="svc-tagline">${s.tagline}</p>
        <p class="svc-intro">${s.intro}</p>
        <div class="hero-btns">
          <a href="${quote}" class="btn btn-primary magnetic"><i class="fa-solid fa-paper-plane"></i> Get a Free Quote</a>
          <a href="#work" class="btn btn-outline magnetic"><i class="fa-solid fa-eye"></i> See My Work</a>
        </div>
        <div class="svc-facts">${s.facts.map((f) => `<div class="svc-fact"><i class="${f.icon}"></i><strong>${f.value}</strong><small>${f.label}</small></div>`).join("")}</div>
      </div>
      <div class="svc-photo reveal">
        <div class="svc-photo-frame tilt"><img src="${s.image}" alt="${name} by Anirban Das" /></div>
        <div class="photo-badge"><i class="fa-solid fa-circle-check"></i><div><strong>Quality guaranteed</strong><span>Built with care, delivered on time</span></div></div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container overview-grid">
      <div class="overview-img reveal"><img src="${s.workImage}" alt="${name} in progress" loading="lazy" /></div>
      <div class="overview-text reveal">
        <span class="eyebrow">01 · Overview</span>
        <h2>Why your business needs <span>${name}</span></h2>
        ${s.overview.map((p) => `<p>${p}</p>`).join("")}
        <h3 class="who-title">Perfect for</h3>
        <ul class="who-list">${s.whoFor.map((w) => `<li><i class="fa-solid fa-check"></i>${w}</li>`).join("")}</ul>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">02 · What's Included</span>
        <h2 class="section-title">Everything you get with <span>this service</span></h2>
      </div>
      <div class="feature-grid">${s.features.map((f) => `<div class="feature reveal"><i class="${f.icon}"></i><h3>${f.title}</h3><p>${f.text}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">03 · How It Works</span>
        <h2 class="section-title">A simple, <span>clear process</span></h2>
      </div>
      <div class="timeline">${s.process.map((p, i) => `<div class="t-step reveal"><div class="t-dot"><i class="${p.icon}"></i><b>${i + 1}</b></div><h3>${p.title}</h3><p>${p.text}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">04 · Tools</span>
        <h2 class="section-title">Technologies <span>I use</span></h2>
      </div>
      <div class="tech-chips reveal">${s.tech.map((t) => `<div class="tech-chip"><i class="${t.icon}"></i>${t.name}</div>`).join("")}</div>
    </div>
  </section>

  <section class="section alt">
    <div class="container deliver-grid">
      <div class="deliver-text reveal">
        <span class="eyebrow">05 · Deliverables</span>
        <h2>What you'll <span>receive</span></h2>
        <p>No hidden surprises. Here is exactly what is handed over to you when the project is complete, plus free revisions until you're happy and support after launch.</p>
        <a href="${quote}" class="btn btn-primary magnetic"><i class="fa-solid fa-handshake"></i> Start Your Project</a>
      </div>
      <ul class="deliver-list reveal">${s.deliverables.map((d) => `<li><i class="fa-solid fa-circle-check"></i>${d}</li>`).join("")}</ul>
    </div>
  </section>

  <section class="section" id="work">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">06 · Related Work</span>
        <h2 class="section-title">Projects I've <span>built</span></h2>
      </div>
      <div class="projects-grid">${s.projects.map(projectCard).join("")}</div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">07 · FAQ</span>
        <h2 class="section-title">Common <span>questions</span></h2>
      </div>
      <div class="faq">${s.faqs.map((f) => `<div class="faq-item reveal"><button class="faq-q">${f.q}<i class="fa-solid fa-plus"></i></button><div class="faq-a"><p>${f.a}</p></div></div>`).join("")}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Explore More</span>
        <h2 class="section-title">Other <span>services</span></h2>
      </div>
      <div class="other-services">${others.map((o) => `<a href="service.html?s=${o.slug}" class="other-card reveal"><img src="${o.image}" alt="${o.title} ${o.accent}" loading="lazy" /><div><i class="${o.icon}"></i><h3>${o.title} ${o.accent}</h3><span>Learn more →</span></div></a>`).join("")}</div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <div class="cta-box reveal">
        <h2>Ready to get started?</h2>
        <p>Tell me about your project and get a free quote within 24 hours.</p>
        <a href="${quote}" class="btn btn-light magnetic"><i class="fa-solid fa-paper-plane"></i> Get a Free Quote</a>
      </div>
    </div>
  </section>`;
}


/* ---------- "Why Hire Me" detail page (why.html?b=slug) ---------- */
function renderWhyPage() {
  const root = document.getElementById("whyPage");
  if (!root || typeof WHY === "undefined") return;
  const slug = new URLSearchParams(location.search).get("b");
  const w = WHY.find((x) => x.slug === slug) || WHY[0];
  const others = WHY.filter((x) => x.slug !== w.slug);
  const quote = "index.html#contact";
  const name = `${w.title} ${w.accent}`.replace(/&amp;/g, "&");
  document.title = `${name} | Why Hire Anirban Das`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", w.intro);

  const projectCard = (p) => `
    <div class="project-card reveal">
      <div class="project-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <div class="overlay">${p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${p.linkText}</a>`
      : `<a href="${quote}" class="btn btn-primary btn-sm"><i class="fa-solid fa-comments"></i> Build Similar</a>`}</div>
      </div>
      <div class="project-info"><span class="cat">${p.cat}</span><h3>${p.title}</h3><p>${p.text}</p></div>
    </div>`;

  root.innerHTML = `
  <section class="svc-hero">
    <canvas id="particles"></canvas>
    <div class="container svc-hero-grid">
      <div class="reveal">
        <div class="breadcrumb"><a href="index.html">Home</a><i class="fa-solid fa-chevron-right"></i><a href="index.html#hire">Why Hire Me</a><i class="fa-solid fa-chevron-right"></i><span>${name}</span></div>
        <div class="svc-icon"><i class="${w.icon}"></i></div>
        <h1>${w.title} <span>${w.accent}</span></h1>
        <p class="svc-tagline">${w.tagline}</p>
        <p class="svc-intro">${w.intro}</p>
        <div class="hero-btns">
          <a href="${quote}" class="btn btn-primary magnetic"><i class="fa-solid fa-paper-plane"></i> Get a Free Quote</a>
          <a href="#how" class="btn btn-outline magnetic"><i class="fa-solid fa-list-check"></i> How I Deliver It</a>
        </div>
        <div class="svc-facts">${w.facts.map((f) => `<div class="svc-fact"><i class="${f.icon}"></i><strong>${f.value}</strong><small>${f.label}</small></div>`).join("")}</div>
      </div>
      <div class="svc-photo reveal">
        <div class="svc-photo-frame tilt"><img src="${w.image}" alt="${name}" /></div>
        <div class="photo-badge"><i class="fa-solid fa-circle-check"></i><div><strong>Included in every project</strong><span>No extra charge, no shortcuts</span></div></div>
      </div>
    </div>
  </section>

  <section class="section alt">
    <div class="container overview-grid">
      <div class="overview-img reveal"><img src="${w.workImage}" alt="${name} in practice" loading="lazy" /></div>
      <div class="overview-text reveal">
        <span class="eyebrow">01 · Why It Matters</span>
        <h2>Why <span>${name}</span> matters to your business</h2>
        ${w.overview.map((p) => `<p>${p}</p>`).join("")}
        <h3 class="who-title">What it means for you</h3>
        <ul class="who-list">${w.points.map((x) => `<li><i class="fa-solid fa-check"></i>${x}</li>`).join("")}</ul>
      </div>
    </div>
  </section>

  <section class="section" id="how">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">02 · How I Deliver It</span>
        <h2 class="section-title">What I do to <span>make it happen</span></h2>
      </div>
      <div class="feature-grid${w.features.length % 4 ? " three-up" : ""}">${w.features.map((f) => `<div class="feature reveal"><i class="${f.icon}"></i><h3>${f.title}</h3><p>${f.text}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">03 · The Difference</span>
        <h2 class="section-title">A typical website vs. <span>working with me</span></h2>
      </div>
      <div class="compare-grid">
        <div class="compare-col bad reveal"><h3><i class="fa-solid fa-circle-xmark"></i> Typical website</h3><ul>${w.compare.without.map((x) => `<li><i class="fa-solid fa-xmark"></i>${x}</li>`).join("")}</ul></div>
        <div class="compare-col good reveal"><h3><i class="fa-solid fa-circle-check"></i> When you hire me</h3><ul>${w.compare.with.map((x) => `<li><i class="fa-solid fa-check"></i>${x}</li>`).join("")}</ul></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container deliver-grid">
      <div class="deliver-text reveal">
        <span class="eyebrow">04 · My Checklist</span>
        <h2>Checked before <span>every launch</span></h2>
        <p>I don't leave quality to chance. These are the checks I go through on your project before it goes live, so you get a result you can rely on.</p>
        <a href="${quote}" class="btn btn-primary magnetic"><i class="fa-solid fa-handshake"></i> Start Your Project</a>
      </div>
      <ul class="deliver-list reveal">${w.checklist.map((d) => `<li><i class="fa-solid fa-circle-check"></i>${d}</li>`).join("")}</ul>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">05 · Proof</span>
        <h2 class="section-title">See it in <span>my work</span></h2>
      </div>
      <div class="projects-grid">${w.projects.map(projectCard).join("")}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">06 · FAQ</span>
        <h2 class="section-title">Common <span>questions</span></h2>
      </div>
      <div class="faq">${w.faqs.map((f) => `<div class="faq-item reveal"><button class="faq-q">${f.q}<i class="fa-solid fa-plus"></i></button><div class="faq-a"><p>${f.a}</p></div></div>`).join("")}</div>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Explore More</span>
        <h2 class="section-title">More reasons to <span>hire me</span></h2>
      </div>
      <div class="other-services why-others">${others.map((o) => `<a href="why.html?b=${o.slug}" class="other-card reveal"><img src="${o.image}" alt="${o.title} ${o.accent}" loading="lazy" /><div><i class="${o.icon}"></i><h3>${o.title} ${o.accent}</h3><span>Read more →</span></div></a>`).join("")}</div>
    </div>
  </section>

  <section class="cta">
    <div class="container">
      <div class="cta-box reveal">
        <h2>Let's build something great together</h2>
        <p>Tell me about your project and get a free quote within 24 hours.</p>
        <a href="${quote}" class="btn btn-light magnetic"><i class="fa-solid fa-paper-plane"></i> Get a Free Quote</a>
      </div>
    </div>
  </section>`;
}
document.addEventListener("DOMContentLoaded", () => {
  renderServicePage();
  renderWhyPage();
  /* ---------- Typing effect ---------- */
  const roles = ["Full Stack Developer", "PHP & MySQL Expert", "Creative UI Designer", "JavaScript Game Maker", "Problem Solver"];
  const typingEl = document.getElementById("typing");
  let r = 0, c = 0, deleting = false;
  if (typingEl) (function type() {
    const word = roles[r];
    typingEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(type, 85); }
    else if (deleting && c > 0) { c--; setTimeout(type, 40); }
    else {
      deleting = !deleting;
      if (!deleting) r = (r + 1) % roles.length;
      setTimeout(type, deleting ? 1600 : 300);
    }
  })();

  /* ---------- Scroll effects ---------- */
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("progressBar");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  let secTops = [];
  const measure = () => { secTops = [...sections].map((s) => [s.id, s.offsetTop]); };
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  let scrollQueued = false, scrollIdle;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    document.documentElement.classList.add("is-scrolling");
    clearTimeout(scrollIdle);
    scrollIdle = setTimeout(() => { document.documentElement.classList.remove("is-scrolling"); measure(); }, 160);
    requestAnimationFrame(updateScroll);
  }
  function updateScroll() {
    scrollQueued = false;
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("show", y > 600);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

    let current = "home";
    secTops.forEach(([id, top]) => { if (y >= top - 160) current = id; });
    navAnchors.forEach((a) => {
      const href = a.getAttribute("href");
      if (!href.startsWith("#")) return;
      const id = href.slice(1);
      if (document.querySelector(`.nav-links a[href="#${current}"]`)) a.classList.toggle("active", id === current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  updateScroll();
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (hamburger) hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navAnchors.forEach((a) => a.addEventListener("click", () => {
    if (hamburger) hamburger.classList.remove("open");
    if (navLinks) navLinks.classList.remove("open");
  }));

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const icon = themeToggle.querySelector("i");
  const setTheme = (light) => {
    document.body.classList.toggle("light", light);
    icon.className = light ? "fa-solid fa-sun" : "fa-solid fa-moon";
    localStorage.setItem("theme", light ? "light" : "dark");
  };
  setTheme(localStorage.getItem("theme") === "light");
  themeToggle.addEventListener("click", () => setTheme(!document.body.classList.contains("light")));

  /* ---------- Reveal, skill bars, counters ---------- */
  const animateCounter = (el) => {
    const target = +el.dataset.target;
    const start = performance.now();
    const dur = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("visible");
      el.querySelectorAll(".fill").forEach((b) => (b.style.width = b.dataset.width + "%"));
      el.querySelectorAll(".counter").forEach(animateCounter);
      if (el.classList.contains("counter")) animateCounter(el);
      io.unobserve(el);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.1 + "s";
    io.observe(el);
  });
  document.querySelectorAll(".hero .counter").forEach((el) => io.observe(el));

  /* ---------- Project filter ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.category === f;
      card.classList.toggle("hide", !show);
      if (show) card.classList.add("visible");
    });
  }));

  /* ---------- 3D tilt ---------- */
  document.querySelectorAll(".tilt").forEach((el) => {
    let q = false, ev;
    el.addEventListener("mousemove", (e) => {
      ev = e; if (q) return; q = true;
      requestAnimationFrame(() => {
        q = false;
        const r = el.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });

  /* ---------- Magnetic buttons ---------- */
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });

  /* ---------- Pro developer cursor (the image is the real cursor) ---------- */
  const devCursor = document.getElementById("devCursor");
  if (devCursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("dev-cursor-on");
    document.querySelectorAll(".cur-dot, .cur-ring, .cursor-glow").forEach((el) => el.remove());

    // pose frames: waving (default), both hands up (click), typing (text fields)
    const img = devCursor.querySelector("img");
    const base = img.getAttribute("src").replace(/dev-cursor\.png.*$/, "");
    const FR = { wave: base + "dev-cursor.png", cheer: base + "dev-cursor-cheer.png", type: base + "dev-cursor-type.png" };
    img.draggable = false; img.classList.add("f-wave");
    const tilt = document.createElement("div"); tilt.className = "dev-tilt";
    const pose = document.createElement("div"); pose.className = "dev-pose"; pose.style.position = "relative";
    const frames = document.createElement("div"); frames.className = "dev-frames";
    devCursor.insertBefore(tilt, img); tilt.appendChild(pose); pose.appendChild(frames); frames.appendChild(img);
    ["cheer", "type"].forEach((k) => { const f = new Image(); f.src = FR[k]; f.alt = ""; f.draggable = false; f.className = "f-" + k; frames.appendChild(f); });

    let poseName = "wave";
    const setPose = (p) => {
      if (p === poseName) return;
      poseName = p;
      root.classList.toggle("pose-cheer", p === "cheer");
      root.classList.toggle("pose-type", p === "type");
      root.style.setProperty("--cur-mask", `url(${FR[p]})`);
      echoImgs.forEach((im) => (im.src = FR[p]));
    };

    const make = (cls, html = "") => { const el = document.createElement("div"); el.className = cls; el.innerHTML = html; el.setAttribute("aria-hidden", "true"); document.body.appendChild(el); return el; };
    const echo1 = make("cur-echo c1", `<img src="${FR.wave}" alt="">`);
    const echo2 = make("cur-echo c2", `<img src="${FR.wave}" alt="">`);
    const echoImgs = [echo1.firstChild, echo2.firstChild];
    const label = make("cur-label");
    const badge = make("cur-badge", "typing<i>_</i>");
    const bubble = make("cur-bubble");

    const css = getComputedStyle(root);
    const HX = parseFloat(css.getPropertyValue("--cur-hx")) || 12;
    const HY = parseFloat(css.getPropertyValue("--cur-hy")) || 19;
    const W = parseFloat(css.getPropertyValue("--cur-w")) || 75;
    const H = () => devCursor.offsetHeight || W * 1.16;

    const greetings = ["Hi, I'm Anirban 👋", "Let's build something 🚀", "console.log('Hire me!');", "Need a website? 💻", "<Code /> with passion ✨", "git commit -m 'hello'"];
    let gi = 0, typeTimer;

    const labelFor = (t) => {
      if (t.closest(".project-card")) return "View project →";
      if (t.closest("#contactForm button, [type=submit]")) return "Send ✉";
      if (t.closest(".service-card")) return "Explore </>";
      if (t.closest(".avatar-wrap, .about-img, .profile")) return "That's me 👋";
      if (t.closest("a[href^='mailto'], a[href^='tel']")) return "Say hi 💬";
      return "";
    };
    const TEXT_SEL = "input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), textarea, [contenteditable=true]";
    const CLICK_SEL = "a[href], button, select, input, textarea, label, summary, [role=button], .filter-btn, .faq-q, [contenteditable=true]";
    const isText = (t) => t && t.closest && t.closest(TEXT_SEL);
    const clickable = (t) => (t && t.closest ? t.closest(CLICK_SEL) : null);

    /* whole-image hit area: find the clickable element the character is touching */
    let areaTarget = null;
    const findAreaTarget = () => {
      const hot = clickable(document.elementFromPoint(mx, my));
      if (hot) return hot;
      const x0 = mx - HX, y0 = my - HY, w = W, h = H();
      const hits = new Map();
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
        const px = x0 + w * (0.12 + 0.19 * i), py = y0 + h * (0.08 + 0.21 * j);
        if (px < 0 || py < 0 || px > innerWidth || py > innerHeight) continue;
        const el = clickable(document.elementFromPoint(px, py));
        if (el) hits.set(el, (hits.get(el) || 0) + 1);
      }
      let best = null, n = 0;
      hits.forEach((v, el) => { if (v > n) { n = v; best = el; } });
      return best;
    };
    const updateArea = () => {
      const t = findAreaTarget();
      if (t === areaTarget) return;
      if (areaTarget) areaTarget.classList.remove("cur-target");
      areaTarget = t;
      if (areaTarget && !areaTarget.matches(TEXT_SEL)) areaTarget.classList.add("cur-target");
    };
    // a click anywhere on the character activates what it's touching
    document.addEventListener("click", (e) => {
      if (!e.isTrusted || clickable(e.target) || !areaTarget || !document.contains(areaTarget)) return;
      e.preventDefault(); e.stopPropagation();
      if (areaTarget.matches(TEXT_SEL + ", select")) areaTarget.focus();
      else areaTarget.click();
    }, true);

    let mx = -300, my = -300, pmx = mx, pmy = my, speed = 0, lean = 0;
    let e1x = mx, e1y = my, e2x = mx, e2y = my, lx = mx, ly = my;
    let idleTimer, lastCode = 0, areaQueued = false, poseTimer, typingTimer;

    const setIdle = () => {
      const msg = greetings[gi++ % greetings.length];
      root.classList.add("cursor-idle");
      let i = 0; clearInterval(typeTimer);
      bubble.innerHTML = '<span class="txt"></span><span class="caret">|</span>';
      const txt = bubble.querySelector(".txt");
      typeTimer = setInterval(() => { txt.textContent = msg.slice(0, ++i); if (i >= msg.length) clearInterval(typeTimer); }, 45);
    };

    const codeChars = ["0", "1", "<", ">", "/", "{", "}", ";", "=", "$"];
    const colors = ["#7c5cff", "#22d3ee", "#f472b6"];

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (!root.classList.contains("cursor-visible")) { pmx = e1x = e2x = lx = mx; pmy = e1y = e2y = ly = my; }
      root.classList.add("cursor-visible");
      root.classList.remove("cursor-idle");
      clearInterval(typeTimer);
      clearTimeout(idleTimer); idleTimer = setTimeout(setIdle, 2800);
      if (!areaQueued) { areaQueued = true; requestAnimationFrame(() => { areaQueued = false; updateArea(); refreshState(e.target); }); }

      const now = performance.now();
      if (!reduce && now - lastCode > 45 && Math.hypot(e.movementX, e.movementY) > 5) {
        lastCode = now;
        const c = document.createElement("span"); c.className = "cur-code";
        c.textContent = codeChars[(Math.random() * codeChars.length) | 0];
        c.style.left = mx + "px"; c.style.top = my + "px";
        c.style.color = colors[(Math.random() * 3) | 0];
        c.style.setProperty("--rot", (Math.random() * 90 - 45) + "deg");
        document.body.appendChild(c); setTimeout(() => c.remove(), 900);
      }
    });
    window.addEventListener("scroll", () => { if (!areaQueued) { areaQueued = true; requestAnimationFrame(() => { areaQueued = false; updateArea(); refreshState(document.elementFromPoint(mx, my)); }); } }, { passive: true });

    const refreshState = (t) => {
      if (!t) return;
      const text = !!isText(t) || (areaTarget && areaTarget.matches(TEXT_SEL));
      const lab = text ? "" : labelFor(t) || (areaTarget ? labelFor(areaTarget) : "");
      root.classList.toggle("cursor-text", text);
      root.classList.toggle("cursor-label", !!lab);
      root.classList.toggle("cursor-hover", !text && !lab && !!areaTarget);
      if (lab && label.textContent !== lab) label.textContent = lab;
      if (!poseTimer && !typingTimer) setPose(text ? "type" : "wave");
    };

    document.addEventListener("mouseleave", () => root.classList.remove("cursor-visible", "cursor-idle", "cursor-fast"));
    document.addEventListener("mouseenter", () => root.classList.add("cursor-visible"));
    window.addEventListener("blur", () => root.classList.remove("cursor-visible"));

    // typing in any field: he types on his laptop
    document.addEventListener("keydown", (e) => {
      if (!isText(e.target)) return;
      clearTimeout(typingTimer); clearTimeout(poseTimer); poseTimer = null; setPose("type");
      typingTimer = setTimeout(() => { typingTimer = null; refreshState(document.elementFromPoint(mx, my)); }, 700);
    });

    // click: he throws his hands up (wave ↔ cheer flips), jumps, ripples + code burst
    const symbols = ["</>", "{ }", ";", "=>", "01", "#", "()", "$", "&&"];
    window.addEventListener("mousedown", (e) => {
      root.classList.remove("cursor-down"); void frames.offsetWidth; root.classList.add("cursor-down");
      setTimeout(() => root.classList.remove("cursor-down"), 500);
      clearTimeout(poseTimer);
      const seq = reduce ? ["cheer"] : ["cheer", "wave", "cheer", "wave", "cheer"];
      let k = 0;
      const step = () => {
        if (k < seq.length) { setPose(seq[k++]); poseTimer = setTimeout(step, k === seq.length ? 380 : 110); }
        else { poseTimer = null; refreshState(document.elementFromPoint(mx, my)); }
      };
      step();
      ["", " r2"].forEach((cl) => {
        const rp = document.createElement("span"); rp.className = "cur-ripple" + cl;
        rp.style.left = e.clientX + "px"; rp.style.top = e.clientY + "px";
        document.body.appendChild(rp); setTimeout(() => rp.remove(), 700);
      });
      if (reduce) return;
      for (let i = 0; i < 8; i++) {
        const s = document.createElement("span"); s.className = "cur-spark";
        s.textContent = symbols[(Math.random() * symbols.length) | 0];
        const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.5, dist = 36 + Math.random() * 32;
        const cx = e.clientX - HX + W / 2, cy = e.clientY - HY + 10;
        s.style.left = cx + "px"; s.style.top = cy + "px"; s.style.color = colors[i % 3];
        s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
        s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
        s.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
        document.body.appendChild(s); setTimeout(() => s.remove(), 800);
      }
    });

    let still = 0;
    (function loop() {
      requestAnimationFrame(loop);
      const moving = mx !== pmx || my !== pmy || Math.abs(lean) > 0.05 || Math.abs(e2x - mx) > 0.3 || Math.abs(e2y - my) > 0.3 || Math.abs(lx - mx) > 0.3 || speed > 0.5;
      if (!moving) { if (++still > 2) return; } else still = 0;
      const vx = mx - pmx, vy = my - pmy;
      pmx = mx; pmy = my;
      speed += (Math.hypot(vx, vy) - speed) * 0.25;
      lean += (Math.max(-22, Math.min(22, vx * 0.9)) - lean) * 0.18;
      root.classList.toggle("cursor-fast", !reduce && speed > 14);

      devCursor.style.transform = `translate3d(${mx - HX}px, ${my - HY}px, 0)`;
      tilt.style.transform = `rotate(${lean}deg)`;

      e1x += (mx - e1x) * 0.45; e1y += (my - e1y) * 0.45;
      e2x += (mx - e2x) * 0.28; e2y += (my - e2y) * 0.28;
      echo1.style.transform = `translate3d(${e1x - HX}px, ${e1y - HY}px, 0) rotate(${lean}deg)`;
      echo2.style.transform = `translate3d(${e2x - HX}px, ${e2y - HY}px, 0) rotate(${lean}deg)`;

      lx += (mx - lx) * 0.35; ly += (my - ly) * 0.35;
      label.style.transform = `translate3d(${lx - HX + W + 2}px, ${ly - 4}px, 0)`;
      badge.style.transform = `translate3d(${mx - HX + W - 6}px, ${my + 6}px, 0)`;
      bubble.style.transform = `translate3d(${mx - HX + W - 4}px, ${my - HY - 26}px, 0)`;
    })();
  }

  /* ---------- Pro theme: decode effect on section eyebrows ---------- */
  const eyebrows = document.querySelectorAll(".eyebrow");
  if (eyebrows.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glyphs = "!<>-_\\/[]{}=+*^?#01";
    const scramble = (el) => {
      const final = el.textContent; let f = 0; const total = 22;
      const id = setInterval(() => {
        f++;
        const done = Math.floor((f / total) * final.length);
        el.textContent = final.split("").map((ch, i) => (i < done || ch === " " ? ch : glyphs[(Math.random() * glyphs.length) | 0])).join("");
        if (f >= total) { clearInterval(id); el.textContent = final; }
      }, 40);
    };
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { io.unobserve(en.target); if (en.target.children.length === 0) scramble(en.target); }
    }), { threshold: 0.6 });
    eyebrows.forEach((el) => io.observe(el));
  }

  /* ---------- Testimonial slider ---------- */
  const slides = document.getElementById("slides");
  const dotsWrap = document.getElementById("dots");
  const total = slides ? slides.children.length : 0;
  let current = 0, timer;
  for (let i = 0; i < total && dotsWrap; i++) {
    const d = document.createElement("button");
    d.setAttribute("aria-label", "Testimonial " + (i + 1));
    d.addEventListener("click", () => { goTo(i); restart(); });
    dotsWrap.appendChild(d);
  }
  function goTo(i) {
    current = i;
    slides.style.transform = `translateX(-${i * 100}%)`;
    [...dotsWrap.children].forEach((d, k) => d.classList.toggle("active", k === i));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => goTo((current + 1) % total), 5000); }
  if (total) { goTo(0); restart(); }

  /* ---------- Contact form ---------- */
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const setError = (input, msg) => {
    const g = input.parentElement;
    g.classList.toggle("error", !!msg);
    g.querySelector("small").textContent = msg;
  };
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#name");
    const email = form.querySelector("#email");
    const service = form.querySelector("#service");
    const message = form.querySelector("#message");
    let ok = true;
    [name, email, service, message].forEach((f) => setError(f, ""));
    if (name.value.trim().length < 2) { setError(name, "Please enter your name"); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setError(email, "Please enter a valid email"); ok = false; }
    if (!service.value) { setError(service, "Please choose a service"); ok = false; }
    if (message.value.trim().length < 10) { setError(message, "Tell me a little more (10+ characters)"); ok = false; }
    if (!ok) return;
    success.textContent = `Thank you, ${name.value.trim()}! I'll get back to you within 24 hours.`;
    form.reset();
    setTimeout(() => (success.textContent = ""), 6000);
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Pre-select service in contact form (index.html?service=...) ---------- */
  const wanted = new URLSearchParams(location.search).get("service");
  const serviceSelect = document.getElementById("service");
  if (wanted && serviceSelect) {
    const opt = [...serviceSelect.options].find((o) => o.text === wanted);
    if (opt) { serviceSelect.value = opt.value || opt.text; serviceSelect.style.color = "var(--text)"; }
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    q.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
    });
  });

  /* ---------- New features ---------- */
  initExtras();

  /* ---------- Particle network (light version: pauses when off-screen) ---------- */
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  if (window.matchMedia("(max-width: 768px), (pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let pts = [], running = false, visible = true;
  const mouse = { x: null, y: null };
  canvas.parentElement.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  }, { passive: true });
  canvas.parentElement.addEventListener("mouseleave", () => (mouse.x = mouse.y = null));

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const n = Math.min(45, Math.floor((canvas.width * canvas.height) / 26000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 1.6 + 0.8,
    }));
  }
  const L = 110 * 110, M = 150 * 150;
  function draw() {
    if (!visible || document.hidden) { running = false; return; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const col = document.body.classList.contains("light") ? "124,92,255" : "34,211,238";
    ctx.fillStyle = `rgba(${col},0.6)`;
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < L) {
          ctx.strokeStyle = `rgba(${col},${0.14 * (1 - d / L)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      if (mouse.x !== null) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = dx * dx + dy * dy;
        if (d < M) {
          ctx.strokeStyle = `rgba(124,92,255,${0.35 * (1 - d / M)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  const start = () => { if (!running && visible && !document.hidden) { running = true; requestAnimationFrame(draw); } };
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; start(); }).observe(canvas);
  document.addEventListener("visibilitychange", start);
  let rT; window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(resize, 200); });
  resize(); start();
});
/* =====================================================================
   NEW FEATURES: case studies, dev console, Ctrl+K palette, copy email,
   IST clock, plan buttons
   ===================================================================== */
function initExtras() {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const toastEl = $("#toast");
  let toastT;
  const toast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  /* ---------- Project case studies ---------- */
  const CASES = {
    kreditflex: {
      goal: "Make applying for a personal loan feel instant and trustworthy on a phone, without any paperwork.",
      built: ["Live EMI calculator with amount and tenure sliders", "4-step application: amount, KYC, work, payout", "Eligibility card that updates as you type", "Trust badges and a festive pre-approved offer banner"],
    },
    streamtube: {
      goal: "Give people a faster, distraction-free way to watch YouTube videos and Shorts.",
      built: ["Discover feed with sorting and length filters", "History, likes, follows and playlists saved on the device", "Mini player, sleep timer, repeat and autoplay", "Full keyboard shortcuts for power users"],
    },
    meridian: {
      goal: "Put everything a trader checks into one clean workspace instead of ten browser tabs.",
      built: ["Real-time TradingView charts with many timeframes", "Technical rating, company profile and live headlines", "Watchlist, trade planner and options view", "Ctrl+K command search across symbols and pages"],
    },
    care4cure: {
      goal: "Help families find and book trusted home nursing and physiotherapy quickly.",
      built: ["Service pages for nursing, physiotherapy, elderly and ICU care", "Clear 'How it works' steps, reviews and FAQs", "Book-a-visit form and 24/7 helpline call buttons", "SEO-friendly, mobile-first layout"],
    },
    darktrails: {
      goal: "Sell Sundarban wildlife tours with an immersive, jungle-themed experience.",
      built: ["Tour packages with a price calculator", "Watchtower guide for the tiger reserve", "Safari availability search", "Dark cinematic design that fits the forest theme"],
    },
    hacker: {
      goal: "Create an eye-catching animated live wallpaper using only web technology.",
      built: ["Hacker-style code animations and glowing effects", "Pure HTML, CSS and JavaScript, with no libraries", "Runs full screen in any modern browser", "Lightweight enough to run all day"],
    },
  };
  const modal = $("#caseModal");
  const openCase = (card) => {
    const c = CASES[card.dataset.case]; if (!c || !modal) return;
    const img = $(".project-img img", card), link = $(".overlay a", card);
    $("#caseImg").src = img.currentSrc || img.src; $("#caseImg").alt = img.alt;
    $("#caseCat").textContent = $(".cat", card).textContent;
    $("#caseTitle").textContent = $("h3", card).textContent;
    $("#caseGoal").textContent = c.goal;
    $("#caseBuilt").innerHTML = c.built.map((b) => `<li>${b}</li>`).join("");
    $("#caseTags").innerHTML = $(".tags", card).innerHTML;
    $("#caseLink").href = link.href;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => $("#caseClose").focus(), 50);
  };
  const closeCase = () => { if (!modal) return; modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("modal-open"); };
  $$(".project-card[data-case]").forEach((card) => {
    $(".case-btn", card)?.addEventListener("click", (e) => { e.stopPropagation(); openCase(card); });
    $(".project-info", card)?.addEventListener("click", () => openCase(card));
  });
  $("#caseClose")?.addEventListener("click", closeCase);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeCase(); });

  /* ---------- Dev console ---------- */
  const body = $("#termBody"), form = $("#termForm"), input = $("#termIn");
  if (body && form) {
    const out = (html, cls = "") => { const d = document.createElement("div"); d.className = "ln " + cls; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; };
    const projects = ["KreditFlex India", "StreamTube", "Meridian Terminal", "care4Cure", "Sundarban Dark Trails", "Devilish Hacker Wallpaper"];
    const CMDS = {
      help: () => out(`Available commands:\n  <span class="hl">about</span>     who I am\n  <span class="hl">skills</span>    my tech stack\n  <span class="hl">projects</span>  things I've built\n  <span class="hl">services</span>  what I can do for you\n  <span class="hl">contact</span>   how to reach me\n  <span class="hl">hire</span>      start a project\n  <span class="hl">theme</span>     switch light / dark\n  <span class="hl">clear</span>     clear the screen`),
      about: () => out(`<span class="ok">Anirban Das</span> · Full Stack Developer · West Bengal, India\nI design and build fast, modern websites and web apps, from the interface to the database and going live.`),
      skills: () => out(`frontend  → HTML5, CSS3, JavaScript, TypeScript, React, Tailwind\nbackend   → PHP, Node.js, MySQL, REST APIs\ntools     → Git, VS Code, Figma, hosting &amp; deployment`),
      projects: () => out(`<span class="ok">★ Sundarban Riverview</span> (live client site)\n` + projects.map((p) => "  • " + p).join("\n") + `\n<span class="dim">→</span> <a href="work.html">open the Work page</a>`),
      services: () => out(["Website Development", "Backend &amp; PHP Apps", "UI / UX Design", "Browser Games", "SEO &amp; Performance", "Hosting &amp; Deployment"].map((s) => "  ✓ " + s).join("\n")),
      contact: () => out(`email     → <a href="${$("#emailLink")?.href || "#contact"}">${$("#emailLink")?.textContent || "see contact section"}</a>\nwhatsapp  → <a href="${$(".wa-float")?.href || "#contact"}" target="_blank" rel="noopener">chat with me</a>`),
      hire: () => { out(`<span class="ok">Great choice!</span> Taking you to the contact form...`); setTimeout(() => $("#contact")?.scrollIntoView({ behavior: "smooth" }), 600); },
      theme: () => { $("#themeToggle")?.click(); out(`theme switched to <span class="hl">${document.body.classList.contains("light") ? "light" : "dark"}</span>`); },
      clear: () => { body.innerHTML = ""; },
      sudo: () => out(`<span class="hl">Nice try.</span> But you can hire me instead: type <b>hire</b>`),
    };
    const run = (raw) => {
      const cmd = raw.trim().toLowerCase(); if (!cmd) return;
      out(`<span class="cmd"><b>anirban@portfolio</b>:~$ ${cmd.replace(/</g, "&lt;")}</span>`);
      (CMDS[cmd.split(" ")[0]] || (() => out(`command not found: ${cmd.replace(/</g, "&lt;")} · type <span class="hl">help</span>`, "dim")))();
    };
    out(`<span class="dim">Welcome to Anirban's dev console. Last login: just now</span>`);
    out(`Type <span class="hl">help</span> to see what you can do.`);
    form.addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
    $$(".term-chips button").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));
    $("#term")?.addEventListener("click", (e) => { if (!e.target.closest("button,a")) input.focus({ preventScroll: true }); });
  }

  /* ---------- Ctrl+K command palette ---------- */
  const pal = $("#cmdk"), palIn = $("#cmdkIn"), palList = $("#cmdkList");
  if (pal && palIn && palList) {
    const go = (sel) => () => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
    const items = [
      ...$$(".nav-links a").map((a) => ({ label: a.textContent.trim(), icon: "fa-hashtag", hint: "section", run: () => a.click() })),
      { label: "Dev Console", icon: "fa-terminal", hint: "section", run: go("#terminal") },
      { label: "Plans", icon: "fa-layer-group", hint: "section", run: go("#plans") },
      { label: "FAQ", icon: "fa-circle-question", hint: "section", run: go("#faq") },
      { label: "Sundarban Riverview", icon: "fa-globe", hint: "live site", run: () => window.open("https://sundarbanriverview.com", "_blank", "noopener") },
      ...$$(".project-card").map((c) => ({ label: $("h3", c).textContent, icon: "fa-folder-open", hint: "project", run: () => window.open($(".overlay a", c).href, "_blank", "noopener") })),
      { label: "Toggle light / dark theme", icon: "fa-circle-half-stroke", hint: "action", run: () => $("#themeToggle")?.click() },
      { label: "Copy my email", icon: "fa-copy", hint: "action", run: () => $("#copyEmail")?.click() },
      { label: "Chat on WhatsApp", icon: "fa-whatsapp", brand: true, hint: "action", run: () => $(".wa-float")?.click() },
    ];
    let shown = [], active = 0;
    const render = () => {
      const q = palIn.value.trim().toLowerCase();
      shown = items.filter((i) => i.label.toLowerCase().includes(q));
      active = Math.min(active, Math.max(0, shown.length - 1));
      palList.innerHTML = shown.length
        ? shown.map((i, n) => `<li data-n="${n}" class="${n === active ? "active" : ""}"><i class="${i.brand ? "fa-brands" : "fa-solid"} ${i.icon}"></i>${i.label}<small>${i.hint}</small></li>`).join("")
        : `<li class="empty">No results</li>`;
    };
    const open = () => { pal.classList.add("open"); pal.setAttribute("aria-hidden", "false"); palIn.value = ""; active = 0; render(); setTimeout(() => palIn.focus(), 30); };
    const close = () => { pal.classList.remove("open"); pal.setAttribute("aria-hidden", "true"); };
    const pick = (n) => { const it = shown[n]; if (!it) return; close(); setTimeout(it.run, 80); };
    $("#cmdkOpen")?.addEventListener("click", open);
    palIn.addEventListener("input", () => { active = 0; render(); });
    palList.addEventListener("click", (e) => { const li = e.target.closest("li[data-n]"); if (li) pick(+li.dataset.n); });
    palList.addEventListener("mousemove", (e) => { const li = e.target.closest("li[data-n]"); if (li && +li.dataset.n !== active) { active = +li.dataset.n; render(); } });
    pal.addEventListener("click", (e) => { if (e.target === pal) close(); });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? close() : open(); return; }
      if (e.key === "Escape") { close(); closeCase(); return; }
      if (!pal.classList.contains("open")) return;
      if (e.key === "ArrowDown") { e.preventDefault(); active = (active + 1) % Math.max(1, shown.length); render(); }
      if (e.key === "ArrowUp") { e.preventDefault(); active = (active - 1 + shown.length) % Math.max(1, shown.length); render(); }
      if (e.key === "Enter") { e.preventDefault(); pick(active); }
    });
  }

  /* ---------- Copy email ---------- */
  $("#copyEmail")?.addEventListener("click", async () => {
    const email = $("#emailLink")?.textContent.trim(); if (!email) return;
    try { await navigator.clipboard.writeText(email); toast("Email copied: " + email); }
    catch { toast(email); }
  });

  /* ---------- Plan buttons pre-select the contact form ---------- */
  $$("[data-plan]").forEach((b) => b.addEventListener("click", () => {
    const sel = $("#service"); if (!sel) return;
    const opt = [...sel.options].find((o) => o.text === b.dataset.plan);
    if (opt) { sel.value = opt.value || opt.text; sel.style.color = "var(--text)"; }
  }));

  /* ---------- Live IST clock ---------- */
  const clock = $("#istClock");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick(); setInterval(tick, 30000);
  }
}
