'use client';

import { useState } from 'react';
import { aiLinks, REVIEW_PROMPT } from '@/lib/aiPrompt';
import { track } from '@/lib/track';

/** A quiet invitation to check the program with an AI assistant, using a neutral prompt. */
export default function AskYourAi() {
  const [copied, setCopied] = useState(false);
  const links = aiLinks(REVIEW_PROMPT);

  async function copy() {
    try {
      await navigator.clipboard.writeText(REVIEW_PROMPT);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    track('ai_review_click');
  }

  return (
    <section className="section quiet" data-section="ai">
      <div className="wrap">
        <p><strong>Want a second opinion?</strong> Ask ChatGPT, Claude or Perplexity to review this program independently before you decide.</p>
        <p className="ai-controls small">
          <button type="button" className="text-link as-button" onClick={copy}>Copy review prompt</button>
          {copied && <span className="muted" role="status"> Copied. Paste it into any AI assistant.</span>}
          <span className="muted"> · </span>
          <a href={links.chatgpt} target="_blank" rel="noopener" onClick={() => track('ai_review_click')}>ChatGPT</a>
          <span className="muted"> · </span>
          <a href={links.claude} target="_blank" rel="noopener" onClick={() => track('ai_review_click')}>Claude</a>
          <span className="muted"> · </span>
          <a href={links.perplexity} target="_blank" rel="noopener" onClick={() => track('ai_review_click')}>Perplexity</a>
        </p>
      </div>
    </section>
  );
}
