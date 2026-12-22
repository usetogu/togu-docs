import type { Metadata } from 'next';
import Link from 'next/link';
import { CopyPill, SearchPill } from '@/components/home-pills';
import { Logo } from '@/components/logo';
import type { ReactNode } from 'react';
import { gitConfig } from '@/lib/shared';
import { source } from '@/lib/source';

export const metadata: Metadata = {
  alternates: { types: { 'text/markdown': '/llms.txt' } },
};

// The prompt the home page of usetogu.com copies: it gets the job done, and /agents.md tells the agent how.
const prompt =
  'Read https://usetogu.com/agents.md and follow it to get a Togu report for each of my stores. When the reports are finished, tell me what they say and give me the link that puts them in my account. If I have not named the stores, ask me for their addresses first.';

const BLURBS: Record<string, string> = {
  Start: 'Get a first report, and see what happens inside a run.',
  Guides: 'Check that a fix worked, test your own requests and share the reports.',
  'AI tools': 'Let your own agent start runs, read reports and run a store again.',
};

// The groups of the sidebar, as the sections of this page: a card for each page.
function sections() {
  const groups: { title: string; cards: { name: ReactNode; url: string; description?: ReactNode }[] }[] = [];
  for (const node of source.getPageTree().children) {
    if (node.type === 'separator') groups.push({ title: String(node.name), cards: [] });
    else if (node.type === 'page') groups.at(-1)?.cards.push({ name: node.name, url: node.url, description: node.description });
  }
  return groups;
}

// "or", between the two pills: a small sun on a hand-drawn line, with a ring that widens around it.
function Or() {
  const line = (
    <svg viewBox="0 0 96 12" preserveAspectRatio="none" aria-hidden="true" className="h-3 w-24 text-fd-foreground/40">
      <path d="M3 6c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 24 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  return (
    <div className="flex items-center justify-center gap-3 py-4">
      {line}
      <span className="relative grid size-10 place-items-center">
        <span aria-hidden="true" className="ripple absolute inset-0 text-fd-foreground/50" />
        <span className="sun relative grid size-10 -rotate-6 place-items-center font-extrabold ring-4 ring-fd-background">or</span>
      </span>
      {line}
    </div>
  );
}

// The landing page of usetogu.com, for the docs: first light behind one question and two answers.
export default function HomePage() {
  return (
    <>
    <div className="relative isolate flex min-h-[min(100dvh,56rem)] flex-col overflow-x-clip">
      <div aria-hidden="true" className="glow inset-x-0 top-56 bottom-0">
        <div className="top-[16%] left-[-14%] h-[44%] w-[54%] bg-mint" />
        <div className="top-[10%] right-[-14%] h-[42%] w-[50%] bg-mint [animation-delay:-8s]" />
        <div className="top-[34%] left-[14%] h-[44%] w-[72%] bg-lime opacity-75 [animation-delay:-4s]" />
        <div className="bottom-[-2%] left-[-8%] h-[34%] w-[58%] bg-lemon dark:hidden [animation-delay:-12s]" />
        <div className="right-[-6%] bottom-[4%] h-[32%] w-[50%] bg-lemon dark:hidden [animation-delay:-16s]" />
      </div>

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-2.5"><Logo className="h-8" /></Link>
        <nav className="flex min-h-9.5 items-center gap-4 text-sm">
          <a href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`} className="btn-text">GitHub</a>
          <a href="https://usetogu.com" className="btn-quiet">Open Togu</a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 pt-10 pb-32 text-center">
        <h1 className="relative text-5xl leading-[1.05] font-extrabold tracking-[-0.02em] text-balance sm:text-6xl lg:text-7xl">
          {/* The lime highlighter cannot be seen on the lime glow, so the headline has a clear patch behind it. */}
          <span aria-hidden="true" className="absolute -top-20 -bottom-24 left-1/2 -z-10 w-[min(100%,46rem)] -translate-x-1/2 rounded-full bg-fd-background blur-[60px]" />
          Get your store ready for{' '}
          <span className="relative isolate whitespace-nowrap">
            AI agents.
            <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" className="highlighter absolute -bottom-[0.06em] left-0 -z-10 h-[0.42em] w-full">
              <path d="M6 12C70 6 130 7 160 10s80 5 134-2" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
        </h1>
        <p className="mt-7 text-xl text-balance text-fd-muted-foreground sm:text-2xl">
          How to test your store with an AI agent, read what happened and fix what lost the order.
        </p>
        <div className="mx-auto mt-10 w-full max-w-xl">
          <SearchPill />
          <Or />
          <CopyPill prompt={prompt} />
          <p className="mt-5 text-sm text-balance text-fd-foreground/70">
            The prompt has your agent get a Togu report for each of your stores. The first run on a store is free.
          </p>
        </div>
      </main>
    </div>

      <div className="mx-auto w-full max-w-5xl space-y-14 px-5 pb-24">
        {sections().map((group) => (
          <section key={group.title} aria-labelledby={`home-${group.title}`}>
            <h2 id={`home-${group.title}`} className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">{group.title}.</h2>
            <p className="mt-2 text-fd-muted-foreground">{BLURBS[group.title]}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.cards.map((card) => (
                <Link key={card.url} href={card.url} className="card block">
                  <h3 className="text-lg font-extrabold tracking-[-0.02em]">{card.name}</h3>
                  {card.description && <p className="mt-1 text-sm text-fd-muted-foreground">{card.description}</p>}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
