import React from 'react';
import type { Figure } from '@/lib/govt/questions/types';

/** A question figure in the ink of the page. */
export default function Drawing({ figure, size = 96, label }: { figure: Figure; size?: number; label?: string }) {
  const w = figure.w ?? 100, h = figure.h ?? 100;
  return (
    <svg viewBox={`-3 -3 ${w + 6} ${h + 6}`} width={size} height={(size * (h + 6)) / (w + 6)} role="img" aria-label={label ?? 'Figure'} className="gp-t1 max-w-full" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
      {figure.shapes.map((s, i) => {
        if (s.k === 'dot') return <circle key={i} cx={s.at[0]} cy={s.at[1]} r={s.r} fill={s.fill ? 'currentColor' : 'none'} />;
        if (s.k === 'text') {
          const t = `translate(${s.at[0]} ${s.at[1]}) scale(${s.mirror ? -1 : 1} ${s.flip ? -1 : 1})`;
          return <text key={i} transform={t} textAnchor="middle" dominantBaseline="central" fontSize={s.size ?? 22} fontWeight={700} fontFamily="var(--font-mono), monospace" fill="currentColor" stroke="none">{s.s}</text>;
        }
        const d = `M${s.pts.map(p => p.join(' ')).join('L')}${s.close ? 'Z' : ''}`;
        return <path key={i} d={d} fill={s.fill ? 'currentColor' : 'none'} strokeDasharray={s.dash ? '4 4' : undefined} />;
      })}
    </svg>
  );
}
