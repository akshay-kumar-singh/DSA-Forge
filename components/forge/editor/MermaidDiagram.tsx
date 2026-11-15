'use client';

import { useEffect, useRef, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
  theme: 'dark' | 'light';
}

export default function MermaidDiagram({ chart, theme }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!chart || !containerRef.current) return;
    let cancelled = false;

    const render = async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        const isLight = theme === 'light';
        
        mermaid.initialize({
          startOnLoad: false,
          theme: isLight ? 'default' : 'dark',
          // Paper and ink with gold lines (light); DeskCharm's night with gold-light lines (dark).
          themeVariables: isLight ? {
            primaryColor: '#faf6ec',
            primaryTextColor: '#15120c',
            primaryBorderColor: '#b79042',
            lineColor: '#8a6a12',
            secondaryColor: '#f4efe3',
            tertiaryColor: '#faf6ec',
            background: 'transparent',
            mainBkg: '#ffffff',
            nodeBorder: '#b79042',
            clusterBkg: '#fbf8f1',
            titleColor: '#15120c',
            edgeLabelBackground: '#ffffff',
            textColor: '#15120c',
          } : {
            primaryColor: '#241f16',
            primaryTextColor: '#f6f1e6',
            primaryBorderColor: '#e2c264',
            lineColor: '#e2c264',
            secondaryColor: '#1c1811',
            tertiaryColor: '#241f16',
            background: 'transparent',
            mainBkg: '#241f16',
            nodeBorder: '#c9a54f',
            clusterBkg: '#1c1811',
            titleColor: '#f6f1e6',
            edgeLabelBackground: '#241f16',
            textColor: '#f6f1e6',
          },
          fontFamily: 'Inter, ui-sans-serif',
          fontSize: 14,
        });

        const id = `forge-diagram-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const { svg } = await mermaid.render(id, chart.trim());

        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not render diagram');
          console.error('Mermaid error:', err);
        }
      }
    };

    render();
    return () => { cancelled = true; };
  }, [chart, theme]);

  if (error) {
    return (
      <div className="my-2 p-3 rounded border border-bad/30 bg-bad/10 text-bad text-xs font-mono">
        ⚠ {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="mermaid-wrap my-3 p-4 rounded-lg bg-bg-base border border-border-default overflow-x-auto"
    />
  );
}
