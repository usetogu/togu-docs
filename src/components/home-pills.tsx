'use client';

import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { useState } from 'react';

export function SearchPill() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button type="button" onClick={() => setOpenSearch(true)} className="pill-form group">
      <span className="min-w-0 flex-1 truncate py-2 text-fd-muted-foreground">
        <span className="sm:hidden">Your question</span>
        <span className="hidden sm:inline">What do you want to know?</span>
      </span>
      <span className="btn pill-button">Search the docs</span>
    </button>
  );
}

// Where the clipboard is out of reach, the pill opens what the prompt points at.
export function CopyPill({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'https://usetogu.com/agents.md';
    }
  }
  return (
    <button type="button" onClick={copy} className="pill-form group">
      <span className="min-w-0 flex-1 truncate py-2 text-fd-muted-foreground">
        <span className="sm:hidden">Ask your agent</span>
        <span className="hidden sm:inline">Let your own agent handle it</span>
      </span>
      <span aria-live="polite" className="btn-ink pill-button">{copied ? 'Copied' : 'Copy for agents'}</span>
    </button>
  );
}
