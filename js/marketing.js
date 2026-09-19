/* HERO + SERVICES JS */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Page/hero entrance
  const revealItems = document.querySelectorAll(".mk-reveal");
  requestAnimationFrame(() => {
    revealItems.forEach((el, i) => {
      setTimeout(() => el.classList.add("is-visible"), 60 + i * 35);
    });
  });

  // Services heading + cards enter only when the user scrolls to them.
  const sectionHead = document.querySelector("[data-section-head]");
  const serviceCards = [...document.querySelectorAll("[data-service-card]")];

  const serviceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      if (entry.target === sectionHead) {
        entry.target.classList.add("is-visible");
      } else {
        const index = serviceCards.indexOf(entry.target);
        const delay = index === 0 || index === 2 ? 80 : 190;
        setTimeout(() => entry.target.classList.add("is-visible"), delay);
      }

      serviceObserver.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -7% 0px" });

  if (sectionHead) serviceObserver.observe(sectionHead);
  serviceCards.forEach(card => serviceObserver.observe(card));

  // Hero cursor glow
  const hero = document.querySelector("[data-hero]");
  const cursorGlow = document.querySelector("[data-cursor-glow]");

  if (hero && cursorGlow && !reduceMotion) {
    hero.addEventListener("pointermove", event => {
      const rect = hero.getBoundingClientRect();
      cursorGlow.style.left = `${event.clientX - rect.left}px`;
      cursorGlow.style.top = `${event.clientY - rect.top}px`;
    });
  }

  // Stronger but still premium 3D movement on the hero visual.
  const zone = document.querySelector("[data-tilt-zone]");
  const visualCard = document.querySelector("[data-tilt-card]");

  if (zone && visualCard && !reduceMotion) {
    zone.addEventListener("pointermove", event => {
      if (window.innerWidth < 900) return;
      const rect = zone.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;

      visualCard.style.transform =
        `rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translate3d(${x * 12}px, ${y * 8}px, 18px)`;
    });

    zone.addEventListener("pointerleave", () => {
      visualCard.style.transform = "";
    });
  }

  // Small scroll parallax for the hero visual.
  if (visualCard && !reduceMotion) {
    const parallax = () => {
      if (window.innerWidth < 900) {
        visualCard.style.setProperty("--scrollY", "0px");
        return;
      }
      const y = Math.min(window.scrollY, 650);
      visualCard.style.marginTop = `${y * 0.035}px`;
    };
    parallax();
    window.addEventListener("scroll", parallax, { passive: true });
  }

  // "Mass" interactive service-card hover:
  // local spotlight + perspective tilt based on cursor position.
  serviceCards.forEach(card => {
    if (reduceMotion) return;

    card.addEventListener("pointermove", event => {
      if (window.innerWidth < 760) return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 8;
      const ry = (px - 0.5) * 10;

      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
      card.style.transform = `translateY(-12px) scale(1.025) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("is-visible")) {
        card.style.transform = "translateX(0) rotateY(0) scale(1)";
      } else {
        card.style.transform = "";
      }
    });
  });
})();
