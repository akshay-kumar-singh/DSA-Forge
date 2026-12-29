// Facts that are both read and asked. A table is shown on its topic's page
// and also turned into questions, so the two can never disagree.

/** Two columns of true pairs. */
export interface FactTable {
  topic: string;
  title: string;
  heads: [string, string];
  rows: [string, string][];
  /** Question from left to right; {x} is the left value */
  ask?: string;
  /** Question from right to left; {x} is the right value */
  back?: string;
}

/** Statements about one thing: `true`, or the correction when the statement is false. */
export interface StatementSet {
  topic: string;
  about: string;
  items: [string, true | string][];
}

/** A plain question. */
export interface Mcq {
  topic: string;
  q: string;
  a: string;
  wrong: string[];
  why?: string;
}
