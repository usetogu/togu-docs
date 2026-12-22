// Does the spec still name the routes the service has? Compares public/openapi.json with the
// routes in /agents.md, which the service's own tests keep in step with the API.
//   pnpm check:api [address or file]

import { readFile } from 'node:fs/promises';

const from = process.argv[2] ?? 'https://usetogu.com/agents.md';
let guide: string;
if (/^https?:/.test(from)) {
  const response = await fetch(from);
  if (!response.ok) throw new Error(`${from} answered ${response.status}`);
  guide = await response.text();
} else guide = await readFile(from, 'utf8');

const shape = (path: string) => path.replace(/<[^>]+>|\{[^}]+\}/g, '*');
const spec = JSON.parse(await readFile('public/openapi.json', 'utf8')) as { paths: Record<string, unknown> };
const inSpec = new Set(Object.keys(spec.paths).map(shape));
const inGuide = new Set((guide.match(/\/api\/(?:[a-z]+|<[a-z]+>)(?:\/(?:[a-z]+|<[a-z]+>))*/g) ?? []).map(shape));
if (!inGuide.size) throw new Error(`No routes found in ${from}`);

const missing = [...inGuide].filter((path) => !inSpec.has(path));
const extra = [...inSpec].filter((path) => !inGuide.has(path));
for (const path of missing) console.error(`Not in the spec: ${path}`);
for (const path of extra) console.error(`Not in the guide: ${path}`);
if (missing.length || extra.length) process.exit(1);
console.log(`${inSpec.size} paths match ${from}`);
