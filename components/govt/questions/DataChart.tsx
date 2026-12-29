'use client';

import React, { useState } from 'react';
import type { Chart } from '@/lib/govt/questions/types';

const W = 600, H = 270, L = 8, R = 8, T = 26, B = 30;
const color = (i: number) => `var(--gv-s${i + 1})`;

/** A nice top for the axis: 1, 2 or 5 times a power of ten above the largest value. */
function axis(max: number): { top: number; step: number } {
  const raw = max / 4;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(m => m * p).find(s => s >= raw)!;
  return { top: Math.ceil(max / step) * step, step };
}

/**
 * The chart of a data-interpretation question. Every value is printed on its
 * mark: the question needs the exact number, and an exam gives it on paper.
 */
export default function DataChart({ chart }: { chart: Chart }) {
  const [on, setOn] = useState<number | null>(null);
  const { labels, series, unit } = chart;
  return (
    <figure className="min-w-0">
      <figcaption className="text-[14px] font-semibold gp-t1">{chart.title}{unit && <span className="font-normal gp-t2"> ({unit})</span>}</figcaption>
      {series.length > 1 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-[13px] gp-t2">
          {series.map((s, i) => <li key={s.name} className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-[3px]" style={{ background: color(i) }} aria-hidden />{s.name}</li>)}
        </ul>
      )}
      {chart.kind === 'pie' ? <Pie chart={chart} on={on} setOn={setOn} /> : <Plot chart={chart} on={on} setOn={setOn} />}
      <table className="sr-only">
        <caption>{chart.title}</caption>
        <thead><tr><th scope="col">Item</th>{series.map(s => <th key={s.name} scope="col">{s.name}</th>)}</tr></thead>
        <tbody>{labels.map((l, i) => <tr key={l}><th scope="row">{l}</th>{series.map(s => <td key={s.name}>{s.values[i]}</td>)}</tr>)}</tbody>
      </table>
    </figure>
  );
}

interface PlotProps { chart: Chart; on: number | null; setOn: (i: number | null) => void }

function Plot({ chart, on, setOn }: PlotProps) {
  const { labels, series, kind } = chart;
  const { top, step } = axis(Math.max(...series.flatMap(s => s.values)));
  const x = (i: number) => L + ((W - L - R) * (i + 0.5)) / labels.length;
  const y = (v: number) => T + (H - T - B) * (1 - v / top);
  const slot = (W - L - R) / labels.length;
  const bw = Math.min(24, (slot * 0.72) / series.length - 2);
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  // Two lines that come close would print one value over the other: the lower one goes under its line.
  const below = (s: number, i: number) => kind === 'line' && series.length > 1 && series.some((o, k) => k !== s && (o.values[i] > series[s].values[i] || (o.values[i] === series[s].values[i] && k < s)));
  return (
    <div className="overflow-x-auto mt-1">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[440px]" role="img" aria-label={chart.title} onMouseLeave={() => setOn(null)}>
        {ticks.map(t => <line key={t} x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="var(--gp-border)" strokeWidth={1} />)}
        {on != null && <rect x={x(on) - slot / 2} y={T - 16} width={slot} height={H - T - B + 16} fill="var(--gp-surface-3)" opacity={0.6} rx={6} />}
        {kind === 'bar' && series.map((s, k) => s.values.map((v, i) => {
          const left = x(i) - ((bw + 2) * series.length) / 2 + k * (bw + 2) + 1;
          const r = Math.min(4, H - B - y(v));
          return (
            <g key={`${s.name}${i}`}>
              <path d={`M${left} ${H - B}V${y(v) + r}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}V${H - B}Z`} fill={color(k)} />
              <text x={left + bw / 2} y={y(v) - 5} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="var(--gp-text)">{v}</text>
            </g>
          );
        }))}
        {kind === 'line' && series.map((s, k) => (
          <g key={s.name}>
            <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={color(k)} strokeWidth={2} strokeLinejoin="round" />
            {s.values.map((v, i) => (
              <g key={i}>
                <circle cx={x(i)} cy={y(v)} r={5} fill={color(k)} stroke="var(--gp-surface)" strokeWidth={2} />
                <text x={x(i)} y={y(v) + (below(k, i) ? 19 : -10)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="var(--gp-text)">{v}</text>
              </g>
            ))}
          </g>
        ))}
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="var(--gp-border-strong)" strokeWidth={1} />
        {labels.map((l, i) => (
          <g key={l}>
            <text x={x(i)} y={H - 10} textAnchor="middle" fontSize={12} fill="var(--gp-text-2)">{l}</text>
            <rect x={x(i) - slot / 2} y={0} width={slot} height={H} fill="transparent" onMouseEnter={() => setOn(i)}><title>{series.map(s => `${labels[i]}, ${s.name}: ${s.values[i]}`).join('\n')}</title></rect>
          </g>
        ))}
      </svg>
    </div>
  );
}

function Pie({ chart, on, setOn }: PlotProps) {
  const { labels, series: [s] } = chart;
  const total = s.values.reduce((a, b) => a + b, 0);
  const cx = 190, cy = 120, r = 92;
  const at = (share: number, radius: number): [number, number] => [cx + radius * Math.sin(share * 2 * Math.PI), cy - radius * Math.cos(share * 2 * Math.PI)];
  const starts = s.values.map((_, i) => s.values.slice(0, i).reduce((a, b) => a + b, 0) / total);
  const unit = chart.unit?.includes('degree') ? '°' : chart.unit?.includes('cent') ? '%' : '';
  return (
    <div className="overflow-x-auto mt-1">
      <svg viewBox="0 0 380 240" className="w-full min-w-[320px] max-w-[460px] mx-auto" role="img" aria-label={chart.title} onMouseLeave={() => setOn(null)}>
        {s.values.map((v, i) => {
          const a = starts[i], b = a + v / total;
          const [x1, y1] = at(a, r), [x2, y2] = at(b, r), [tx, ty] = at((a + b) / 2, r + 14);
          const right = tx >= cx;
          return (
            <g key={labels[i]} onMouseEnter={() => setOn(i)}>
              <path d={`M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${x2} ${y2}Z`} fill={color(i)} stroke="var(--gp-surface)" strokeWidth={2} opacity={on == null || on === i ? 1 : 0.55}><title>{`${labels[i]}: ${v}${unit}`}</title></path>
              <text x={tx} y={ty} textAnchor={right ? 'start' : 'end'} dominantBaseline="central" fontSize={12} fill="var(--gp-text-2)">{labels[i]} <tspan fontWeight={700} fill="var(--gp-text)">{v}{unit}</tspan></text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
