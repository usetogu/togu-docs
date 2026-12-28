import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  output: 'standalone',
  // The docs share usetogu.com with the product, which passes on /docs and nothing else. So all
  // they serve is under it: the scripts and styles too.
  assetPrefix: '/docs',
  async redirects() {
    return [
      { source: '/', destination: '/docs', permanent: false },
      // Pages that were renamed, as a page and as markdown.
      ...[
        ['/docs/guides/read-a-report', '/docs/guides/read-a-run'],
        ['/docs/how-togu-works/site-checks', '/docs/how-togu-works/checks'],
      ].flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `${from}.md`, destination: `${to}.md`, permanent: true },
      ]),
    ];
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.md',
        destination: '/llms.mdx/docs/:path*.md',
      },
      {
        source: '/docs/:path*.txt',
        destination: '/llms.mdx/docs/:path*.txt',
      },
    ];
  },
};

export default withMDX(config);
