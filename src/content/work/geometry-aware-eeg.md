---
title: "Geometry-Aware Joint‑Embedding EEG"
order: 20
year: "06.2026"
context: "Hackathon finalist · Top 5/25 teams"
details:
  - "650+ applicants · 100 participants"
  - "Top 5 of 25 teams"
links:
  - { label: "Code", href: "https://github.com/Tariolle/hello-worlds" }
  - { label: "Deck", href: "https://github.com/Tariolle/hello-worlds/blob/main/presentation/main.pdf" }
visual:
  # Transparent plot marks from the published deck's presentation/figures/riemann_latent.png.
  panels:
    title: "JEPA latent space"
    legend:
      - { label: "Normal", color: "#2f80ed" }
      - { label: "Abnormal", color: "#e74c3c" }
    items:
      - { image: "../../assets/work/eeg-poincare-sigreg-ambient.png", label: "SIGReg-ambient (ours)" }
      - { image: "../../assets/work/eeg-poincare-random-init.png", label: "Untrained encoder" }
      - { image: "../../assets/work/eeg-poincare-sigreg-tangent.png", label: "SIGReg-tangent" }
      - { image: "../../assets/work/eeg-poincare-peira-tangent.png", label: "PEIRA-tangent" }
  ratio: "3 / 2"
  plate: "white"
  alt: "Poincaré disks for SIGReg-ambient, an untrained encoder, SIGReg-tangent, and PEIRA-tangent. Blue points are normal EEG recordings and red points are abnormal recordings."
  caption: "Frozen EEG representations projected onto Poincaré disks using AIRM Riemannian t-SNE."
---

Selected as one of 100 participants from 650+ applicants for a Yann LeCun-sponsored, 24-hour hackathon on JEPAs and world models. Our team finished among the top five of 25 teams. Built a model that learns from unlabeled EEG recordings. Explored whether training that respects the curved geometry of covariance matrices leads to more structured representations.
