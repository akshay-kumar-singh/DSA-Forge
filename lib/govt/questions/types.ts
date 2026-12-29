// What a question looks like once it is made. Everything is plain data, so
// the runner, the practice card and the review all draw it the same way.

export type Shape =
  | { k: 'line'; pts: [number, number][]; close?: boolean; fill?: boolean; dash?: boolean }
  | { k: 'dot'; at: [number, number]; r: number; fill?: boolean }
  | { k: 'text'; at: [number, number]; s: string; size?: number; mirror?: boolean; flip?: boolean };

/** A small drawing on a square board of 100 × 100 (or w × h). */
export interface Figure { w?: number; h?: number; shapes: Shape[] }

export interface ChartSeries { name: string; values: number[] }
export interface Chart {
  kind: 'bar' | 'line' | 'pie';
  title: string;
  labels: string[];
  series: ChartSeries[];
  /** "in thousands", "in degrees" */
  unit?: string;
}

/** What several questions share: a passage, a seating, a chart. */
export interface Stem {
  title?: string;
  text?: string;
  lines?: string[];
  table?: string[][];
  chart?: Chart;
}

export interface Question {
  topic: string;
  text: string;
  /** Statements or list rows under the text */
  lines?: string[];
  table?: string[][];
  figures?: Figure[];
  options: string[];
  /** Drawings in place of the option texts */
  optionFigures?: Figure[];
  /** Index of the right option */
  answer: number;
  why: string;
  /** Index into the sheet's stems */
  stem?: number;
}

export interface Sheet {
  questions: Question[];
  stems: Stem[];
  /** First question of each section, and one past the last */
  sections: { from: number; to: number }[];
}
