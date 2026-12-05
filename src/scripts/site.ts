// Web fonts can shift layout after an initial #hash jump; realign once they are ready.
const alignHashTarget = () => {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return;
  window.requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start" });
    document.documentElement.style.removeProperty("scroll-behavior");
  });
};
void document.fonts.ready.then(alignHashTarget);
