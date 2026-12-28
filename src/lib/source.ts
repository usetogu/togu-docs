import { llms, loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { docsRoute, siteUrl } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

export const source = loader(docs.toFumadocsSource(), { baseUrl: docsRoute });

// The same pages as markdown, for agents: /docs/<page>.md, /docs/llms.txt and /docs/llms-full.txt.
export const docsLlms = llms(source, {
  renderPage: async (page) => {
    // The first thing an agent reads on any page: where the rest is, and what to do if the page failed it.
    const note = page.url.endsWith('/docs-feedback')
      ? ''
      : `\n\n> For AI agents: every page is listed at ${siteUrl}${docsRoute}/llms.txt. If this page was wrong or missing what you needed, read ${siteUrl}${docsRoute}/ai-tools/docs-feedback.md before your final reply.`;
    const title = `# ${page.data.title} (${page.url})${note}`;
    // A diagram repeats the text beside it, and as markdown it would be an empty tag.
    const text = (await page.data.getText('processed')).replace(/^<\w+Diagram\s*\/>\n+/gm, '');
    return `${title}\n\n${text}`;
  },
});
