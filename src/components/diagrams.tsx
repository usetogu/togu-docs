// The diagrams of the docs. Each says in shapes what the text beside it says in words: agents read
// the pages as markdown, where every <…Diagram /> is left out (lib/source.ts).

import type { ReactNode } from 'react';

export function Figure({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="not-prose @container my-8 rounded-3xl border bg-fd-card p-5 text-fd-foreground @lg:p-6">
      {children}
      <figcaption className="mt-5 text-sm text-fd-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function Box({ title, note, children, className = '' }: { title: string; note?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border bg-fd-background px-4 py-3 ${className}`}>
      <p className="font-semibold">{title}</p>
      {note && <p className="mt-0.5 text-sm text-fd-muted-foreground">{note}</p>}
      {children}
    </div>
  );
}

// Points down where the boxes are stacked, and right where they stand in a row.
function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-auto size-5 shrink-0 rotate-90 self-center text-fd-muted-foreground @lg:rotate-0">
      <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TRIALS = [
  { assistant: 'Assistant A', marks: '✓✕✓' },
  { assistant: 'Assistant B', marks: '✓✓✓' },
  { assistant: 'Assistant C', marks: '✕✓✕' },
];

export function TaskToRunDiagram() {
  return (
    <Figure caption="One task becomes many trials. Graders check every trial on its own, and the run adds the results up. A tick is a pass and a cross is a fail.">
      <div className="flex flex-col gap-2 @lg:flex-row">
        <Box title="Task" note="What a shopper asks for, and the criteria for a pass" className="@lg:flex-1 @lg:self-center" />
        <Arrow />
        <Box title="Trials" note="The agent shops, and graders check each criterion" className="@lg:flex-[1.4]">
          <ul className="mt-3 space-y-1.5">
            {TRIALS.map(({ assistant, marks }) => (
              <li key={assistant} className="flex items-center justify-between gap-3 text-sm">
                <span>{assistant}</span>
                <span className="flex gap-1">
                  {[...marks].map((mark, n) => (
                    <span key={n} role="img" aria-label={mark === '✓' ? 'passed' : 'failed'} className={`grid size-6 place-items-center rounded-full border text-xs font-bold ${mark === '✓' ? 'border-transparent bg-lime text-[#1d1535]' : 'border-fd-foreground'}`}>{mark}</span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Box>
        <Arrow />
        <Box title="Run" note="How often it worked, how sure that is and what to fix" className="@lg:flex-1 @lg:self-center" />
      </div>
    </Figure>
  );
}

// A pass rate as a dot on its range, from 0 to 100%.
export function RangeBar({ rate, low, high }: { rate: number; low: number; high: number }) {
  return (
    <span aria-hidden="true" className="relative block h-4 border-x">
      <span className="absolute inset-x-0 top-1/2 h-px bg-fd-border" />
      <span className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-fd-primary/35" style={{ left: `${low}%`, width: `${high - low}%` }} />
      <span className="absolute top-1/2 size-3.5 -translate-1/2 rounded-full bg-fd-primary ring-2 ring-fd-card" style={{ left: `${rate}%` }} />
    </span>
  );
}

const LOOP = [
  { title: 'Find', note: 'Togu shows what stops agents' },
  { title: 'Fix', note: 'You or your agent change the store' },
  { title: 'Verify', note: 'A run on the live store tries it again' },
  { title: 'Watch', note: 'A schedule keeps testing' },
];

export function FixLoopDiagram() {
  return (
    <Figure caption="Only a run closes an issue as fixed.">
      <ol className="flex flex-col gap-2 @lg:flex-row">
        {LOOP.map(({ title, note }, n) => (
          <li key={title} className="contents">
            {n > 0 && <Arrow />}
            <Box title={title} note={note} className="@lg:flex-1" />
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-2 text-center text-sm">
        If the issue is still there, or a new one shows up, start again at Find.
      </p>
    </Figure>
  );
}
