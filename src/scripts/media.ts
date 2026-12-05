// Muted loops play while at least a third of them is visible and pause off-screen.
// Under prefers-reduced-motion they stay on their poster until the visitor starts playback.
// A visitor's explicit pause is respected until they resume playback.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll<HTMLVideoElement>("[data-inview-video]").forEach((video) => {
  const toggle = video.parentElement?.querySelector<HTMLButtonElement>("[data-video-toggle]");
  if (!toggle) return;

  const title = toggle.dataset.videoToggle;
  let userPaused = reducedMotion;
  let inView = false;

  const sync = () => {
    const playing = !video.paused;
    toggle.toggleAttribute("data-playing", playing);
    toggle.setAttribute("aria-label", `${playing ? "Pause" : "Play"} ${title} video`);
  };

  const play = () => void video.play().catch(() => sync());

  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);

  toggle.addEventListener("click", () => {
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
