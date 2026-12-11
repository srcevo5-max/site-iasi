// Iași – orașul celor șapte coline: shared behaviour
(function () {
  "use strict";

  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Back-to-top button
  const toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("visible", window.scrollY > 500);
    });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
    });
  }

  // Reveal elements on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("shown"); });
  }

  // Interactive panorama of the seven hills (home page)
  const hills = document.querySelectorAll(".panorama .hill");
  const info = document.getElementById("hill-info");
  if (hills.length && info) {
    const title = info.querySelector("h3");
    const text = info.querySelector("p");

    function selectHill(hill) {
      hills.forEach(function (h) {
        h.classList.remove("active");
        h.setAttribute("aria-pressed", "false");
      });
      hill.classList.add("active");
      hill.setAttribute("aria-pressed", "true");
      title.textContent = hill.dataset.name;
      text.textContent = hill.dataset.desc + " ";
      const link = document.createElement("a");
      link.href = "coline.html#" + hill.dataset.id;
      link.textContent = "Află mai mult →";
      text.appendChild(link);
    }

    hills.forEach(function (hill) {
      hill.addEventListener("click", function () { selectHill(hill); });
      hill.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectHill(hill);
        }
      });
    });
  }
})();
