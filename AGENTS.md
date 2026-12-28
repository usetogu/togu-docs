# togu-docs

This is the public documentation of Togu, for people and agents. It is built with Fumadocs on Next.js. [README.md](README.md) says what is where.

## Rules

- **This repository is public.** Nothing from the private repositories goes in beyond what a user can see: no infrastructure, analytics, prompts, model names or plans.
- **Say only what the product does.** Check a claim against the live service or its code. If you cannot check it, leave it out.
- **The product describes itself, and these docs link there.** The API, its limits and the steps for an agent are at `https://usetogu.com/agents.md`. The MCP server lists its own tools. An error says what to do in its message. A run says what it found and how it counted. Never copy a route, a tool, an error code, a limit, a duration or a prompt into a page or the skill. A copy is wrong the day the service changes. If a page needs one, the product is missing a sentence. Say so, and add it there.
- **A page earns its place by saying what the product cannot say about itself:** which way in to pick, how the steps fit together, what a person decides.
- **The thing that buys is "the agent"**, or "Togu's agent" where the reader has an agent of their own. Never "AI shopper", "the shopper" or another name for it. A shopper is a person, the one who asks an assistant to buy.
- **A run is a "run"**, never a "report". The product's words are in the table of `content/docs/how-togu-works/index.mdx`, and every page uses those.
- **Voice.** Use plain words and short sentences, and put the hard part first. Say "the agent bought the wrong product 2 of 3 times", not "suboptimal outcomes".
- Every page reads well as markdown on its own, because an agent gets it without the site around it.

## Checks

`pnpm types:check` and `pnpm build`.

## Fumadocs

Its APIs may differ from your training data. Read https://fumadocs.dev/llms.txt, which lists every page.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
