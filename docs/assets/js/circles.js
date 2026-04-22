(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Mobile nav toggle ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.setAttribute("data-open", open ? "false" : "true");
    });

    // Close when a nav link is tapped (mobile).
    nav.addEventListener("click", function (e) {
      var target = e.target;
      if (target && target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        nav.setAttribute("data-open", "false");
      }
    });
  }

  // ---------- Scroll-in circle animation ----------
  var targets = document.querySelectorAll(".js-animate");

  if (!targets.length) return;

  if (reduceMotion || typeof IntersectionObserver === "undefined") {
    targets.forEach(function (el) {
      el.classList.add("in-view");
    });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  targets.forEach(function (el) {
    io.observe(el);
  });
})();
