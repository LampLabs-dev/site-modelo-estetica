(() => {
  document.documentElement.classList.add("js");

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const closeNav = ({ restoreFocus = false } = {}) => {
    if (!toggle || !nav) return;
    const wasOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
    document.body.style.overflow = "";
    if (restoreFocus && wasOpen) toggle.focus();
  };

  const openNav = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
    nav.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) closeNav();
      else openNav();
    });

    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link) return;
      if (window.matchMedia("(max-width: 720px)").matches) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav({ restoreFocus: true });
    });
  }

  const setupReveals = () => {
    const reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;
    if (!reduceMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  };

  const setupFaq = () => {
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  };

  const setupCompare = () => {
    document.querySelectorAll(".compare").forEach((compare) => {
      const range = compare.querySelector(".compare-range");
      if (!range) return;

      const setPos = (value) => {
        const pos = Math.min(100, Math.max(0, value));
        compare.style.setProperty("--pos", `${pos}%`);
        range.value = String(Math.round(pos));
      };

      const posFromPointer = (event) => {
        const rect = compare.getBoundingClientRect();
        return ((event.clientX - rect.left) / rect.width) * 100;
      };

      range.addEventListener("input", () => setPos(Number(range.value)));

      compare.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        compare.setPointerCapture(event.pointerId);
        compare.classList.add("is-dragging");
        setPos(posFromPointer(event));
      });

      compare.addEventListener("pointermove", (event) => {
        if (!compare.hasPointerCapture(event.pointerId)) return;
        setPos(posFromPointer(event));
      });

      const stopDrag = () => compare.classList.remove("is-dragging");
      compare.addEventListener("pointerup", stopDrag);
      compare.addEventListener("pointercancel", stopDrag);
    });
  };

  const onSiteReady = () => {
    setupFaq();
    setupCompare();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  setupReveals();

  if (document.documentElement.dataset.siteReady === "true") {
    onSiteReady();
  } else {
    document.addEventListener("site:ready", onSiteReady, { once: true });
  }
})();
