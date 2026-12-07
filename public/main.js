// Chou Tùng Đạt — portfolio interactions
(function () {
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- typed hero greeting ---
  var greetingEl = document.getElementById("typed-greeting");
  var nameEl = document.getElementById("typed-name");
  var caretEl = document.getElementById("typed-caret");

  if (greetingEl && nameEl && caretEl) {
    if (prefersReduced) {
      caretEl.classList.add("done");
    } else {
      var greetingText = greetingEl.textContent;
      var nameText = nameEl.textContent;
      greetingEl.textContent = "";
      nameEl.textContent = "";

      var gi = 0;
      var ni = 0;

      function typeGreeting() {
        if (gi <= greetingText.length) {
          greetingEl.textContent = greetingText.slice(0, gi);
          gi += 1;
          window.setTimeout(typeGreeting, 60);
        } else {
          window.setTimeout(typeName, 320);
        }
      }

      function typeName() {
        if (ni <= nameText.length) {
          nameEl.textContent = nameText.slice(0, ni);
          ni += 1;
          window.setTimeout(typeName, 85);
        } else {
          window.setTimeout(function () {
            caretEl.classList.add("done");
          }, 900);
        }
      }

      window.setTimeout(typeGreeting, 450);
    }
  }

  // --- scroll reveal ---
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // --- header state on scroll ---
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // --- mobile menu ---
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function closeMenu() {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }
})();