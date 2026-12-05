---
title: "DashVMC"
order: 10
year: "09.2026"
categories: ["research", "publications"]
labels: ["Publication", "Research"]
context: "PTA workshop · NeurIPS 2026 · Accepted paper · Poster"
details:
  - "F. Tariolle · F. Yger"
  - "Accepted paper; poster at the PTA workshop, NeurIPS 2026"
  - "Two hours of gameplay · 60 FPS on an RTX 2060"
links:
  - { label: "arXiv", href: "https://arxiv.org/abs/2609.40003" }
  - { label: "Demo", href: "https://tariolle.com/dash-vmc/" }
  - { label: "Code", href: "https://github.com/Tariolle/dash-vmc" }
visual:
  video: "/media/dash-vmc-loop.mp4"
  image: "../../assets/work/dash-vmc-poster.png"
  ratio: "16 / 9"
  plate: "ink"
  alt: "Live Geometry Dash play on an official level; a wipe reveals the agent's grayscale view of the same frames."
  caption: "Live play from pixels, wiping into the agent's grayscale model view."
  credit: "Footage: Geometry Dash, RobTop Games"
---

Developed a world-model agent for live Geometry Dash control from pixels, refining a behaviour-cloned policy with PPO entirely in frozen-model rollouts. Trained offline on approximately two hours of gameplay; improved survival over cloning on three official levels and a held-out layout, with 60-FPS control on an RTX 2060.
