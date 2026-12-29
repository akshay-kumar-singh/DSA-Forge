// Questions for answer writing: Mains, essays and the bank descriptive paper.
// Written for this app in the style of the real papers. The checker marks them.

export interface Prompt { id: string; q: string }
export interface PromptPaper {
  id: string;
  exam: 'UPSC' | 'BPSC' | 'Banks';
  name: string;
  marks: number;
  words: number;
  minutes: number;
  prompts: Prompt[];
}

const P = (id: string, exam: PromptPaper['exam'], name: string, marks: number, words: number, minutes: number, qs: string[]): PromptPaper =>
  ({ id, exam, name, marks, words, minutes, prompts: qs.map((q, i) => ({ id: `${id}-${i + 1}`, q })) });

export const PROMPT_PAPERS: PromptPaper[] = [
  P('gs1', 'UPSC', 'GS I: history, society, geography', 10, 150, 7, [
    'Why did the revolt of 1857 fail to become an all-India movement? Discuss.',
    'Trace the main features of the temple architecture of the Cholas.',
    'How did the Swadeshi movement change the methods of the national movement?',
    'Examine the role of the press in the growth of national feeling in India before 1920.',
    'What were the social effects of the Industrial Revolution in Europe?',
    'Explain why the integration of the princely states was a difficult task for the new republic.',
    'How does urbanisation change the joint family in India? Illustrate.',
    'Regionalism is not always a threat to national unity. Do you agree? Give reasons.',
    'Why are cloudbursts more common in the Himalayan states? What can reduce the damage?',
    'Explain the factors behind the location of the cotton textile industry in India, and how they have changed.',
    'What causes marine heatwaves? How do they affect the Indian monsoon and fishing?',
    'Women’s self-help groups have changed more than incomes. Discuss with examples.',
  ]),
  P('gs2', 'UPSC', 'GS II: Constitution, governance, world', 10, 150, 7, [
    'Is the basic structure doctrine a limit on Parliament or a protection for it? Discuss.',
    'The office of the Governor has become a point of friction between the Centre and the states. Examine.',
    'How far have the 73rd and 74th Amendments given real power to local bodies?',
    'Discuss the role of parliamentary committees in holding the executive to account.',
    'Why does the anti-defection law need reform? Suggest changes.',
    'Has the Right to Information Act changed the way offices work? Examine with examples.',
    'What is cooperative federalism? How does the GST Council put it into practice?',
    'Explain the importance of the Collegium system and the criticism it faces.',
    'E-governance is more about people than about computers. Comment.',
    'What does India gain from being part of the Quad and BRICS at the same time?',
    'Discuss the main issues in India’s relations with its South Asian neighbours.',
    'Why is malnutrition still high in India in spite of enough food grain? Suggest measures.',
  ]),
  P('gs3', 'UPSC', 'GS III: economy, technology, security', 10, 150, 7, [
    'What is inclusive growth? Has growth in India since 1991 been inclusive?',
    'Discuss the case for and against giving a legal guarantee to the minimum support price.',
    'How does inflation targeting work in India? What are its limits?',
    'Explain why Indian manufacturing has not created enough jobs.',
    'What is food processing worth to a small farmer? Discuss the hurdles.',
    'How can artificial intelligence help public services in India? What are the risks?',
    'Discuss the uses of remote-sensing satellites in farming and disaster management.',
    'What are the main causes of air pollution in the cities of north India? Suggest measures.',
    'Explain the link between organised crime and terrorism in border areas.',
    'How do social networking sites become a challenge to internal security?',
    'India’s disaster management has moved from relief to preparedness. Examine.',
    'What is a green bond? How can it pay for the energy transition?',
  ]),
  P('gs4', 'UPSC', 'GS IV: ethics theory', 10, 150, 7, [
    'What do you understand by integrity in public service? Give an example from administration.',
    '“The best way to find yourself is to lose yourself in the service of others.” What does this mean to a civil servant today?',
    'What is a crisis of conscience? How should an officer deal with it?',
    'Distinguish between a code of ethics and a code of conduct.',
    'How does emotional intelligence help an officer handle an angry crowd?',
    'Can good ends justify wrong means in public life? Discuss.',
    'What is the difference between empathy and sympathy? Which one does a welfare officer need?',
    'Why do honest people stay silent when they see corruption? How can this be changed?',
  ]),
  P('case', 'UPSC', 'GS IV: case studies', 20, 250, 18, [
    'You are the District Magistrate. A bridge built last year has cracked. The engineer who approved it is a close friend and says the contractor cheated both of you. The contractor is related to a powerful local leader, who asks you to repair it quietly before the monsoon. (a) Who are the stakeholders? (b) What are your options, and the merits of each? (c) What will you do, and why?',
    'You head a government hospital. A young doctor has posted a video of the broken equipment in the ward. It has gone viral. Your seniors want her suspended for breaking conduct rules. The patients support her, and what she says is true. (a) What are the ethical issues? (b) What are your options? (c) What course will you follow?',
    'You are the head of a flood relief camp. Food for 1,000 people has arrived, but there are 1,600 people. A group of locals says that migrants without papers should not get any. (a) What values are in conflict? (b) How will you share the food? (c) How will you explain your decision to both groups?',
    'You are an income tax officer. While checking files you find a mistake that made a poor shopkeeper pay far too much two years ago. The time to claim it back is over, and he does not know. Your senior says to leave it. (a) What are the ethical issues here? (b) What are your options? (c) What will you do?',
    'As the Superintendent of Police you learn that one of your best officers beat a suspect to find a kidnapped child. The child was saved. The suspect’s family has complained. (a) Discuss the ethical issues. (b) Does the result change your view? (c) What action will you take?',
    'A factory in your district gives jobs to 3,000 people and lets untreated water into the river. Two villages downstream have seen more illness. Closing it will end the jobs before the festival season. (a) Identify the stakeholders and their interests. (b) What are the options? (c) Suggest a plan with a time line.',
  ]),
  P('essay', 'UPSC', 'Essay', 125, 1100, 90, [
    'A river does not drink its own water.',
    'The map is not the territory.',
    'What we do not measure, we do not see.',
    'Freedom is the discipline to say no.',
    'Technology gives us answers; education teaches us questions.',
    'A society is judged by how it treats those who cannot repay it.',
    'The shortest road is not always the quickest.',
    'Climate change is a question of justice before it is a question of science.',
    'Democracy needs listeners more than speakers.',
    'India’s cities: engines of growth or magnets of despair?',
    'Work will change; dignity must not.',
    'History is written in ink, and remembered in pencil.',
  ]),
  P('bgs1', 'BPSC', 'GS I: history, culture, Bihar', 38, 500, 25, [
    'Describe the main features of Mauryan art and architecture, with examples from Bihar.',
    'Assess the importance of the Champaran Satyagraha in the national movement.',
    'Discuss the role of Kunwar Singh in the revolt of 1857.',
    'What were the causes and results of the Santhal rising of 1855–56?',
    'Examine the contribution of Bihar to the Quit India Movement.',
    'Write a critical note on the Patna Kalam school of painting.',
    'Discuss the views of Gandhi and Tagore on nationalism and education.',
    'Evaluate the role of Jawaharlal Nehru in building modern India.',
    'What were the aims of the Kisan Sabha movement led by Swami Sahajanand Saraswati?',
  ]),
  P('bgs2', 'BPSC', 'GS II: polity, economy, science', 38, 500, 25, [
    'Discuss the role of the Governor in state politics, with special reference to Bihar.',
    'What are the major causes of floods in north Bihar? Suggest lasting solutions.',
    'Examine the effect of coalition politics on the working of the Indian federation.',
    'Why is industrial growth slow in Bihar? Suggest measures to speed it up.',
    'Discuss the working of Panchayati Raj institutions in Bihar after the Act of 2006.',
    'How can science and technology help to control drought and flood in Bihar?',
    'Critically examine the condition of agriculture in Bihar and the role of road maps for farming.',
    'What is the importance of space technology in the development of India?',
    'Discuss migration from Bihar: its causes, its effects and what the state can do.',
  ]),
  P('bessay', 'BPSC', 'Essay', 100, 700, 55, [
    'हड़बड़ी के बियाह, कनपटी में सेनुर।',
    'मूस मोटइहें, लोढ़ा होइहें।',
    'नाच न जाने, आँगन टेढ़।',
    'Bihar’s youth: its greatest strength and its hardest question',
    'The Ganga in the life of Bihar',
    'Knowledge without character is like a lamp without oil.',
    'Can prohibition alone change a society?',
    'Women’s reservation in panchayats: a silent revolution',
    'Social media and the end of patience',
  ]),
  P('bank', 'Banks', 'Descriptive paper', 25, 250, 20, [
    'Essay: Is a cashless India good for everyone?',
    'Essay: Will artificial intelligence take away banking jobs, or change them?',
    'Essay: Financial literacy should be taught in every school.',
    'Essay: Climate risk is also a banking risk.',
    'E-mail: You are a branch manager. Write to all customers about a new kind of phone fraud and how to stay safe.',
    'E-mail: You are an officer. Write to your regional office to ask for one more cash counter, with reasons.',
    'E-mail: A senior citizen has complained that your staff were rude. Write a reply to the customer.',
    'Report: Write a report on a financial literacy camp held by your branch in a village.',
    'Situation: The server is down on pension day and 60 elderly customers are waiting. Say what you will do in the first hour.',
    'Situation: A colleague shares a password with you “to save time”. Say what you will do and why.',
  ]),
];

const ALL = new Map(PROMPT_PAPERS.flatMap(p => p.prompts.map(q => [q.id, { ...q, paper: p }] as const)));
export const promptById = (id: string) => ALL.get(id);
