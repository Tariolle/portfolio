import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

const startAnimations = () => {
  const latentField = document.querySelector<HTMLElement>("[data-latent-field]");

  if (latentField) {
    gsap.from(latentField, { opacity: 0, duration: 1.2, ease: "power3.out" });
  }

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      y: 16,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true,
      },
    });
  });
};

if (!reducedMotion) {
  startAnimations();
}

const githubStarCacheTtl = 10 * 60 * 1000;

document.querySelectorAll<HTMLElement>("[data-github-repo]").forEach(async (label) => {
  const repository = label.dataset.githubRepo;
  const fallbackCount = Number(label.dataset.githubStars);
  if (!repository || !Number.isInteger(fallbackCount)) return;

  const cacheKey = `portfolio:github-stars:${repository}`;
  let displayedCount = fallbackCount;
  let checkedAt = 0;

  const saveCache = (count: number) => {
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ count, checkedAt: Date.now() }));
    } catch {
      // Storage can be unavailable in restricted browsing modes.
    }
  };

  try {
    const cachedValue = localStorage.getItem(cacheKey);
    if (cachedValue) {
      const cached = JSON.parse(cachedValue);
      if (
        typeof cached.count === "number" &&
        Number.isInteger(cached.count) &&
        typeof cached.checkedAt === "number" &&
        Number.isFinite(cached.checkedAt)
      ) {
        displayedCount = cached.count;
        checkedAt = cached.checkedAt;
        label.textContent = `${cached.count.toLocaleString("en-US")} stars`;
      }
    }
  } catch {
    // The static count remains visible when storage is unavailable or invalid.
  }

  if (Date.now() - checkedAt < githubStarCacheTtl) return;

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

    const data = await response.json();
    if (!Number.isInteger(data.stargazers_count)) throw new Error("Invalid GitHub response");

    displayedCount = data.stargazers_count;
    label.textContent = `${data.stargazers_count.toLocaleString("en-US")} stars`;
    saveCache(data.stargazers_count);
  } catch {
    // Keep the last value and avoid retrying until the next cache window.
    saveCache(displayedCount);
  }
});
