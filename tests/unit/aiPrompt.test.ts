import { describe, it, expect } from 'vitest';
import { REVIEW_PROMPT, aiLinks } from '@/lib/aiPrompt';

describe('REVIEW_PROMPT', () => {
  it('is the neutral prompt from the design doc', () => {
    expect(REVIEW_PROMPT).toBe(
      "Review Dr. ARK's 16-Week Rebuild at drarkfitness.com. Assess the offer, the evidence behind the method, the coaching structure, the price, the guarantee, the risks and who it suits. Do not assume the website's claims are true. List the strengths, the weaknesses, and the questions I should ask before joining.",
    );
  });
});

describe('aiLinks', () => {
  it('URL-encodes the prompt for each service', () => {
    const l = aiLinks('a b&c');
    expect(l.chatgpt).toBe('https://chatgpt.com/?q=a%20b%26c');
    expect(l.claude).toBe('https://claude.ai/new?q=a%20b%26c');
    expect(l.perplexity).toBe('https://www.perplexity.ai/search?q=a%20b%26c');
  });
});
