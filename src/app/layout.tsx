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
  description: 'How Togu tests whether AI agents pick your store and buy the right product.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-sans">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
