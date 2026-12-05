// Header: compact after the first scroll step, which folds the nav name to "F. Tariolle",
// and takes the colors of the section under it (data-header-theme), so it stays legible.
const header = document.querySelector<HTMLElement>("[data-site-header]");
const themedSections = Array.from(document.querySelectorAll<HTMLElement>("[data-header-theme]"));
let headerFrame = 0;
const updateHeader = () => {
  headerFrame = 0;
  if (!header) return;
  header.classList.toggle("is-compact", window.scrollY > 24);
  const line = header.offsetHeight / 2;
  const under = themedSections.find((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top <= line && bottom > line;
  });
  header.dataset.theme = under?.dataset.headerTheme ?? "paper";
};
const requestHeaderUpdate = () => {
  if (!headerFrame) headerFrame = window.requestAnimationFrame(updateHeader);
};
window.addEventListener("scroll", requestHeaderUpdate, { passive: true });
window.addEventListener("resize", requestHeaderUpdate);
updateHeader();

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
