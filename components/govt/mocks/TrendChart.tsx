'use client';

import React, { useState } from 'react';
import { fmtDay } from '@/lib/govt/plan';

const W = 640, H = 230, L = 40, R = 14, T = 16, B = 28;

export interface TrendPoint { id: string; at: string; marks: number }

/** Marks of one paper over time, against a real cut-off when there is one. */
export default function TrendChart({ points, outOf, line, onOpen }: { points: TrendPoint[]; outOf: number; line?: { marks: number; label: string }; onOpen: (id: string) => void }) {
  const [on, setOn] = useState<number | null>(null);
  const low = Math.min(0, ...points.map(p => p.marks));
  const x = (i: number) => (points.length === 1 ? (L + W - R) / 2 : L + 10 + ((W - L - R - 20) * i) / (points.length - 1));
  const y = (v: number) => T + (H - T - B) * (1 - (v - low) / (outOf - low));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(t => Math.round(outOf * t));
  const p = on != null ? points[on] : null;
  const slot = points.length > 1 ? x(1) - x(0) : W;
  return (
    <div className="relative overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[420px]" role="img" aria-label="Your marks over time" onMouseLeave={() => setOn(null)}>
        {ticks.map(t => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="var(--gp-border)" strokeWidth={1} />
            <text x={L - 8} y={y(t)} textAnchor="end" dominantBaseline="central" fontSize={11} fill="var(--gp-text-3)">{t}</text>
          </g>
        ))}
        {on != null && <line x1={x(on)} x2={x(on)} y1={T} y2={H - B} stroke="var(--gp-border-strong)" strokeWidth={1} />}
        {line && (
          <g>
            <line x1={L} x2={W - R} y1={y(line.marks)} y2={y(line.marks)} stroke="var(--gp-text-2)" strokeWidth={1.5} strokeDasharray="5 4" />
            <text x={W - R} y={y(line.marks) - 7} textAnchor="end" fontSize={11.5} fontWeight={600} fill="var(--gp-text-2)" stroke="var(--gp-surface)" strokeWidth={4} paintOrder="stroke">{line.label}: {line.marks}</text>
          </g>
        )}
        {points.length > 1 && <polyline points={points.map((q, i) => `${x(i)},${y(q.marks)}`).join(' ')} fill="none" stroke="var(--gv-s3)" strokeWidth={2} strokeLinejoin="round" />}
        {points.map((q, i) => <circle key={q.id} cx={x(i)} cy={y(q.marks)} r={on === i ? 6.5 : 5} fill="var(--gv-s3)" stroke="var(--gp-surface)" strokeWidth={2} />)}
        {points.map((q, i) => (i === 0 || i === points.length - 1) && <text key={q.id} x={x(i)} y={H - 8} textAnchor={points.length === 1 ? 'middle' : i === 0 ? 'start' : 'end'} fontSize={11.5} fill="var(--gp-text-3)">{fmtDay(q.at.slice(0, 10))}</text>)}
        {points.map((q, i) => <rect key={q.id} x={x(i) - slot / 2} y={0} width={slot} height={H} fill="transparent" className="cursor-pointer" onMouseEnter={() => setOn(i)} onClick={() => onOpen(q.id)} />)}
      </svg>
      {p && on != null && (
        <div className="absolute pointer-events-none gp-card px-3 py-2 text-[12.5px] gp-t2 whitespace-nowrap" style={{ left: `${(x(on) / W) * 100}%`, top: 0, transform: `translateX(${on > points.length / 2 ? 'calc(-100% - 12px)' : '12px'})` }}>
          <b className="gp-t1 font-semibold text-[14px]">{p.marks}</b> out of {outOf}<br />{fmtDay(p.at.slice(0, 10))}
        </div>
      )}
    </div>
  );
}
