'use client';

import dynamic from 'next/dynamic';

export interface MermaidProps {
  chart: string;
}

// Mermaid is used by a small subset of pages. Keep its parser out of the
// common client bundle and load it only when a diagram is rendered.
const MermaidRenderer = dynamic<MermaidProps>(() => import('./mermaid-renderer'), {
  loading: () => <div className="flex min-h-16 justify-center" aria-label="Loading diagram" />,
});

export function Mermaid(props: MermaidProps) {
  return <MermaidRenderer {...props} />;
}
