/* =========================================================
   Digital Grow Quick — interactions & animations
   ========================================================= */
(function () {
  "use strict";

  /* ---- Year in footer ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Sticky header shadow ---- */
  var header = document.getElementById("header");
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 10);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---- Mobile nav ---- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var revObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Animated counters ---- */
  var counters = document.querySelectorAll(".count");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-target")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window && counters.length) {
    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (c) { countObserver.observe(c); });
  } else {
    counters.forEach(function (c) {
      c.textContent = c.getAttribute("data-target") + (c.getAttribute("data-suffix") || "");
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".faq").forEach(function (faq) {
    var q = faq.querySelector(".faq-q");
    var a = faq.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", function () {
      var isOpen = faq.classList.contains("open");
      document.querySelectorAll(".faq.open").forEach(function (other) {
        if (other !== faq) {
          other.classList.remove("open");
          var oa = other.querySelector(".faq-a");
          if (oa) oa.style.maxHeight = null;
        }
      });
      if (isOpen) {
        faq.classList.remove("open");
        a.style.maxHeight = null;
      } else {
        faq.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ---- Testimonials slider ---- */
  var slides = document.getElementById("testiSlides");
  var nav = document.getElementById("testiNav");
  if (slides && nav) {
    var items = slides.children.length;
    var current = 0;
    var dots = [];
    for (var i = 0; i < items; i++) {
      (function (idx) {
        var dot = document.createElement("button");
        dot.className = "testi-dot" + (idx === 0 ? " active" : "");
        dot.setAttribute("aria-label", "Testimonial " + (idx + 1));
        dot.addEventListener("click", function () { goTo(idx); });
        nav.appendChild(dot);
        dots.push(dot);
      })(i);
    }
    function goTo(idx) {
      current = idx;
      slides.style.transform = "translateX(-" + idx * 100 + "%)";
      dots.forEach(function (d, di) { d.classList.toggle("active", di === idx); });
    }
    var autoplay = setInterval(function () { goTo((current + 1) % items); }, 6000);
    nav.addEventListener("click", function () { clearInterval(autoplay); });
  }

  /* ---- Forms (front-end only) ---- */
  function handleForm(formId, noteId, msg) {
    var form = document.getElementById(formId);
    var note = document.getElementById(noteId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var name = data.get("firstName") || data.get("name") || "there";
      if (note) {
        note.style.color = "#2e7d32";
        note.textContent = "✅ Thanks " + name + "! Your details were received. We'll get back to you soon.";
      }
      form.reset();
      setTimeout(function () { if (note) note.textContent = ""; }, 6000);
    });
  }
  handleForm("leadForm", "formNote");
  handleForm("contactForm", "contactNote");

  /* ---- Back to top ---- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
