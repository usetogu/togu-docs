# togu-docs

The documentation of [Togu](https://usetogu.com), for people and for agents. Togu sends AI agents to shop at an online store and shows whether they get the job done, how sure that is and what to fix.

Every page has one source, and the site serves it as a page and as markdown.

Togu describes itself: its API at [usetogu.com/agents.md](https://usetogu.com/agents.md), its MCP tools in the server's own list, an error in its message and a run in the run. These docs link there and copy none of it, so there is one place to change.

## Run it

You need Node.js 24 and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:3000/docs
```

## Change it

| What | Where |
| --- | --- |
| Pages | `content/docs`, in five groups: Start, How Togu works (`how-togu-works/`), Guides (`guides/`), Examples (`examples/`) and AI tools (`ai-tools/`). Each folder's `meta.json` sets the order. A guide's title starts with a verb, a concept is "How X works" or the name of the thing, and an example is named after its goal |
| The skill for agents | `skills/togu/SKILL.md` |
| The diagrams | `src/components/diagrams.tsx`, and the one with sliders in `try-range.tsx`. The markdown leaves them out, so the text beside one says the same |
| The look | `src/app/global.css`, with the colours and classes of usetogu.com |
| The words | The table in `how-togu-works/index.mdx`. Every page uses these and no others for the same thing |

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
| `/docs/llms.txt`, `/docs/llms-full.txt` | A list of the pages, and all of them in one file |
| `/docs/skill.md` | The skill |

## Deploy

```sh
docker build -t togu-docs --build-arg NEXT_PUBLIC_SITE_URL=https://usetogu.com .
docker run -p 3000:3000 togu-docs
```

`NEXT_PUBLIC_SITE_URL` is the address the site is served at. The build reads it.

Everything is served under `/docs`, scripts and images too, so the docs can share a domain with another site. That site passes `/docs` and all below it on to this one. `/` goes to `/docs`.

If a shared cache, such as a content delivery network, stores `/docs` pages, make it vary by the `Accept` header, or don't cache them. The same address answers with a page or with markdown, and Next.js drops `Accept` from `Vary`.

## Licence

The code and the text are under the [MIT licence](LICENSE). It does not cover the Togu name and logo. The fonts in `src/fonts` are under the SIL Open Font License 1.1, in the files beside them.
