(() => {
  for (const image of document.querySelectorAll(".project-visual img")) {
    const showFallback = () => { image.hidden = true; };
    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  }

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (!Element.prototype.animate) return;

  const replay = document.querySelector(".motion-button");
  const studyType = document.querySelector(".art-type");
  const studyOrbits = document.querySelectorAll(".art-orbit");
  let animations = [];
  const syncMotionPreference = () => {
    if (replay) replay.hidden = !motion.matches;
    if (!motion.matches) {
      for (const animation of animations) animation.cancel();
      animations = [];
    }
  };
  if (replay && studyType) {
    syncMotionPreference();
    if (motion.addEventListener) motion.addEventListener("change", syncMotionPreference);
    replay.addEventListener("click", () => {
      if (!motion.matches) return;
      for (const animation of animations) animation.cancel();
      const timing = { duration: 680, easing: "cubic-bezier(.2,.65,.3,1)" };
      animations = [
        studyType.animate([{ opacity: 0.4, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], timing),
        ...Array.from(studyOrbits, (orbit, index) => orbit.animate(
          [{ opacity: 0.35, transform: "scale(.86)" }, { opacity: 1, transform: "none" }],
          { ...timing, delay: index * 85 }
        )),
      ];
    });
  }

  if (!motion.matches || !window.IntersectionObserver) return;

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
