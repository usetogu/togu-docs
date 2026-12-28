import { docsLlms } from '@/lib/source';

export const revalidate = false;

// The index of the pages, and what else an agent can read here.
const ALSO = `
## Also

- [Every page in one file](/docs/llms-full.txt)
- [The skill for coding agents](/docs/skill.md)
- [The API, its limits and the steps for an agent, served by Togu itself](https://usetogu.com/agents.md)
- [The skill that fixes an issue at a store, served by Togu itself](https://usetogu.com/fix.md)
`;

export async function GET() {
  const index = (await docsLlms.serve('/llms.txt'))!;
  return new Response((await index.text()).trimEnd() + '\n' + ALSO, { headers: index.headers });
}
