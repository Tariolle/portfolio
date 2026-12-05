// Facts for the DashVMC project page (/dash-vmc/). Every number is copied from the camera-ready
// paper (arXiv 2609.40003, PTA workshop at NeurIPS 2026); the table or section it comes from is
// noted next to it. Edit values here, not in components.
import type { ImageMetadata } from "astro";
import dreamEmptyLevel from "../assets/dash-vmc/dream-empty-level.jpg";
import dreamEndlessEnding from "../assets/dash-vmc/dream-endless-ending.jpg";
import dreamImpossibleObstacle from "../assets/dash-vmc/dream-impossible-obstacle.jpg";
import dreamImpossibleState from "../assets/dash-vmc/dream-impossible-state.jpg";
import dreamInfiniteReplication from "../assets/dash-vmc/dream-infinite-replication.jpg";
import liveFrame from "../assets/dash-vmc/see-1-frame.png";
import liveCrop from "../assets/dash-vmc/see-2-crop.png";
import liveEdges from "../assets/dash-vmc/see-3-edges.png";
import liveInput from "../assets/dash-vmc/see-4-input.png";

export const dashVmc = {
  title: "DashVMC",
  paperTitle: "DashVMC: Real-Time Discrete World Model Control in Geometry Dash",
  authors: "Florent Tariolle, Florian Yger",
  venue: { label: "PTA workshop, NeurIPS 2026", href: "https://ptaworkshop.github.io/" },
  paper: { label: "Read the paper", href: "https://arxiv.org/abs/2609.40003" },
  code: { label: "Code", href: "https://github.com/Tariolle/dash-vmc" },
  // The model files stay on the project's GitHub Pages site; the page loads them on request.
  modelBaseUrl: "https://tariolle.github.io/dash-vmc/static/models/v7/",
  // manifest.json lists 64.4 MB of model files; the ONNX Runtime WebAssembly binary adds 23.7 MB.
  download: { megabytes: 88 },
  citation: `@misc{tariolle2026dashvmc,
  title  = {DashVMC: Real-Time Discrete World Model Control in Geometry Dash},
  author = {Florent Tariolle and Florian Yger},
  year   = {2026},
  eprint = {2609.40003},
  archivePrefix = {arXiv},
  note   = {PTA workshop, NeurIPS 2026},
  url    = {https://arxiv.org/abs/2609.40003}
}`,
} as const;

// What the agent sees: the preprocessing steps from one live frame to the model input.
export const perception: readonly { image: ImageMetadata; label: string; detail: string }[] = [
  { image: liveFrame, label: "Screen capture", detail: "The game window, as a player sees it" },
  { image: liveCrop, label: "Square crop", detail: "The area ahead of the avatar" },
  { image: liveEdges, label: "Edge map", detail: "Sobel edges keep geometry, drop color" },
  { image: liveInput, label: "Model input", detail: "64 × 64 pixels, encoded as 64 tokens" },
];

// Table "Live survival on all five layouts": mean frames survived in the live game.
// No-op: 10 attempts, shared across seeds. BC and PPO: 25 attempts per seed (43, 44, 45).
// delta = PPO minus its exact BC parent, with the 95% attempt-level bootstrap interval.
export interface SurvivalLevel {
  level: string;
  note?: string;
  noop: number;
  seeds: readonly { seed: number; bc: number; ppo: number; delta: number; ci: readonly [number, number] }[];
}

export const survival: readonly SurvivalLevel[] = [
  {
    level: "Stereo Madness",
    noop: 46.2,
    seeds: [
      { seed: 43, bc: 120.2, ppo: 280.1, delta: 159.9, ci: [122.7, 195.4] },
      { seed: 44, bc: 130.6, ppo: 280.4, delta: 149.8, ci: [116.8, 180.6] },
      { seed: 45, bc: 156.0, ppo: 308.8, delta: 152.8, ci: [106.7, 199.8] },
    ],
  },
  {
    level: "Back on Track",
    noop: 63.4,
    seeds: [
      { seed: 43, bc: 123.5, ppo: 260.0, delta: 136.5, ci: [98.8, 174.4] },
      { seed: 44, bc: 111.1, ppo: 195.9, delta: 84.8, ci: [31.9, 139.6] },
      { seed: 45, bc: 120.2, ppo: 209.4, delta: 89.2, ci: [34.6, 147.2] },
    ],
  },
  {
    level: "Polargeist",
    noop: 41.5,
    seeds: [
      { seed: 43, bc: 52.4, ppo: 65.2, delta: 12.8, ci: [-0.2, 28.6] },
      { seed: 44, bc: 49.0, ppo: 68.3, delta: 19.4, ci: [3.0, 39.0] },
      { seed: 45, bc: 46.2, ppo: 63.1, delta: 16.8, ci: [5.7, 31.5] },
    ],
  },
  {
    level: "Stereo Madness Copy",
    note: "Starts in ship form",
    noop: 135.0,
    seeds: [
      { seed: 43, bc: 366.8, ppo: 435.6, delta: 68.8, ci: [-33.3, 166.1] },
      { seed: 44, bc: 285.7, ppo: 495.8, delta: 210.1, ci: [127.9, 285.5] },
      { seed: 45, bc: 299.4, ppo: 546.8, delta: 247.4, ci: [167.6, 320.7] },
    ],
  },
  {
    level: "Stereo INSANE Nerfed",
    note: "Held out from training",
    noop: 46.1,
    seeds: [
      { seed: 43, bc: 104.8, ppo: 290.4, delta: 185.5, ci: [151.1, 217.6] },
      { seed: 44, bc: 102.1, ppo: 342.8, delta: 240.6, ci: [200.8, 280.2] },
      { seed: 45, bc: 97.8, ppo: 266.7, delta: 168.8, ci: [115.4, 223.9] },
    ],
  },
];

// Section "Live control at game speed": 5,000 capture-to-action measurements on an RTX 2060
// while the same GPU renders the game. The 60 FPS frame period is 16.67 ms.
export const liveLoop = {
  budgetMs: 16.67,
  meanMs: 12.018,
  p99Ms: 14.913,
  overBudgetShare: "0.22%",
} as const;

// Table "Batch-1 native imagined-transition latency on an RTX 2060" (mean of two runs, ms).
// IRIS and DIAMOND use their released Pong checkpoints: this compares cost, not quality.
export const transitionLatency: readonly { model: string; ms: number }[] = [
  { model: "DashVMC", ms: 11.05 },
  { model: "DIAMOND", ms: 49.3 },
  { model: "IRIS", ms: 177.83 },
];

// Table "Recorded-action rollout diagnostics": decoder-space PSNR against the recorded frames.
export const rolloutFidelity = { oneStepDb: 32.83, oneScreenDb: 19.99, screenSteps: 45 } as const;

// Dream continuations past the training horizon that break, captioned from the original project page.
export const dreamFailures: readonly { video: string; poster: ImageMetadata; label: string; detail: string }[] = [
  {
    video: "/media/dash-vmc/dream-infinite-replication.mp4",
    poster: dreamInfiniteReplication,
    label: "Infinite replication",
    detail: "The ship ends up in a corridor that repeats the same blocks forever.",
  },
  {
    video: "/media/dash-vmc/dream-empty-level.mp4",
    poster: dreamEmptyLevel,
    label: "Empty level",
    detail: "The pillars vanish and the cube runs on across an empty floor.",
  },
  {
    video: "/media/dash-vmc/dream-endless-ending.mp4",
    poster: dreamEndlessEnding,
    label: "Endless ending",
    detail: "A plausible opening of platforms and spikes fades into an empty floor that never ends.",
  },
  {
    video: "/media/dash-vmc/dream-impossible-state.mp4",
    poster: dreamImpossibleState,
    label: "Impossible state",
    detail: "Spikes and a wall appear where no input can survive them.",
  },
  {
    video: "/media/dash-vmc/dream-impossible-obstacle.mp4",
    poster: dreamImpossibleObstacle,
    label: "Impossible obstacle",
    detail: "A staircase rises from floor to ceiling, leaving the ship no way through.",
  },
];
