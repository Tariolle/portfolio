---
title: "DashVMC"
order: 10
year: "09.2026"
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
  alt: "A montage of the agent playing Geometry Dash live, switching from the color game feed to a grayscale reconstruction from FSQ tokens."
  caption: "The agent plays Geometry Dash live on my PC. The grayscale view is decoded from the FSQ tokens the transformer uses to summarize gameplay for the controller."
---

I used about two hours of gameplay to train an imitation policy, then refined it with PPO in rollouts from a frozen world model. The agent survived longer than the imitation baseline on three official levels and one held-out layout. It played at 60 FPS while a single RTX 2060 handled the game, screen recording, and model inference.
