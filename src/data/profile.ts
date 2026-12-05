// Identity and contact details reused across the site. Edit here, not in components.
export const profile = {
  name: "Florent Tariolle",
  shortName: "F. Tariolle",
  email: "florent.tariolle@gmail.com",
  description:
    "Florent Tariolle works on representation learning, world models, reinforcement learning, and self-supervised learning.",
  statement: "I build deep neural networks that think, predict and act.",
  topics: ["World models", "Self-supervised learning", "Reinforcement learning"],
  role: "Deep learning research",
  location: "Rouen, France",
  education: [
    { degree: "Engineering student in Computer Science and AI", school: "INSA Rouen Normandy", href: "https://www.insa-rouen.fr/" },
    { degree: "Master's student in Machine Learning for AI", school: "the University of Rouen Normandy", href: "https://mastersd.univ-rouen.fr/mlai.php" },
  ],
  // Approved wording. Only `link.label` is linked, to `link.href`.
  upcoming: {
    text: "Incoming Research Intern — Forgis, Zurich (Apr–Sep 2027)",
    link: { label: "Forgis", href: "https://www.forgis.com/" },
  },
  // Credibility strip under the hero. Every figure comes from src/content (work items and about.md).
  highlights: [
    { value: "2", label: "Accepted papers", detail: "NeurIPS 2026 workshop · CAp 2026" },
    { value: "10+", label: "Patent applications", detail: "From research at InterDigital" },
    { value: "100K", label: "Monthly active users", detail: "Rose, at peak" },
    { value: "Top 5", label: "Of 25 teams", detail: "JEPA & world-models hackathon" },
  ],
  profiles: [
    { label: "GitHub", href: "https://github.com/Tariolle" },
    { label: "Scholar", href: "https://scholar.google.com/citations?user=z5QWV8kAAAAJ" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/florent-tariolle/" },
  ],
} as const;

export const mailto = `mailto:${profile.email}`;
