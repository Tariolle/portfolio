---
title: "Opportunistic Target Selection"
order: 30
year: "05.2026"
context: "CAp 2026 · Accepted paper · Poster"
details:
  - "F. Tariolle · F. Yger"
  - "Accepted paper; poster at CAp 2026"
links:
  - { label: "arXiv", href: "https://arxiv.org/abs/2605.25663" }
  - { label: "Code", href: "https://github.com/Tariolle/opportunistic-target-selection" }
  - { label: "Poster", href: "https://github.com/Tariolle/opportunistic-target-selection/blob/main/poster/poster_beamer.pdf" }
visual:
  diagram: "ots-lock-in"
  ratio: "3 / 2"
  plate: "white"
  alt: "Confidence over SimBA iterations on ResNet-50. OTS locks onto a target at iteration 7 and succeeds at 1,557. The untargeted run reaches the 10,000-iteration limit without succeeding."
  caption: "OTS locks on at 7 and succeeds at 1,557 iterations. The untargeted run reaches the 10,000-iteration limit."
---

Developed a wrapper for score-based black-box adversarial attacks that uses early class-confidence signals to select a target, reducing class drift without gradient access. Evaluated 4,500 ImageNet attack runs across five classifiers. On ResNet-50, improved attack success by up to 27 percentage points and reduced censored-mean attack iterations by 43%.
