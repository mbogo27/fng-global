export const blogGradients: Record<string, string> = {
  "conflict-management": "from-brand-purple-darker to-brand-purple",
  "communication-in-relationship": "from-brand-orange-dark to-brand-orange",
  "women-in-relationships": "from-brand-purple to-brand-orange",
  "men-in-relationships": "from-brand-ink to-brand-purple-darker",
  "same-argument-over-and-over": "from-brand-orange to-brand-purple",
  "feel-like-roommates-rebuilding-intimacy": "from-brand-purple-dark to-brand-orange-dark",
  "relationship-coach-vs-marriage-counselor": "from-brand-ink to-brand-orange",
  "spouse-wont-come-to-counseling": "from-brand-purple to-brand-ink",
  "money-arguments-marriage": "from-brand-orange-dark to-brand-purple-darker",
  "rebuilding-trust-after-a-lie": "from-brand-purple-darker to-brand-orange",
  "what-happens-in-a-marriage-counseling-session": "from-brand-orange to-brand-ink",
};

export function gradientFor(slug: string) {
  return blogGradients[slug] ?? "from-brand-purple to-brand-purple-dark";
}
