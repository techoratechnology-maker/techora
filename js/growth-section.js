/* TECHORA Growth / Journey Section JS */
(() => {
  const root = document.querySelector(".tg-section");
  if (!root) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll reveal.
  const revealItems = root.querySelectorAll(".tg-reveal");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .16, rootMargin: "0px 0px -6% 0px" });

  revealItems.forEach(el => revealObserver.observe(el));

  // Carousel navigation.
  const track = root.querySelector("[data-tg-track]");
  const prev = root.querySelector("[data-tg-prev]");
  const next = root.querySelector("[data-tg-next]");

  const step = () => {
    const card = track?.querySelector("[data-tg-card]");
    if (!card || !track) return 190;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "10");
    return card.getBoundingClientRect().width + gap;
  };

  prev?.addEventListener("click", () => {
    track.scrollBy({ left: -step(), behavior: "smooth" });
  });

  next?.addEventListener("click", () => {
    track.scrollBy({ left: step(), behavior: "smooth" });
  });

  // Premium pointer glow / tilt on post cards.
  if (!reduceMotion) {
    root.querySelectorAll("[data-tg-card]").forEach(card => {
      card.addEventListener("pointermove", event => {
        if (window.innerWidth < 760) return;

        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;

        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
        card.style.transform = `translateY(-8px) scale(1.035) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
})();
