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
  profiles: [
    { label: "GitHub", href: "https://github.com/Tariolle" },
    { label: "Scholar", href: "https://scholar.google.com/citations?user=z5QWV8kAAAAJ" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/florent-tariolle/" },
  ],
} as const;

export const mailto = `mailto:${profile.email}`;
