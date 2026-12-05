// Identity and contact details reused across the site. Edit here, not in components.
export const profile = {
  name: "Florent Tariolle",
  email: "florent.tariolle@gmail.com",
  description:
    "Florent Tariolle works on representation learning, world models, reinforcement learning, and self-supervised learning.",
  statement: "I build deep neural networks that think, predict and act.",
  topics: ["World models", "Self-supervised learning", "Reinforcement learning"],
  role: "Deep learning research",
  location: "Rouen, France",
  // Read as one sentence in the hero: "{degree} at {article} {school}", joined with "and".
  education: [
    { degree: "Engineering student in Computer Science and AI", school: "INSA Rouen Normandy", href: "https://www.insa-rouen.fr/" },
    { degree: "Master's student in Machine Learning for AI", article: "the", school: "University of Rouen Normandy", href: "https://mastersd.univ-rouen.fr/mlai.php" },
  ],
  // Approved wording. Only `link.label` is linked, to `link.href`.
  upcoming: {
    text: "Incoming Research Intern at Forgis, Zurich (Apr–Sep 2027)",
    link: { label: "Forgis", href: "https://www.forgis.com/" },
  },
  // Credibility strip under the hero. Every figure comes from src/content (work items and about.md).
  highlights: [
    { value: "2", label: "Accepted papers", detail: "NeurIPS 2026 workshop · CAp 2026" },
    { value: "10+", label: "Patent applications", detail: "From research at InterDigital" },
    { value: "100K", label: "Monthly active users", detail: "Rose, at peak" },
    { value: "PyTorch", label: "Ecosystem project", detail: "VisualTorch, maintainer" },
  ],
  profiles: [
    { label: "GitHub", href: "https://github.com/Tariolle" },
    { label: "Scholar", href: "https://scholar.google.com/citations?user=z5QWV8kAAAAJ" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/florent-tariolle/" },
  ],
  // Synced at build time from Tariolle/curriculum-vitae (scripts/sync-cv.mjs).
  cv: { label: "CV", href: "/cv.pdf" },
} as const;

export const mailto = `mailto:${profile.email}`;
