(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- theme toggle (saved in localStorage) ----- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var icon = document.getElementById("themeIcon");
  function syncToggle() {
    var dark = root.getAttribute("data-theme") === "dark";
    icon.textContent = dark ? "☀" : "☾";
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  syncToggle();
  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("akp-theme", next); } catch (e) {}
    syncToggle();
  });

  /* ----- typing rotator ----- */
  var typed = document.getElementById("typed");
  var roles = ["a GED graduate", "an aspiring CS student", "a Django & PHP builder", "learning by building"];
  if (reduceMotion) {
    typed.textContent = roles[0];
  } else {
    var ri = 0, ci = roles[0].length, deleting = false;
    (function tick() {
      var word = roles[ri];
      if (!deleting) {
        ci++;
        if (ci >= word.length) { ci = word.length; deleting = true; typed.textContent = word; return setTimeout(tick, 1900); }
      } else {
        ci--;
        if (ci <= 0) { ci = 0; deleting = false; ri = (ri + 1) % roles.length; }
      }
      typed.textContent = roles[ri].slice(0, ci);
      setTimeout(tick, deleting ? 42 : 82);
    })();
  }

  /* ----- reveal on scroll + counters + score bars ----- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      entry.target.querySelectorAll(".count").forEach(function (c) {
        if (!c.dataset.done) { c.dataset.done = "1"; animateCount(c); }
      });
      entry.target.querySelectorAll(".bar > span").forEach(function (b) {
        b.style.width = b.getAttribute("data-w") + "%";
      });
      io.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ----- scroll progress, back-to-top, active nav ----- */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    toTop.classList.toggle("show", h.scrollTop > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  var navLinks = {};
  document.querySelectorAll(".pill-nav a").forEach(function (a) {
    navLinks[a.getAttribute("href").slice(1)] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.remove("active"); });
      var link = navLinks[entry.target.id];
      if (link) link.classList.add("active");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["home", "about", "education", "skills", "projects", "contact"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  /* ----- certificate lightbox (one at a time, Close button only) ----- */
  var certs = [
    { key: "ged",    src: "images/ged-credential.jpg", title: "GED Credential — High School Equivalency", sub: "OSSE, District of Columbia, USA · Total 674/800 · Studied at K Academy, Yangon" },
    { key: "cert-5",    src: "images/cert-python.jpg",   title: "Python Programming Class", sub: "YHA Computer Training Center · July 2026" },
    { key: "cert-4",    src: "images/cert-web-design-development.jpg",   title: "Web Design & Development (Fullstack)", sub: "YHA Computer Training Center · February 2026" },
    { key: "cert-3",    src: "images/cert-ict-foundation.jpg",   title: "ICT Foundation Course", sub: "YHA Computer Training Center · November 2025" },
    { key: "cert-6",    src: "images/cert-general-english-k-academy.jpg",   title: "General English (4 Skills) — Pre-Intermediate", sub: "K Academy · 12 August 2026" },
    { key: "cert-2",    src: "images/cert-pre-intermediate-english.jpg",   title: "Pre-Intermediate General English", sub: "Success Language Academy · 15 Sep – 13 Nov 2025 · 80 hours, 100% attendance" },
    { key: "cert-1",    src: "images/cert-elementary-english.jpg",   title: "Elementary General English", sub: "Success Language Academy · 30 Jun – 8 Sep 2025 · 80 hours, 100% attendance" },
    { key: "cert-8",    src: "images/cert-volunteer-nov-2026.jpg",   title: "Volunteer — Guidance on Front Stage", sub: "K Academy · 12 November 2026" }
  ];
  var lb = document.getElementById("certLightbox");
  var lbImg = document.getElementById("lbImg");
  var lbTitle = document.getElementById("lbTitle");
  var lbSub = document.getElementById("lbSub");
  var lbScroll = document.getElementById("lbScroll");
  var lbClose = document.getElementById("lbClose");
  var lastFocus = null;

  function openCert(key) {
    var cert = null;
    certs.forEach(function (c) { if (c.key === key) cert = c; });
    if (!cert) return;
    lastFocus = document.activeElement;
    lbScroll.scrollTop = 0; lbScroll.scrollLeft = 0;
    lbImg.src = cert.src;
    lbImg.alt = "Certificate: " + cert.title + " — " + cert.sub;
    lbTitle.textContent = cert.title;
    lbSub.textContent = cert.sub;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeCert() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll("[data-cert]").forEach(function (btn) {
    btn.addEventListener("click", function () { openCert(btn.getAttribute("data-cert")); });
  });
  lbClose.addEventListener("click", closeCert);

  /* ----- projects: View More inline expand ----- */
  document.querySelectorAll(".view-more-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrap = document.getElementById(btn.getAttribute("aria-controls"));
      if (!wrap) return;
      var open = wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.querySelector("span").textContent = open ? "View Less" : "View More";
    });
  });

  /* ----- carousels (projects + skills): arrows + pagination dots ----- */
  function initCarousel(viewportId, prevId, nextId, dotsId, cardSelector, label) {
    var viewport = document.getElementById(viewportId);
    var prevBtn = document.getElementById(prevId);
    var nextBtn = document.getElementById(nextId);
    var dotsBox = document.getElementById(dotsId);
    if (!viewport || !prevBtn || !nextBtn || !dotsBox) return;
    var cards = Array.prototype.slice.call(viewport.querySelectorAll(cardSelector));
    var dots = cards.map(function (card, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "proj-dot" + (i === 0 ? " active" : "");
      var title = card.querySelector("h3");
      d.setAttribute("aria-label", "Go to " + label + " " + (i + 1) + (title ? ": " + title.textContent : ""));
      d.addEventListener("click", function () { goTo(i); });
      dotsBox.appendChild(d);
      return d;
    });
    function step() {
      if (!cards.length) return viewport.clientWidth;
      var gap = parseFloat(getComputedStyle(viewport).columnGap) || 24;
      return cards[0].offsetWidth + gap;
    }
    function currentIndex() {
      var s = step();
      if (!s) return 0;
      var maxScroll = viewport.scrollWidth - viewport.clientWidth;
      if (maxScroll > 4 && viewport.scrollLeft >= maxScroll - 4) return cards.length - 1;
      return Math.max(0, Math.min(cards.length - 1, Math.round(viewport.scrollLeft / s)));
    }
    function goTo(i) {
      viewport.scrollTo({ left: i * step(), behavior: reduceMotion ? "auto" : "smooth" });
    }
    function syncControls() {
      var idx = currentIndex();
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
      var maxScroll = viewport.scrollWidth - viewport.clientWidth;
      prevBtn.disabled = viewport.scrollLeft <= 4;
      nextBtn.disabled = viewport.scrollLeft >= maxScroll - 4;
    }
    prevBtn.addEventListener("click", function () {
      viewport.scrollTo({ left: viewport.scrollLeft - step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    nextBtn.addEventListener("click", function () {
      viewport.scrollTo({ left: viewport.scrollLeft + step(), behavior: reduceMotion ? "auto" : "smooth" });
    });
    var ticking = false;
    viewport.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { syncControls(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", syncControls);
    syncControls();
  }
  initCarousel("projViewport", "projPrev", "projNext", "projDots", ".project-card", "project");
  initCarousel("skillViewport", "skillPrev", "skillNext", "skillDots", ".skill-card", "skill group");

  document.getElementById("year").textContent = new Date().getFullYear();
})();
