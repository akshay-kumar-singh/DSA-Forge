export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export type Language = 'javascript' | 'python' | 'java' | 'cpp';

export interface AIProvider {
  id: string;
  name: string;
  models: string[];
}
