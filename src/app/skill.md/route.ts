import { readFile } from 'node:fs/promises';

export const dynamic = 'force-static';

export async function GET() {
  return new Response(await readFile('skills/togu/SKILL.md', 'utf8'), {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
}
