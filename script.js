(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (!motion.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

  // Animate once on entry without ever hiding content when scripts fail.
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!motion.matches) continue;
      entry.target.animate(
        [{ opacity: 0.55, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 420, easing: "cubic-bezier(.2,.65,.3,1)" }
      );
    }
  }, { threshold: 0.15 });

  for (const target of document.querySelectorAll("[data-reveal]")) observer.observe(target);
})();
