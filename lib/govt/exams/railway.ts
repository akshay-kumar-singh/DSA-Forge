import type { Exam } from '../types';
import { GA_RAILWAY, MATHS_RAILWAY, REASONING_RAILWAY, SCIENCE, STATIC_GK } from './groups';

const SITES = [
  { label: 'Railway recruitment (all boards)', url: 'https://rrb.indianrailways.gov.in/' },
  { label: 'Apply', url: 'https://www.rrbapply.gov.in/' },
];

const MATHS_LINES = ['Number system, decimals, fractions, LCM, HCF, ratio and proportion, percentage, mensuration.', 'Time and work, time and distance, simple and compound interest, profit and loss.', 'Elementary algebra, geometry and trigonometry, elementary statistics.'];
const MATHS_L1 = ['Number system, BODMAS, decimals, fractions, LCM, HCF, ratio and proportion, percentages, mensuration.', 'Time and work, time and distance, simple and compound interest, profit and loss, pipes and cistern.', 'Algebra, geometry and trigonometry, elementary statistics, square root, age calculations, calendar and clock.'];
const REASONING_NTPC = ['Analogies, number and alphabet series, coding and decoding, mathematical operations, similarities and differences, relationships.', 'Analytical reasoning, syllogism, jumbling, Venn diagrams, puzzle, data sufficiency.', 'Statement and conclusion, statement and courses of action, decision making, maps, interpretation of graphs.'];
const REASONING_L1 = ['Analogies, alphabetical and number series, coding and decoding, mathematical operations, relationships, syllogism, jumbling, Venn diagram.', 'Data interpretation and sufficiency, conclusions and decision making, similarities and differences, analytical reasoning, classification, directions, statement: arguments and assumptions.'];
const GA_LINES = [
  'Current events, games and sports, art and culture, Indian literature, monuments and places.',
  'General science and life science up to class 10 CBSE.',
  'History of India and the freedom struggle. Physical, social and economic geography of India and the world.',
  'Indian polity and governance. Indian economy. Famous people. Flagship government programmes.',
  'Science and technology, with the space and nuclear programme. UN and world organisations. Environmental issues.',
  'Basics of computers, common abbreviations, transport systems, flora and fauna, government and public sector organisations.',
];
const ALL_REASONING = [...REASONING_RAILWAY, 'm-di'];

export const RAILWAY: Exam[] = [
  {
    id: 'rrb-ntpc',
    family: 'railway',
    name: 'RRB NTPC',
    full: 'Non-Technical Popular Categories',
    about: 'Clerk, accounts, ticket supervisor and goods train manager posts in Indian Railways.',
    headline: 'Two computer tests and no typing or aptitude test in the 2026 graduate notice. General awareness is the biggest part of both.',
    posts: ['Goods Train Manager', 'Chief Commercial cum Ticket Supervisor', 'Senior Clerk cum Typist', 'Junior Accounts Assistant cum Typist', 'Under-graduate posts: clerks, trains clerk'],
    pay: 'Graduate posts at Pay Level 5 (₹29,200) and Level 6 (₹35,400)',
    eligibility: {
      education: 'Any degree for graduate posts. Class 12 for under-graduate posts.',
      age: '18–33 for graduate posts, 18–30 for class 12 posts. OBC +3, SC/ST +5.',
      more: ['Station Master is now a separate exam (CEN 08/2026): one computer test and an aptitude test.', 'Pass marks: 40% for general and EWS, 30% for OBC and SC, 25% for ST.'],
    },
    stages: [
      {
        id: 'cbt1', name: 'CBT-1', format: '100 questions · 100 marks · 90 minutes · one third cut for a wrong answer', role: 'Only shortlists for CBT-2.', papers: ['ntpc-1'],
        points: ['One common clock. You can move between sections.'],
        sections: [
          { name: 'General Awareness', questions: 40, marks: 40, topics: [...GA_RAILWAY, 'y-railway', 'y-science'], lines: GA_LINES },
          { name: 'Mathematics', questions: 30, marks: 30, topics: MATHS_RAILWAY, lines: MATHS_LINES },
          { name: 'Reasoning', questions: 30, marks: 30, topics: ALL_REASONING, lines: REASONING_NTPC },
        ],
      },
      {
        id: 'cbt2', name: 'CBT-2', format: '120 questions · 120 marks · 90 minutes · one third cut for a wrong answer', role: 'Decides the final merit.', papers: ['ntpc-2'],
        sections: [
          { name: 'General Awareness', questions: 50, marks: 50, topics: [...GA_RAILWAY, 'y-railway', 'y-science'], lines: GA_LINES },
          { name: 'Mathematics', questions: 35, marks: 35, topics: MATHS_RAILWAY, lines: MATHS_LINES },
          { name: 'Reasoning', questions: 35, marks: 35, topics: ALL_REASONING, lines: REASONING_NTPC },
        ],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['No English here. Give that time to science and general awareness.', 'Science up to class 10: read the NCERT, not a guide.'], gate: 'Topic quizzes above 75% in science and maths.' },
      { id: 'extra', title: 'Science drill and railway GK', track: { kind: 'topics', ids: ['y-science', 'y-railway'] }, points: ['Physics numericals and chemistry reactions repeat every year.'], gate: '18 or more right out of 20 science questions.' },
      { id: 'cbt1', title: 'CBT-1 mocks', track: { kind: 'papers', papers: [{ id: 'ntpc-1', full: 12 }] }, points: ['General awareness in 12 minutes, then maths and reasoning.', 'Previous-year questions repeat a lot. Read all shifts of the last cycle.'], gate: '80 or more out of 100 in five mocks in a row.' },
      { id: 'cbt2', title: 'CBT-2 mocks', track: { kind: 'papers', papers: [{ id: 'ntpc-2', full: 10 }] }, points: ['120 questions in 90 minutes: 45 seconds each. Leave long ones at once.'], gate: '95 or more out of 120 in three mocks in a row.' },
      { id: 'docs', title: 'Documents and medical', track: { kind: 'manual' }, length: 'after CBT-2', points: ['Goods Train Manager needs the A-2 eyesight standard. Check your eyes before you give preferences.'], gate: 'Certificates ready with the names spelled the same everywhere.' },
    ],
    books: [
      { subject: 'General awareness', pick: 'Lucent’s General Knowledge, monthly current affairs' },
      { subject: 'Science', pick: 'NCERT science class 6 to 10' },
      { subject: 'Maths & reasoning', pick: 'Railway previous-year chapter-wise sets' },
    ],
    cutoffs: [{ label: 'Pass marks (the real cut-off is higher and differs by board)', rows: [['General, EWS', '40%'], ['OBC, SC', '30%'], ['ST', '25%']] }],
    dates: [
      { label: 'Graduate CBT-1 (CEN 06/2026)', value: '23 to 31 December 2026', official: true },
      { label: 'Under-graduate CBT-1 (CEN 07/2026)', value: '2 to 11 January 2027', date: '2027-01-02', official: true },
    ],
    cycle: 'The railway calendar now has NTPC every year, with the notice in the second half.',
    links: SITES,
  },
  {
    id: 'rrb-groupd',
    family: 'railway',
    name: 'RRB Group D',
    full: 'Level 1 posts',
    about: 'Track maintainer, assistant and pointsman posts, open after class 10.',
    headline: 'One paper and one physical test. A quarter of the paper is class 10 science.',
    posts: ['Track Maintainer Grade IV', 'Assistant: workshop, loco shed, signal, bridge', 'Pointsman B'],
    pay: 'Pay Level 1, ₹18,000',
    eligibility: { education: 'Class 10 or ITI.', age: '18–33. OBC +3, SC/ST +5.', more: ['Pass marks: 40% for general and EWS, 30% for OBC, SC and ST.'] },
    stages: [
      {
        id: 'cbt', name: 'Computer test', format: '100 questions · 100 marks · 90 minutes · one third cut for a wrong answer', role: 'Decides the merit. Three times the posts are called for the physical test.', papers: ['groupd'],
        sections: [
          { name: 'General Science', questions: 25, marks: 25, topics: [...SCIENCE, 'y-science'], lines: ['Physics, chemistry and life sciences of class 10 level (CBSE).'] },
          { name: 'Mathematics', questions: 25, marks: 25, topics: [...MATHS_RAILWAY, 'r-calendar'], lines: MATHS_L1 },
          { name: 'Reasoning', questions: 30, marks: 30, topics: ALL_REASONING, lines: REASONING_L1 },
          { name: 'General Awareness & Current Affairs', questions: 20, marks: 20, topics: GA_RAILWAY.filter(t => !SCIENCE.includes(t)).concat('y-railway'), lines: ['Science and technology, sports, culture, personalities, economics, politics and other important subjects.'] },
        ],
      },
      {
        id: 'pet', name: 'Physical test', format: 'Pass or fail', role: 'Must be cleared. One chance only.',
        sections: [{ name: 'Weight and run', qualifying: true, topics: ['y-physical'], lines: ['Men: carry 35 kg for 100 m in 2 minutes, then run 1,000 m in 4 minutes 15 seconds.', 'Women: carry 20 kg for 100 m in 2 minutes, then run 1,000 m in 5 minutes 40 seconds.'] }],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Science, maths and reasoning are 80 of the 100 marks.'], gate: 'Topic quizzes above 75% in science.' },
      { id: 'extra', title: 'Science drill, railway GK, running', track: { kind: 'topics', ids: ['y-science', 'y-railway', 'y-physical'] }, points: ['Carry weight and run on alternate days for eight weeks.'], gate: '1,000 m in under 4 minutes.' },
      { id: 'mocks', title: 'Mocks', track: { kind: 'papers', papers: [{ id: 'groupd', full: 14 }] }, points: ['Science first, in 15 minutes. It needs no calculation.'], gate: '80 or more out of 100 in five mocks in a row.' },
    ],
    books: [
      { subject: 'Science', pick: 'NCERT science class 9 and 10' },
      { subject: 'Everything else', pick: 'Lucent’s General Knowledge and Group D previous-year papers' },
    ],
    cutoffs: [{ label: 'Pass marks (the real cut-off is higher and differs by board)', rows: [['General, EWS', '40%'], ['OBC, SC, ST', '30%']] }],
    dates: [{ label: 'Last notice (CEN 09/2025)', value: '22,195 posts. New Level 1 posts were approved in November 2026; no notice yet.', official: false }],
    cycle: 'A large notice every one to two years, usually late in the year.',
    links: SITES,
  },
  {
    id: 'rrb-alp',
    family: 'railway',
    name: 'RRB ALP',
    full: 'Assistant Loco Pilot',
    about: 'Drives trains, first as assistant to the loco pilot.',
    headline: 'Only for ITI, or a diploma or degree in mechanical, electrical, electronics or automobile engineering. A computer science degree is not on the list.',
    posts: ['Assistant Loco Pilot'],
    pay: 'Pay Level 2, ₹19,900, plus running allowance',
    eligibility: { education: 'Class 10 with ITI or apprenticeship in a listed trade, or a diploma or degree in mechanical, electrical, electronics or automobile engineering.', age: '18–30. OBC +3, SC/ST +5.', more: ['Needs the A-1 medical standard: strong eyesight without glasses.'] },
    stages: [
      {
        id: 'cbt1', name: 'CBT-1', format: '75 questions · 75 marks · 60 minutes · one third cut for a wrong answer', role: 'Only shortlists for CBT-2.', papers: ['alp-1'],
        points: ['General awareness was removed in the 2026 notice. It gives no count for each section; the split below is an even one.'],
        sections: [
          { name: 'Mathematics', questions: 25, marks: 25, topics: [...MATHS_RAILWAY, 'r-calendar'], lines: MATHS_L1 },
          { name: 'Mental Ability', questions: 25, marks: 25, topics: ALL_REASONING, lines: REASONING_L1 },
          { name: 'General Science', questions: 25, marks: 25, topics: [...SCIENCE, 'y-science'], lines: ['Physics, chemistry and life sciences of class 10 level.'] },
        ],
      },
      {
        id: 'cbt2', name: 'CBT-2', format: 'Part A 100 questions in 90 minutes · Part B 75 questions in 60 minutes · one third cut', role: 'Part A counts for half of the final merit. Part B needs 35%.',
        sections: [
          { name: 'Part A: Maths, reasoning, basic science & engineering', questions: 100, marks: 100, minutes: 90, topics: [...MATHS_RAILWAY, ...ALL_REASONING, 's-motion', 's-energy', 's-heat', 's-electric', 'y-engineering'], lines: ['Engineering drawing, units, mass, weight and density, work, power and energy, speed and velocity, heat and temperature, basic electricity, levers and simple machines, occupational safety, environment education, IT literacy.'] },
          { name: 'Part B: your trade', questions: 75, marks: 75, minutes: 60, qualifying: true, topics: ['y-trade'], lines: ['The syllabus of your trade as fixed by the Directorate General of Training.'] },
        ],
      },
      {
        id: 'cbat', name: 'Aptitude test (CBAT)', format: 'At least 42 marks in each part · no negative marking', role: 'Counts for the other half of the merit.',
        sections: [{ name: 'Aptitude batteries', topics: ['y-aptitude'] }],
      },
    ],
    roadmap: [
      { id: 'check', title: 'Check that you qualify', track: { kind: 'manual' }, length: 'one evening', points: ['Match your ITI trade or engineering branch with the notice.', 'Get your eyesight tested. A-1 is strict.'], gate: 'Both are clear yes.' },
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Maths, reasoning and science only.'], gate: 'Topic quizzes above 75% in all three.' },
      { id: 'science', title: 'Science drill', track: { kind: 'topics', ids: ['y-science'] }, points: ['A third of the paper. Class 9 and 10 NCERT, back exercises included.'], gate: '20 or more right out of 25 science questions.' },
      { id: 'cbt1', title: 'CBT-1 mocks', track: { kind: 'papers', papers: [{ id: 'alp-1', full: 12 }] }, points: ['48 seconds a question.'], gate: '60 or more out of 75 in five mocks in a row.' },
      { id: 'cbt2', title: 'Engineering basics, trade and aptitude test', track: { kind: 'topics', ids: ['y-engineering', 'y-trade', 'y-aptitude'] }, points: ['Aptitude batteries improve fast with a week of practice on the sample tests.'], gate: 'Trade paper above 50% at home.' },
    ],
    books: [{ subject: 'All', pick: 'NCERT science 9–10, a basic science and engineering book for ALP, your ITI trade theory book' }],
    cutoffs: [{ label: 'Pass marks in CBT-1 and Part A', rows: [['General, EWS', '40%'], ['OBC, SC', '30%'], ['ST', '25%']] }],
    dates: [{ label: 'Last notice (CEN 01/2026)', value: '11,127 posts', official: true }],
    cycle: 'Every year since 2024, with the notice in the first half.',
    links: SITES,
  },
];
