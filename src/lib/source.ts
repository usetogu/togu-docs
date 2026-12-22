import { llms, loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { openapi } from './openapi';
import { docsRoute, siteUrl } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

// Two kinds of page: the guides in content/docs, and one per operation in public/openapi.json.
export const source = loader(
  {
    docs: docs.toFumadocsSource(),
    openapi: await openapi.staticSource({ baseDir: 'api-reference', groupBy: 'tag' }),
  },
  { baseUrl: docsRoute, plugins: [openapi.loaderPlugin()] },
);

// The same pages as markdown, for agents: /docs/<page>.md, /llms.txt, /llms-full.txt and MCP.
export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const title = `# ${page.data.title} (${page.url})`;
    if (page.type !== 'openapi') return `${title}\n\n${await page.data.getText('processed')}`;

    // An operation on its own. The shapes it refers to are in the whole spec, linked below.
    const { paths } = page.data.getSchema().bundled;
    const operations = (page.data.getOpenAPIPageProps().operations ?? []).map(({ path, method }) => {
      const { description, ...operation } = paths?.[path]?.[method] ?? {};
      return `\`${method.toUpperCase()} ${path}\`\n\n${description ?? ''}\n\n\`\`\`json\n${JSON.stringify(operation, null, 2)}\n\`\`\``;
    });
    return [title, ...operations, `Schemas: ${siteUrl}/openapi.json`].join('\n\n');
  },
});
