// Runs Interview Prep code through the shared runner, with the problem's
// example appended as an auto-test (see getGoogleTestInjection).

import { runCode } from '@/lib/code-runner';
import type { Language } from '@/lib/types';
import { getGoogleTestInjection } from './starter';

export async function runGoogleCode(code: string, lang: Language, problemName: string): Promise<string> {
  const injected = code + getGoogleTestInjection(code, lang, problemName);
  return runCode(injected, lang);
}
