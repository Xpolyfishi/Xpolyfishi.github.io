/* ==========================================================================
   Портфолио — интерактивность
   Меню, подсветка активного раздела, анимации, копирование email
   ========================================================================== */

(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var nav = document.getElementById("site-nav");
  var burger = document.getElementById("burger");
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------- Мобильное меню ------------------------- */

  function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove("open");
    burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
  }

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      burger.classList.toggle("active", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeMenu();
        burger.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  /* --------------------------- Фон шапки при скролле -------------------- */

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ------------------------ Активный пункт меню ------------------------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var linkById = {};

  navLinks.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    linkById[id] = link;
  });

  var sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.remove("active");
          });
          var active = linkById[entry.target.id];
          if (active) active.classList.add("active");
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* --------------------------- Появление блоков ------------------------- */

  var revealItems = document.querySelectorAll(".reveal");
  var skillFills = document.querySelectorAll(".skill-fill");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
    skillFills.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });

    var barObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var fill = entry.target;
          var index = Number(fill.dataset.index || 0);
          setTimeout(function () {
            fill.classList.add("is-visible");
          }, index * 90);
          observer.unobserve(fill);
        });
      },
      { threshold: 0.4 }
    );

    skillFills.forEach(function (fill, index) {
      fill.dataset.index = String(index % 5);
      barObserver.observe(fill);
    });
  }

  /* ------------------------------ Копирование --------------------------- */

  var copyBtn = document.getElementById("copy-email");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function fallbackCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-1000px";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy") || "";

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () {
            showToast("Email скопирован");
          },
          function () {
            showToast(fallbackCopy(text) ? "Email скопирован" : "Не удалось скопировать");
          }
        );
      } else {
        showToast(fallbackCopy(text) ? "Email скопирован" : "Не удалось скопировать");
      }
    });
  }

  /* -------------------------------- Год --------------------------------- */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
