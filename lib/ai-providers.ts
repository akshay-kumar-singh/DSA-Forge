import type { AIProvider } from './types';

/** The AI providers and models offered in Settings (Interview Prep and the Practice Lab). */
export const AI_PROVIDERS: AIProvider[] = [
  {
    id: 'mistral',
    name: 'Mistral',
    models: [
      'mistral-large-latest',
      'mistral-small-latest',
      'codestral-latest',
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    models: [
      'gemini-3-flash-preview',
    ],
  },
];
