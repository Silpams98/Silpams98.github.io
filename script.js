/* ============================================================
   Portfolio interactions
   ============================================================ */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: shadow on scroll ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("menuToggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById("typed");
  if (typedEl && !reduceMotion) {
    const words = ["reliable.", "observable.", "resilient.", "always on.", "fast."];
    let wi = 0, ci = 0, deleting = false;
    const tick = () => {
      const word = words[wi];
      typedEl.textContent = word.slice(0, ci);
      if (!deleting && ci < word.length) {
        ci++;
        setTimeout(tick, 90);
      } else if (!deleting && ci === word.length) {
        deleting = true;
        setTimeout(tick, 1600);
      } else if (deleting && ci > 0) {
        ci--;
        setTimeout(tick, 45);
      } else {
        deleting = false;
        wi = (wi + 1) % words.length;
        setTimeout(tick, 350);
      }
    };
    tick();
  } else if (typedEl) {
    typedEl.textContent = "reliable.";
  }

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    ".section-head, .about-grid, .skill-card, .tl-item, .cred-col, .contact-lead, .contact .btn, .contact-socials"
  );
  revealTargets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min((i % 6) * 60, 300) + "ms";
  });
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Animated stat counters ---------- */
  const stats = document.querySelectorAll(".stat-num");
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const isFloat = target % 1 !== 0;
    const duration = 1400;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = (isFloat ? val.toFixed(2) : Math.floor(val)) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = (isFloat ? target.toFixed(2) : target) + suffix;
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && !reduceMotion) {
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            runCounter(e.target);
            so.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    stats.forEach((el) => so.observe(el));
  } else {
    stats.forEach((el) => {
      el.textContent = el.dataset.target + (el.dataset.suffix || "");
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window) {
    const no = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            navAnchors.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === "#" + id)
            );
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => no.observe(s));
  }

  /* ---------- Hide résumé links until assets/resume.pdf exists ---------- */
  // Avoids a 404 when no résumé has been added yet. The links reappear
  // automatically once assets/resume.pdf is present.
  const resumeLinks = document.querySelectorAll(".resume-link");
  const resumeSep = document.querySelector(".resume-sep");
  if (resumeLinks.length) {
    fetch("assets/silpa_ms_sre_resume.pdf", { method: "HEAD" })
      .then((r) => {
        if (!r.ok) hideResume();
      })
      .catch(hideResume);
  }
  function hideResume() {
    resumeLinks.forEach((el) => (el.style.display = "none"));
    if (resumeSep) resumeSep.style.display = "none";
  }

  /* ---------- Cursor glow (desktop only) ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    let x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
      glow.style.opacity = "1";
    });
    const loop = () => {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    loop();
  }
})();
