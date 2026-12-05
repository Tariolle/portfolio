---
title: "Opportunistic Target Selection"
order: 30
year: "05.2026"
categories: ["research", "publications"]
labels: ["Publication", "Research"]
context: "CAp 2026 · Accepted paper · Poster"
details:
  - "F. Tariolle · F. Yger"
  - "Accepted paper; poster at CAp 2026"
links:
  - { label: "arXiv", href: "https://arxiv.org/abs/2605.25663" }
  - { label: "Code", href: "https://github.com/Tariolle/opportunistic-target-selection" }
  - { label: "Poster", href: "https://github.com/Tariolle/opportunistic-target-selection/blob/main/poster/poster_beamer.pdf" }
visual:
  image: "../../assets/work/ots-lockin.png"
  ratio: "4 / 3"
  plate: "white"
  alt: "Confidence over attack iterations for SimBA on ResNet-50: the locked target's confidence rises and crosses the true class at iteration 1557, while the untargeted run needs 10000 iterations."
  caption: "Lock-in dynamics, SimBA on ResNet-50: target locked at iteration 7, success at 1,557 vs 10,000 untargeted."
  credit: "Figure from the CAp 2026 poster"
---

Developed a wrapper for score-based black-box adversarial attacks that uses early class-confidence signals to select a target, reducing class drift without gradient access. Evaluated 4,500 ImageNet attack runs across five classifiers. On ResNet-50, improved attack success by up to 27 percentage points and reduced censored-mean attack iterations by 43%.
