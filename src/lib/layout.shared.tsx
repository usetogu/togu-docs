import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/togu-logo.svg" alt="Togu" className="h-7 w-auto dark:hidden" />
          <img src="/togu-logo-on-dark.svg" alt="Togu" className="hidden h-7 w-auto dark:block" />
          <span className="text-fd-muted-foreground">Docs</span>
        </>
      ),
    },
    links: [{ text: 'Open Togu', url: 'https://usetogu.com', external: true }],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
