# togu-docs

The documentation of [Togu](https://usetogu.com), for people and for agents. Togu sends an AI agent to shop at an online store and reports whether assistants recommend it and whether the right product reaches checkout.

Every page is written once and served as a page and as markdown.

Togu describes itself: its API at [usetogu.com/agents.md](https://usetogu.com/agents.md), its MCP tools in the server's own list, an error in its message and a report in the report. These docs link there and copy none of it, so there is one place to change.

## Run it

You need Node.js 24 and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:3000
```

## Change it

| What | Where |
| --- | --- |
| Pages | `content/docs`, in three groups: Start, Guides (`guides/`) and AI tools (`ai-tools/`). Each folder's `meta.json` sets the order |
| The skill for agents | `skills/togu/SKILL.md` |
| The look | `src/app/global.css`, with the colours and classes of usetogu.com |
| The front page | `src/app/page.tsx` |

Before you open a pull request:

```sh
pnpm types:check
pnpm build
```

Corrections and clearer wording are welcome. For a larger change, open an issue first.

## What it serves

| Address | What it is |
| --- | --- |
| `/docs/...` | The pages |
| `/docs/<page>.md` | A page as markdown, also for `Accept: text/markdown` |
| `/llms.txt`, `/llms-full.txt` | A list of the pages, and all of them in one file |
| `/skill.md` | The skill |

## Deploy

```sh
docker build -t togu-docs --build-arg NEXT_PUBLIC_SITE_URL=https://docs.usetogu.com .
docker run -p 3000:3000 togu-docs
```

`NEXT_PUBLIC_SITE_URL` is the address the site is served at. It is read when the site is built.

If a shared cache or CDN stores `/docs` pages, make it vary by the `Accept` header, or don't cache them: the same address answers with a page or with markdown, and Next.js drops `Accept` from `Vary`.

## Licence

The code and the text are under the [MIT licence](LICENSE). It does not cover the Togu name and logo. The fonts in `src/fonts` are under the SIL Open Font License 1.1, in the files beside them.
