# togu-docs

The documentation of [Togu](https://usetogu.com), for people and for agents. Togu sends an AI shopper to an online store and reports whether assistants recommend it and whether the right product reaches checkout.

Every page is written once and served as a page, as markdown and over MCP.

## Run it

You need Node.js 24 and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:3000
```

## Change it

| What | Where |
| --- | --- |
| Guides | `content/docs/*.mdx`, in the order of `content/docs/meta.json` |
| API reference | `public/openapi.json`: a page for each operation is made from it |
| The skill for agents | `skills/togu/SKILL.md` |
| Colours and type | `src/app/global.css` |

Before you open a pull request:

```sh
pnpm types:check
pnpm build
pnpm check:api    # the spec names the same routes as https://usetogu.com/agents.md
```

Corrections and clearer wording are welcome. For a larger change, open an issue first.

## What it serves

| Address | What it is |
| --- | --- |
| `/docs/...` | The pages |
| `/docs/<page>.md` | A page as markdown, also for `Accept: text/markdown` |
| `/llms.txt`, `/llms-full.txt` | A list of the pages, and all of them in one file |
| `/openapi.json` | The API |
| `/skill.md` | The skill |
| `/api/mcp` | An MCP server to list, read and search the docs |

## Deploy

```sh
docker build -t togu-docs --build-arg NEXT_PUBLIC_SITE_URL=https://docs.usetogu.com .
docker run -p 3000:3000 togu-docs
```

`NEXT_PUBLIC_SITE_URL` is the address the site is served at. It is read when the site is built.

If a shared cache or CDN stores `/docs` pages, make it vary by the `Accept` header, or don't cache them: the same address answers with a page or with markdown, and Next.js drops `Accept` from `Vary`.

## Licence

The code and the text are under the [MIT licence](LICENSE). It does not cover the Togu name and logo. The fonts in `src/fonts` are under the SIL Open Font License 1.1, in the files beside them.
