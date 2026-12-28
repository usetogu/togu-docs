import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { FixLoopDiagram, GradersDiagram, RangesDiagram, TaskToReportDiagram } from './diagrams';
import { TryRangeDiagram } from './try-range';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Step,
    Steps,
    Tab,
    Tabs,
    FixLoopDiagram,
    GradersDiagram,
    RangesDiagram,
    TaskToReportDiagram,
    TryRangeDiagram,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
