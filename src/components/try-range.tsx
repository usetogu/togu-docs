'use client';

import { useState } from 'react';
import { Figure, RangeBar } from './diagrams';

const MOST = 50;
const EXAMPLES = [[3, 3], [9, 10], [27, 30], [45, 50]] as const;

// The 95% Wilson interval of a pass rate, in whole percent.
function wilson(passed: number, trials: number) {
  const z = 1.96;
  const p = passed / trials;
  const d = 1 + z ** 2 / trials;
  const middle = (p + z ** 2 / (2 * trials)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / trials + z ** 2 / (4 * trials ** 2))) / d;
  const percent = (x: number) => Math.round(100 * Math.min(1, Math.max(0, x)));
  return { rate: percent(p), low: percent(middle - half), high: percent(middle + half) };
}

function Slider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="font-semibold tabular-nums">{value}</span></span>
      <input type="range" min={min} max={max} value={value} onChange={(event) => onChange(event.target.valueAsNumber)} className="mt-1 h-6 w-full cursor-pointer accent-fd-primary" />
    </label>
  );
}

export function TryRangeDiagram() {
  const [trials, setTrials] = useState(10);
  const [passed, setPassed] = useState(9);
  const { rate, low, high } = wilson(passed, trials);
  return (
    <Figure caption="This is a calculator. The numbers are yours, not from a run.">
      <div className="grid gap-4 @lg:grid-cols-2 @lg:gap-6">
        <Slider label="Trials" value={trials} min={1} max={MOST} onChange={(value) => { setTrials(value); setPassed(Math.min(passed, value)); }} />
        <Slider label="Passed" value={passed} min={0} max={trials} onChange={setPassed} />
      </div>
      <div className="mt-6 px-2">
        <RangeBar rate={rate} low={low} high={high} />
        <span aria-hidden="true" className="mt-1 flex justify-between text-xs text-fd-muted-foreground"><span>0%</span><span>50%</span><span>100%</span></span>
      </div>
      <output className="mt-4 block">
        <strong>{passed} of {trials} passed, which is {rate}%.</strong> The real pass rate is probably between {low} and {high}%.
      </output>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-fd-muted-foreground">Try</span>
        {EXAMPLES.map(([p, n]) => (
          <button key={n} type="button" aria-pressed={p === passed && n === trials} onClick={() => { setTrials(n); setPassed(p); }} className="cursor-pointer rounded-full border bg-fd-background px-3 py-1 font-medium transition hover:border-fd-foreground aria-pressed:border-fd-foreground">{p} of {n}</button>
        ))}
      </div>
    </Figure>
  );
}
