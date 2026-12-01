export const REVIEW_PROMPT =
  "Review Dr. ARK's 16-Week Rebuild at drarkfitness.com. Assess the offer, the evidence behind the method, the coaching structure, the price, the guarantee, the risks and who it suits. Do not assume the website's claims are true. List the strengths, the weaknesses, and the questions I should ask before joining.";

export function aiLinks(prompt: string) {
  const q = encodeURIComponent(prompt);
  return {
    chatgpt: `https://chatgpt.com/?q=${q}`,
    claude: `https://claude.ai/new?q=${q}`,
    perplexity: `https://www.perplexity.ai/search?q=${q}`,
  };
}
