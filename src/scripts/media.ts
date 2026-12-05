// Muted loops play while at least a third of them is visible and pause off-screen.
// Under prefers-reduced-motion they stay on their poster until the visitor presses Play.
// A visitor's explicit pause is respected until they press Play again.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll<HTMLVideoElement>("[data-inview-video]").forEach((video) => {
  const toggle = video.parentElement?.querySelector<HTMLButtonElement>("[data-video-toggle]");
  const label = toggle?.querySelector<HTMLElement>(".media-toggle-text");
  const title = toggle?.getAttribute("aria-label")?.replace(/^Play /, "") ?? "video";
  let userPaused = reducedMotion;
  let inView = false;

  const sync = () => {
    const playing = !video.paused;
    toggle?.toggleAttribute("data-playing", playing);
    toggle?.setAttribute("aria-label", `${playing ? "Pause" : "Play"} ${title}`);
    if (label) label.textContent = playing ? "Pause" : "Play";
  };

  const play = () => void video.play().catch(() => sync());

  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);

  toggle?.addEventListener("click", () => {
    if (video.paused) {
      userPaused = false;
      play();
    } else {
      userPaused = true;
      video.pause();
    }
  });

  new IntersectionObserver(
    ([entry]) => {
      inView = entry?.isIntersecting ?? false;
      if (inView && !userPaused) play();
      if (!inView) video.pause();
    },
    { threshold: 0.35 },
  ).observe(video);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause();
    else if (inView && !userPaused) play();
  });

  sync();
});
