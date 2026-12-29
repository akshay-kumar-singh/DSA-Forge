import type { Exam } from '../types';
import { ECONOMY, ENVIRONMENT, GEOGRAPHY, HISTORY, MATHS_BPSC, POLITY, REASONING_BPSC, SCIENCE, STATIC_GK } from './groups';

export const BPSC: Exam[] = [
  {
    id: 'bpsc-cce',
    family: 'bpsc',
    name: 'BPSC CCE',
    full: 'Integrated Combined Competitive Examination',
    about: 'SDM, DSP, revenue, block and other gazetted posts of the Bihar government.',
    headline: 'One Prelims paper, no CSAT. The common syllabus covers most of it; Bihar special decides who crosses the line.',
    posts: ['Bihar Administrative Service (SDM)', 'Bihar Police Service (DSP)', 'Assistant Commissioner, State Tax', 'Revenue Officer, Rural Development Officer', 'Supply Inspector, welfare officers and others'],
    pay: 'Most posts at Pay Level 7 (₹44,900) or Level 9 (₹53,100)',
    eligibility: {
      education: 'Any degree from a recognised university.',
      age: '20, 21 or 22 at the least, by post. Up to 37 for general men, 40 for women and BC/EBC, 42 for SC/ST.',
      more: ['Candidates of any state can apply. Reservation is for people of Bihar only.', 'Age limits are the usual ones. Check them in the notice of your year.'],
    },
    stages: [
      {
        id: 'prelims', name: 'Prelims', format: 'One paper · 150 questions · 150 marks · 2 hours · one third cut for a wrong answer',
        role: 'Only shortlists for Mains, about ten times the posts.',
        papers: ['bpsc-pt'],
        points: ['Every question has five choices. The fifth, E, means “Not attempted”.', 'Mark E if you leave a question. If you mark nothing at all, one third of a mark is cut.'],
        sections: [
          { name: 'History & national movement', marks: 32, topics: [...HISTORY, 'b-history', 'b-freedom'], lines: ['History of India and the salient features of the history of Bihar.', 'Indian National Movement and the role of Bihar in it.'] },
          { name: 'Geography', marks: 18, topics: [...GEOGRAPHY, 'b-geography'], lines: ['General geography, and the geographical divisions and major river systems of Bihar.'] },
          { name: 'Polity & economy', marks: 28, topics: [...POLITY, ...ECONOMY, 'b-economy', 'b-government'], lines: ['Indian polity and economy, and the major changes in the economy of Bihar after independence.'] },
          { name: 'General science', marks: 28, topics: [...SCIENCE, ...ENVIRONMENT], lines: ['General science.'] },
          { name: 'Current events & static facts', marks: 32, topics: [...STATIC_GK, 'b-culture'], lines: ['Current events of national and international importance.'] },
          { name: 'General mental ability', marks: 12, topics: [...MATHS_BPSC, ...REASONING_BPSC], lines: ['Questions on general mental ability.'] },
        ],
      },
      {
        id: 'mains', name: 'Mains', format: 'Written · 900 marks count',
        role: 'Decides the interview call and most of the rank.',
        points: ['Hindi needs 30 marks out of 100. The optional is objective and only has to be passed.'],
        sections: [
          { name: 'General Hindi', marks: 100, minutes: 180, qualifying: true, topics: ['b-hindi'], lines: ['Essay, grammar, syntax and summary, at the level of the Bihar secondary board exam.'] },
          { name: 'General Studies I', marks: 300, minutes: 180, topics: ['h-company', 'h-rule', 'h-1857', 'h-reform', 'h-congress', 'h-gandhi', 'h-architecture', 'b-freedom', 'b-culture', 'b-gs1', 'b-stats'], lines: ['Modern history and culture of India, with Bihar: Santhal rising, 1857, Birsa movement, Champaran, Quit India; Mauryan and Pala art, Patna Kalam painting; Gandhi, Tagore and Nehru.', 'Current events of national and international importance.', 'Statistical analysis, graphs and diagrams.'] },
          { name: 'General Studies II', marks: 300, minutes: 180, topics: [...POLITY, ...ECONOMY, 'g-physical', 'g-rivers', 'g-farming', 'g-minerals', 's-tech', 'b-geography', 'b-economy', 'b-government', 'b-gs2'], lines: ['Indian polity, including the political system of Bihar.', 'Indian economy and geography of India, including Bihar.', 'The role and impact of science and technology in the development of India and Bihar.'] },
          { name: 'Essay', marks: 300, minutes: 180, topics: ['b-essay'], lines: ['Three sections, one essay from each, 100 marks each.'] },
          { name: 'Optional (objective)', marks: 100, questions: 100, minutes: 120, qualifying: true, topics: ['b-optional'], lines: ['One subject from the official list.'] },
        ],
      },
      {
        id: 'interview', name: 'Interview', format: '120 marks', role: 'Added to the 900 Mains marks. The final list is made out of 1,020.',
        sections: [{ name: 'Interview', marks: 120, topics: ['b-interview'] }],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['History, science and polity give the most marks. Do them first if time is short.', 'Current affairs: the last ten months, with Bihar news every week.'], gate: 'Topic quizzes above 70% in history, polity and science.' },
      { id: 'bihar', title: 'Bihar special', track: { kind: 'topics', ids: ['b-history', 'b-freedom', 'b-geography', 'b-economy', 'b-culture', 'b-government'] }, points: ['About 25 to 30 questions in Prelims, and a part of every Mains paper.', 'Read the summary of the Bihar Economic Survey and the state budget.'], gate: 'You can write 200 words on any Bihar topic without looking.' },
      { id: 'prelims', title: 'Prelims mocks', track: { kind: 'papers', papers: [{ id: 'bpsc-pt', full: 15 }] }, length: 'the last 5 to 6 weeks before Prelims', points: ['Practise with the fifth option, so that marking E becomes a habit.', 'Solve the last five years’ papers as full mocks.'], gate: '100 or more out of 150 in five papers in a row.' },
      { id: 'mains', title: 'Mains papers', track: { kind: 'topics', ids: ['b-hindi', 'b-stats', 'b-gs1', 'b-gs2', 'b-essay', 'b-optional'] }, length: 'the 2 to 3 months after Prelims', points: ['Statistics is the surest 70-odd marks in GS I. Practise one set a day.', 'One essay a week. Keep five Bihar proverbs ready with examples.', 'Pick an optional you studied at college. It only has to be passed.'], gate: 'All three written papers finished inside three hours.' },
      { id: 'interview', title: 'Interview', track: { kind: 'topics', ids: ['b-interview'] }, points: ['Your district, your degree, your job, and one week of Bihar news.'], gate: 'Three mock interviews done.' },
    ],
    books: [
      { subject: 'Base', pick: 'NCERT class 6 to 10 (Bihar board books for state history)' },
      { subject: 'GS', pick: 'Lucent’s General Knowledge, then Laxmikanth and Spectrum for Mains' },
      { subject: 'Bihar', pick: 'Bihar: Ek Samagra Adhyayan or a similar Bihar GK book, Bihar Economic Survey' },
      { subject: 'Practice', pick: 'BPSC solved papers of the last ten exams' },
      { subject: 'Hindi', pick: 'Any class 10 Hindi grammar and essay book' },
    ],
    cutoffs: [
      { label: '70th CCE Prelims (out of 150)', rows: [['Unreserved', '91'], ['Unreserved, women', '81'], ['EWS', '83'], ['SC', '70.33']], note: 'From news reports of the result. The Commission’s own sheet was not checked.' },
    ],
    dates: [
      { label: '72nd CCE Prelims', value: '17 January 2027, 12:00 to 14:00', date: '2027-01-17', official: true },
      { label: '72nd CCE posts', value: '1,189', official: true },
    ],
    cycle: 'One exam a year. Notice in the middle of the year, Prelims within three to six months, Mains two to four months after that.',
    links: [
      { label: 'BPSC website', url: 'https://bpsc.bihar.gov.in/' },
      { label: 'Notice on the 72nd Prelims', url: 'https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Important-Notice-Integrated-72nd-Pre-CCE-Exam_BPSC-20261222-3umnvi.pdf' },
      { label: 'Notice on option E', url: 'https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Kaagaz_20260502_160639877178_BPSC-20260502-zjmn51.pdf' },
    ],
  },
];
