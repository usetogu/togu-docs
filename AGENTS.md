# togu-docs

The public documentation of Togu, for people and agents: Fumadocs on Next.js. What is where is in [README.md](README.md).

## Rules

- **This repository is public.** Nothing from the private repositories goes in beyond what a user can see: no infrastructure, analytics, prompts, model names or plans.
- **Say only what the product does.** Check a claim against the live service or its code. If you cannot check it, leave it out.
- **`https://usetogu.com/agents.md` is where the steps for agents live.** Link to it. The skill does not repeat them.
- **The spec is written by hand.** When a route, field or error code changes, change `public/openapi.json` and the tables in `content/docs/api.mdx` and `content/docs/mcp.mdx`, then run `pnpm check:api`.
- **Voice:** plain words, short sentences, the hard part first. Say "the agent bought the wrong product 2 of 3 times", not "suboptimal outcomes".
- Every page reads well as markdown on its own: an agent gets it without the site around it.

## Checks

`pnpm types:check`, `pnpm build` and `pnpm check:api`.

## Fumadocs

Its APIs may differ from your training data. Read https://fumadocs.dev/llms.txt, which lists every page.
