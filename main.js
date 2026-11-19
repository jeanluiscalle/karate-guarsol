/* Karate Guarsol — main.js (IIFE, sin módulos) */
(function () {
  "use strict";

  var brand = window.__BRAND__ || {};
  var root = document.documentElement;
  root.classList.remove("no-js");

  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Splash ---------- */
  function initSplash() {
    var splash = document.querySelector("[data-splash]");
    if (!splash) return;
    var hide = function () { splash.classList.add("is-out"); };
    if (document.readyState === "complete") setTimeout(hide, 500);
    else window.addEventListener("load", function () { setTimeout(hide, 300); });
    setTimeout(hide, 2600);
  }

  /* ---------- Contact links (WhatsApp si existe, si no Messenger) ---------- */
  function initContact() {
    if (!brand.whatsapp) return;
    var url = "https://wa.me/" + String(brand.whatsapp).replace(/\D/g, "") +
      "?text=" + encodeURIComponent(brand.whatsappMessage || "");
    document.querySelectorAll("[data-contact]").forEach(function (a) {
      a.href = url;
      if (a.textContent.indexOf("Messenger") > -1) a.textContent = "Escribir por WhatsApp";
      if (a.classList.contains("float-cta")) a.setAttribute("aria-label", "Escríbenos por WhatsApp");
    });
  }

  /* ---------- Nav ---------- */
  function initNav() {
    var nav = document.querySelector("[data-nav]");
    var burger = document.querySelector("[data-burger]");
    var floatCta = document.querySelector(".float-cta");
    if (!nav) return;

    var onScroll = function () {
      var y = window.scrollY;
      nav.classList.toggle("is-scrolled", y > 30);
      if (floatCta) floatCta.classList.toggle("is-shown", y > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var close = function () {
      nav.classList.remove("is-open");
      if (burger) { burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Abrir menú"); }
      document.body.style.overflow = "";
    };
    if (burger) {
      burger.addEventListener("click", function () {
        var open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        burger.setAttribute("aria-expanded", String(open));
        burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
        document.body.style.overflow = open ? "hidden" : "";
      });
    }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    // Anchors with offset
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      close();
      var offset = id === "#inicio" ? 0 : 64;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reduced ? "auto" : "smooth" });
    });

    // Current section highlight
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle("is-current", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    links.forEach(function (l) { var s = document.querySelector(l.getAttribute("href")); if (s) io.observe(s); });
  }

  /* ---------- Reveals ---------- */
  function initReveals() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ---------- Count-up ---------- */
  function initCounters() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = parseInt(el.getAttribute("data-count"), 10), t0 = null, dur = 1400;
        var step = function (t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / dur, 1);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = "0";
        requestAnimationFrame(step);
      });
    }, { threshold: 0.05 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Schedule filter ---------- */
  function initSchedule() {
    var wrap = document.querySelector("[data-filters]");
    var board = document.querySelector("[data-board]");
    if (!wrap || !board) return;
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      wrap.querySelectorAll("[data-filter]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      board.querySelectorAll(".slot").forEach(function (s) {
        var levels = (s.getAttribute("data-level") || "").split(" ");
        s.classList.toggle("is-dim", f !== "all" && levels.indexOf(f) === -1);
      });
    });
  }

  /* ---------- Belt path (signature) ---------- */
  function initBelt() {
    var section = document.querySelector("[data-belt]");
    if (!section) return;
    var bar = section.querySelector(".belt-bar");
    var steps = Array.prototype.slice.call(section.querySelectorAll("[data-belt-steps] li"));
    var colors = steps.map(function (li) { return li.style.getPropertyValue("--c").trim(); });
    var last = -1;

    var update = function () {
      if (window.innerWidth <= 900) return;
      var r = section.getBoundingClientRect();
      var total = section.offsetHeight - window.innerHeight;
      var p = Math.min(Math.max(-r.top / total, 0), 1);
      var idx = Math.min(steps.length - 1, Math.floor(p * steps.length));
      bar.style.setProperty("--p", (6 + p * 94).toFixed(2) + "%");
      section.querySelector(".belt-fill").style.setProperty("--p", (6 + p * 94).toFixed(2) + "%");
      section.querySelector(".belt-knot").style.setProperty("--p", (6 + p * 94).toFixed(2) + "%");
      if (idx !== last) {
        last = idx;
        bar.style.setProperty("--belt", colors[idx] === "#111" ? "#2a2522" : colors[idx]);
        steps.forEach(function (li, i) { li.classList.toggle("is-on", i <= idx); });
      }
    };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Hero parallax ---------- */
  function initParallax() {
    var els = document.querySelectorAll("[data-parallax]");
    if (!els.length || reduced) return;
    var run = function () {
      var y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      els.forEach(function (el) {
        el.style.transform = "translate3d(0," + (y * parseFloat(el.getAttribute("data-parallax"))).toFixed(1) + "px,0)";
      });
    };
    window.addEventListener("scroll", function () { requestAnimationFrame(run); }, { passive: true });
  }

  /* ---------- Tilt + glow on sensei cards ---------- */
  function initTilt() {
    if (!canHover) return;
    document.querySelectorAll(".tilt").forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transform = "perspective(1000px) rotateX(" + ((0.5 - y) * 6).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 6).toFixed(2) + "deg)";
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      card.addEventListener("mouseout", function (e) {
        if (!card.contains(e.relatedTarget)) card.style.transform = "";
      });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  function initMagnetic() {
    if (!canHover) return;
    document.querySelectorAll(".magnetic").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px)";
      });
      b.addEventListener("mouseout", function (e) { if (!b.contains(e.relatedTarget)) b.style.transform = ""; });
    });
  }

  /* ---------- GSAP polish (opcional) ---------- */
  function initGsap() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    var fig = document.querySelector(".dojo-figure img");
    if (fig) gsap.fromTo(fig, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: 0.6 } });
  }

  function initYear() {
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function boot() {
    safe(initSplash, "initSplash");
    safe(initContact, "initContact");
    safe(initNav, "initNav");
    safe(initReveals, "initReveals");
    safe(initCounters, "initCounters");
    safe(initSchedule, "initSchedule");
    safe(initBelt, "initBelt");
    safe(initParallax, "initParallax");
    safe(initTilt, "initTilt");
    safe(initMagnetic, "initMagnetic");
    safe(initGsap, "initGsap");
    safe(initYear, "initYear");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
