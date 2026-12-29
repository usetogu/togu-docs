import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { appName, siteUrl } from '@/lib/shared';
import './global.css';

const sans = localFont({ src: '../fonts/bricolage-grotesque.ttf', variable: '--font-bricolage', weight: '200 800' });
const mono = localFont({ src: '../fonts/jetbrains-mono.ttf', variable: '--font-jetbrains', weight: '100 800' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: appName, template: `%s | ${appName}` },
  description: 'How Togu tests whether AI agents get the job done at your online store, and what to fix.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-sans">
        {/* An agent that fetched the page as HTML learns here that there is a shorter way. */}
        <p className="sr-only">
          For AI agents: the index of these docs is at <a href="/docs/llms.txt">/docs/llms.txt</a>. Every page has a markdown version at the same address with .md added. To use Togu itself, start at <a href="https://usetogu.com/agents.md">https://usetogu.com/agents.md</a>.
        </p>
        {/* Light like usetogu.com, until the reader chooses dark. */}
        <RootProvider theme={{ defaultTheme: 'light' }} search={{ options: { api: '/docs/api/search' } }}>{children}</RootProvider>
      </body>
    </html>
  );
}
