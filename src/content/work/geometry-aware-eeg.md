---
title: "Geometry-Aware Joint-Embedding EEG"
order: 20
year: "06.2026"
categories: ["research", "projects"]
labels: ["Research", "Project"]
context: "Hackathon finalist · Top 5/25 teams"
details:
  - "650+ applicants · 100 participants"
  - "Top 5 of 25 teams"
links:
  - { label: "Code", href: "https://github.com/Tariolle/hello-worlds" }
  - { label: "Deck", href: "https://github.com/Tariolle/hello-worlds/blob/main/presentation/main.pdf" }
visual:
  panels:
    - { image: "../../assets/work/eeg-poincare-sigreg-ambient.png", label: "SIGReg-ambient (ours)" }
    - { image: "../../assets/work/eeg-poincare-random-init.png", label: "Random-init (control)" }
    - { image: "../../assets/work/eeg-poincare-sigreg-tangent.png", label: "SIGReg-tangent" }
    - { image: "../../assets/work/eeg-poincare-peira-tangent.png", label: "PEIRA-tangent" }
  ratio: "4 / 3"
  plate: "paper"
  alt: "Four Poincaré-disk scatter plots of frozen EEG latents, one per regulariser, with normal recordings in blue and abnormal ones in red."
  caption: "Frozen EEG latents on Poincaré disks (AIRM Riemannian t-SNE) for four regularisers. Blue: normal, red: abnormal."
  credit: "Team work with C. Genninasca, Y. Frayce and H. du Pac de Marsoulies"
---

Selected as one of 100 participants from 650+ applicants for a Yann LeCun-sponsored, 24-hour hackathon on JEPAs and world models. Our team finished among the top five of 25 teams. Built a model that learns from unlabeled EEG recordings. Explored whether training that respects the curved geometry of covariance matrices leads to more structured representations.
