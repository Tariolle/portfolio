const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const header = document.querySelector<HTMLElement>("[data-site-header]");

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("is-compact", window.scrollY > 32);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const alignHashTarget = () => {
  const targetId = window.location.hash.slice(1);
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  window.requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start" });
    document.documentElement.style.removeProperty("scroll-behavior");
  });
};

void document.fonts.ready.then(alignHashTarget);

// [data-reveal] elements slide up 16px when their top crosses 88% of the viewport.
// The offset is only applied here, so content stays in place without JavaScript.
if (!reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("is-reveal-pending");
        revealObserver.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
    element.classList.add("is-reveal-pending");
    revealObserver.observe(element);
  });
}
