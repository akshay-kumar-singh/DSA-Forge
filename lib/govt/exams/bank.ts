import type { Exam } from '../types';
import { COMPUTER, ENGLISH_BANK, GA_BANK, MATHS_BANK, REASONING_BANK, REASONING_BANK_MAINS } from './groups';

const BANKING = ['k-rbi', 'k-accounts', 'k-finance'];
const ENGLISH_LINES = ['Reading comprehension, cloze test, error spotting, sentence improvement, fillers.', 'Para jumbles, word swap, vocabulary in context.'];
const QUANT_PRE = ['Simplification and approximation, number series, quadratic comparison.', 'One or two data interpretation sets.', 'Arithmetic: percentage, ratio, average, profit and loss, interest, mixture, time and work, speed, partnership, ages, mensuration, probability.'];
const REASONING_PRE = ['Seating and puzzles: 15 to 20 questions in most papers.', 'Syllogism, inequality, coding, blood relation, direction, order and ranking, alphabet and number series.'];
const QUANT_MAIN = ['Caselets, tables, bar, line, pie, radar and mixed charts, missing data.', 'Arithmetic inside data sets, data sufficiency, quantity comparison, quadratic and series at a harder level.'];
const REASONING_MAIN = ['Puzzles with three and four variables, seating with conditions, input–output, coded inequalities and directions.', 'Critical reasoning: statement and assumption, conclusion, course of action, cause and effect, data sufficiency.'];
const GA_LINES = ['Banking and economy news of the last six months.', 'RBI, monetary policy, banking terms, government schemes, budget and survey.', 'Static facts: headquarters, awards, summits, sports.'];
const BOOKS = [
  { subject: 'Maths', pick: 'One arithmetic concept book, then daily data interpretation sets' },
  { subject: 'Reasoning', pick: 'Three puzzles a day from any bank test series' },
  { subject: 'English', pick: 'Editorial page of a business paper, 20 minutes a day' },
  { subject: 'Banking awareness', pick: 'RBI website (monetary policy, FAQs), a monthly banking capsule' },
];
const IBPS = { label: 'IBPS', url: 'https://www.ibps.in/' };
const RBI = { label: 'RBI', url: 'https://www.rbi.org.in/' };
const SBI_LINK = { label: 'SBI careers', url: 'https://sbi.bank.in/web/careers/current-openings' };

/** The two mock steps every bank exam shares. */
const mocks = (pre: string, main: string, preGate: string, mainGate: string) => [
  { id: 'pre', title: 'Prelims mocks', track: { kind: 'papers' as const, papers: [{ id: pre, full: 12 }] }, points: ['Twenty minutes a section, no going back. Speed is the whole exam.', 'Reasoning: do the short ones first, then the puzzles you can see through in a minute.'], gate: preGate },
  { id: 'main', title: 'Mains mocks', track: { kind: 'papers' as const, papers: [{ id: main, full: 10 }] }, points: ['Start these before the Prelims result. There are only a few weeks between the two.', 'Six months of banking news decides the general awareness section.'], gate: mainGate },
];

export const BANK: Exam[] = [
  {
    id: 'ibps-po',
    family: 'bank',
    name: 'IBPS PO',
    full: 'Probationary Officer / Management Trainee in public sector banks',
    about: 'Officer posts in public sector banks other than SBI, through one exam a year.',
    headline: 'Prelims is pure speed. Mains has harder data and puzzles, and banking news on top.',
    posts: ['Probationary Officer / Management Trainee, Scale I'],
    pay: 'Scale I, ₹48,480 basic',
    eligibility: { education: 'Any degree.', age: '20–30 on 1 July of the year of the notice. OBC +3, SC/ST +5.' },
    stages: [
      {
        id: 'pre', name: 'Prelims', format: '100 questions · 100 marks · 60 minutes · a quarter of the marks cut for a wrong answer', role: 'Only shortlists for Mains. You must clear each section and the total.', papers: ['ibpspo-pre'],
        points: ['Twenty minutes for each section.'],
        sections: [
          { name: 'English Language', questions: 30, marks: 30, minutes: 20, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Quantitative Aptitude', questions: 35, marks: 30, minutes: 20, topics: MATHS_BANK, lines: QUANT_PRE },
          { name: 'Reasoning Ability', questions: 35, marks: 40, minutes: 20, topics: REASONING_BANK, lines: REASONING_PRE },
        ],
      },
      {
        id: 'main', name: 'Mains', format: '170 questions · 200 marks · 160 minutes, then a 25-mark written paper in 30 minutes', role: 'Eighty per cent of the final merit.', papers: ['ibpspo-main'],
        sections: [
          { name: 'Reasoning', questions: 40, marks: 60, minutes: 45, topics: [...REASONING_BANK_MAINS, 'k-puzzles', 'k-machine'], lines: REASONING_MAIN },
          { name: 'General, Economy, Banking & Digital Awareness', questions: 50, marks: 60, minutes: 35, topics: [...GA_BANK, ...BANKING, 'c-network', 'c-internet'], lines: GA_LINES },
          { name: 'English Language', questions: 40, marks: 20, minutes: 35, topics: [...ENGLISH_BANK, 'k-english'], lines: ENGLISH_LINES },
          { name: 'Data Analysis & Interpretation', questions: 40, marks: 60, minutes: 45, topics: [...MATHS_BANK, 'k-di'], lines: QUANT_MAIN },
          { name: 'Descriptive: essay and comprehension', questions: 2, marks: 25, minutes: 30, topics: ['e-writing', 'k-descriptive'] },
        ],
      },
      { id: 'interview', name: 'Personality test and interview', format: '100 marks', role: 'Twenty per cent of the final merit.', sections: [{ name: 'Interview', marks: 100, topics: ['k-interview'] }] },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['History, geography, polity and science are hardly asked. Turn on “next exam first” in the plan if this is your nearest exam.', 'Learn squares to 30, cubes to 15 and fractions to 1/20 by heart.'], gate: '25 simplification questions in 12 minutes.' },
      { id: 'extra', title: 'Banking awareness, hard puzzles and data', track: { kind: 'topics', ids: ['k-puzzles', 'k-di', 'k-machine', 'k-rbi', 'k-accounts', 'k-finance', 'k-english', 'k-descriptive'] }, points: ['Two puzzles and one data set a day, timed at 8 minutes each.'], gate: 'Four puzzles out of five solved inside 8 minutes.' },
      ...mocks('ibpspo-pre', 'ibpspo-main', '65 or more out of 100 in five mocks in a row, with every section above 15.', '95 or more out of 200 in three mocks in a row.'),
      { id: 'interview', title: 'Interview', track: { kind: 'topics', ids: ['k-interview'] }, points: ['Why banking, after your degree and job? Have a true, short answer.'], gate: 'Three mock interviews done.' },
    ],
    books: BOOKS,
    cutoffs: [{ label: 'IBPS PO 2026', rows: [['Prelims, General (out of 100)', '49.68'], ['Prelims, SC · ST', '46.93 · 40.72'], ['Mains, General (out of 225)', '75.16']], note: 'From news reports of the score cards.' }],
    dates: [{ label: 'PO XVI (2026)', value: 'Form 1 to 21 July, Prelims August, Mains October, interview November–December 2026', official: true }, { label: 'PO XVII (2027)', value: 'IBPS prints its 2027–28 calendar around January', official: false }],
    cycle: 'Form in July, Prelims in August, Mains in October, interview in November or December, result in January.',
    links: [IBPS, { label: 'PO XVI notice', url: 'https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf' }, RBI],
  },
  {
    id: 'ibps-clerk',
    family: 'bank',
    name: 'IBPS Clerk',
    full: 'Customer Service Associate in public sector banks',
    about: 'Clerk posts in public sector banks, by state.',
    headline: 'The PO syllabus at an easier level, with no interview. Merit is the Mains score alone.',
    posts: ['Customer Service Associate'],
    pay: 'Basic from ₹24,050',
    eligibility: { education: 'Any degree, and the language of the state you apply for.', age: '20–28 on 1 August of the year of the notice. OBC +3, SC/ST +5.' },
    stages: [
      {
        id: 'pre', name: 'Prelims', format: '100 questions · 100 marks · 60 minutes · a quarter cut for a wrong answer', role: 'Only shortlists for Mains.', papers: ['ibpsclerk-pre'],
        sections: [
          { name: 'English Language', questions: 30, marks: 30, minutes: 20, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Numerical Ability', questions: 35, marks: 35, minutes: 20, topics: MATHS_BANK, lines: QUANT_PRE },
          { name: 'Reasoning Ability', questions: 35, marks: 35, minutes: 20, topics: REASONING_BANK, lines: REASONING_PRE },
        ],
      },
      {
        id: 'main', name: 'Mains', format: '160 questions · 200 marks · 125 minutes', role: 'The final merit.', papers: ['ibpsclerk-main'],
        sections: [
          { name: 'General & Financial Awareness', questions: 40, marks: 50, minutes: 20, topics: [...GA_BANK, ...BANKING], lines: GA_LINES },
          { name: 'General English', questions: 40, marks: 40, minutes: 35, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Reasoning Ability', questions: 40, marks: 60, minutes: 35, topics: [...REASONING_BANK_MAINS, 'k-puzzles', 'k-machine'], lines: REASONING_MAIN },
          { name: 'Quantitative Aptitude', questions: 40, marks: 50, minutes: 35, topics: [...MATHS_BANK, 'k-di'], lines: QUANT_MAIN },
        ],
      },
      { id: 'language', name: 'Local language test', format: 'Pass or fail', role: 'Not needed if your class 10 or 12 mark sheet shows the language.', sections: [{ name: 'Reading, writing, speaking', qualifying: true, topics: ['k-language'] }] },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Same list as IBPS PO. Accuracy first, then speed.'], gate: '30 or more right out of 35 in reasoning.' },
      { id: 'extra', title: 'Banking awareness, puzzles and data', track: { kind: 'topics', ids: ['k-puzzles', 'k-di', 'k-machine', 'k-rbi', 'k-accounts', 'k-finance', 'k-language'] }, points: ['General awareness is 40 questions in 20 minutes: the cheapest marks in the paper.'], gate: '30 or more right out of 40 in awareness.' },
      ...mocks('ibpsclerk-pre', 'ibpsclerk-main', '80 or more out of 100 in five mocks in a row.', '120 or more out of 200 in three mocks in a row.'),
    ],
    books: BOOKS,
    cutoffs: [],
    dates: [{ label: 'CSA XVI (2026)', value: 'Form 1 to 21 August, Prelims October, Mains December 2026', official: true }],
    cycle: 'Form in August, Prelims in October, Mains in December, allotment in March.',
    links: [IBPS, { label: 'CSA XVI notice', url: 'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf' }, RBI],
  },
  {
    id: 'sbi-po',
    family: 'bank',
    name: 'SBI PO',
    full: 'Probationary Officer in State Bank of India',
    about: 'Officer posts in SBI, the best paid of the bank entry jobs.',
    headline: 'The toughest bank Mains. Prelims has no cut-off for each section.',
    posts: ['Probationary Officer'],
    pay: '₹48,480 basic plus four advance increments',
    eligibility: { education: 'Any degree.', age: '21–30 on 1 April of the year of the notice. OBC +3, SC/ST +5.' },
    stages: [
      {
        id: 'pre', name: 'Prelims', format: '100 questions · 100 marks · 60 minutes · a quarter cut for a wrong answer', role: 'Only shortlists for Mains, on the total.', papers: ['sbipo-pre'],
        sections: [
          { name: 'English Language', questions: 40, marks: 40, minutes: 20, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Quantitative Aptitude', questions: 30, marks: 30, minutes: 20, topics: MATHS_BANK, lines: QUANT_PRE },
          { name: 'Reasoning Ability', questions: 30, marks: 30, minutes: 20, topics: REASONING_BANK, lines: REASONING_PRE },
        ],
      },
      {
        id: 'main', name: 'Mains', format: '170 questions · 200 marks · 3 hours, then a 30-mark written paper in 30 minutes', role: 'Most of the final merit.', papers: ['sbipo-main'],
        sections: [
          { name: 'Reasoning & Computer Aptitude', questions: 40, marks: 60, minutes: 50, topics: [...REASONING_BANK_MAINS, 'k-puzzles', 'k-machine', ...COMPUTER], lines: REASONING_MAIN },
          { name: 'Data Analysis & Interpretation', questions: 30, marks: 60, minutes: 45, topics: [...MATHS_BANK, 'k-di'], lines: QUANT_MAIN },
          { name: 'General, Economy & Banking Awareness', questions: 60, marks: 60, minutes: 45, topics: [...GA_BANK, ...BANKING], lines: GA_LINES },
          { name: 'English Language', questions: 40, marks: 20, minutes: 40, topics: [...ENGLISH_BANK, 'k-english'], lines: ENGLISH_LINES },
          { name: 'Descriptive: e-mail, situation analysis, report or précis', questions: 3, marks: 30, minutes: 30, topics: ['e-writing', 'k-descriptive'] },
        ],
      },
      { id: 'interview', name: 'Psychometric test, group exercise and interview', format: 'Group exercise 20 · interview 30', role: 'Added after scaling with the Mains marks.', sections: [{ name: 'Group exercise and interview', marks: 50, topics: ['k-interview'] }] },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['English is 40 questions in Prelims. Read one editorial a day from the start.'], gate: '30 or more right out of 40 in English.' },
      { id: 'extra', title: 'Hard puzzles, data and banking awareness', track: { kind: 'topics', ids: ['k-puzzles', 'k-di', 'k-machine', 'k-rbi', 'k-accounts', 'k-finance', 'k-english', 'k-descriptive'] }, points: ['Each data question in Mains is worth two marks. Two good sets change your rank.'], gate: 'Two Mains-level data sets solved in 20 minutes.' },
      ...mocks('sbipo-pre', 'sbipo-main', '65 or more out of 100 in five mocks in a row.', '90 or more out of 200 in three mocks in a row.'),
      { id: 'interview', title: 'Group exercise and interview', track: { kind: 'topics', ids: ['k-interview'] }, points: ['Speak early, speak twice, and bring one number.'], gate: 'Three mock rounds done.' },
    ],
    books: BOOKS,
    cutoffs: [],
    dates: [{ label: 'SBI PO 2026', value: 'Form 18 June to 8 July, Prelims August, Mains September 2026', official: true }],
    cycle: 'Form in June, Prelims in August, Mains in September, interview in October or November.',
    links: [SBI_LINK, RBI],
  },
  {
    id: 'sbi-clerk',
    family: 'bank',
    name: 'SBI Clerk',
    full: 'Junior Associate (Customer Support & Sales)',
    about: 'Clerk posts in SBI, by state.',
    headline: 'Like IBPS Clerk with a longer Mains. No interview, but a local language test.',
    posts: ['Junior Associate'],
    pay: '₹24,050 basic; graduates start at ₹26,730',
    eligibility: { education: 'Any degree, and the language of the state you apply for.', age: '20–28 on 1 April of the year of the notice. OBC +3, SC/ST +5.' },
    stages: [
      {
        id: 'pre', name: 'Prelims', format: '100 questions · 100 marks · 60 minutes · a quarter cut for a wrong answer', role: 'Only shortlists for Mains.', papers: ['sbiclerk-pre'],
        sections: [
          { name: 'English Language', questions: 30, marks: 30, minutes: 20, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Numerical Ability', questions: 35, marks: 35, minutes: 20, topics: MATHS_BANK, lines: QUANT_PRE },
          { name: 'Reasoning Ability', questions: 35, marks: 35, minutes: 20, topics: REASONING_BANK, lines: REASONING_PRE },
        ],
      },
      {
        id: 'main', name: 'Mains', format: '190 questions · 200 marks · 2 hours 40 minutes', role: 'The final merit.', papers: ['sbiclerk-main'],
        sections: [
          { name: 'General & Financial Awareness', questions: 50, marks: 50, minutes: 35, topics: [...GA_BANK, ...BANKING], lines: GA_LINES },
          { name: 'General English', questions: 40, marks: 40, minutes: 35, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Quantitative Aptitude', questions: 50, marks: 50, minutes: 45, topics: [...MATHS_BANK, 'k-di'], lines: QUANT_MAIN },
          { name: 'Reasoning & Computer Aptitude', questions: 50, marks: 60, minutes: 45, topics: [...REASONING_BANK_MAINS, 'k-puzzles', 'k-machine', ...COMPUTER], lines: REASONING_MAIN },
        ],
      },
      { id: 'language', name: 'Local language test', format: 'Pass or fail', role: 'Not needed if your class 10 or 12 mark sheet shows the language.', sections: [{ name: 'Reading, writing, speaking', qualifying: true, topics: ['k-language'] }] },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Same list as IBPS Clerk.'], gate: '30 or more right out of 35 in reasoning.' },
      { id: 'extra', title: 'Banking awareness, puzzles and data', track: { kind: 'topics', ids: ['k-puzzles', 'k-di', 'k-machine', 'k-rbi', 'k-accounts', 'k-finance', 'k-language'] }, points: ['Fifty awareness questions in 35 minutes. Add SBI news.'], gate: '35 or more right out of 50 in awareness.' },
      ...mocks('sbiclerk-pre', 'sbiclerk-main', '80 or more out of 100 in five mocks in a row.', '115 or more out of 200 in three mocks in a row.'),
    ],
    books: BOOKS,
    cutoffs: [],
    dates: [{ label: 'SBI Clerk 2026', value: 'Form 11 to 31 August, Prelims September 2026', official: true }],
    cycle: 'Form in August, Prelims in September, Mains one to two months later.',
    links: [SBI_LINK, RBI],
  },
  {
    id: 'ibps-rrb',
    family: 'bank',
    name: 'Gramin Bank',
    full: 'IBPS RRB: Officer Scale I and Office Assistant in Regional Rural Banks',
    about: 'Officer and clerk posts in regional rural banks, near home.',
    headline: 'No English in Prelims. In Mains you choose English or Hindi.',
    posts: ['Officer Scale I (Assistant Manager)', 'Office Assistant (Multipurpose)'],
    pay: 'About the same basic as IBPS PO and Clerk',
    eligibility: { education: 'Any degree, and the local language of the state (studied up to class 8 or more).', age: '18–30 for Officer Scale I, 18–28 for Office Assistant. OBC +3, SC/ST +5.' },
    stages: [
      {
        id: 'pre', name: 'Prelims', format: '80 questions · 80 marks · 45 minutes · a quarter cut for a wrong answer', role: 'Only shortlists for Mains.', papers: ['rrbpo-pre'],
        sections: [
          { name: 'Reasoning', questions: 40, marks: 40, minutes: 25, topics: REASONING_BANK, lines: REASONING_PRE },
          { name: 'Quantitative Aptitude (Numerical Ability for clerks)', questions: 40, marks: 40, minutes: 20, topics: MATHS_BANK, lines: QUANT_PRE },
        ],
      },
      {
        id: 'main', name: 'Mains', format: '200 questions · 200 marks · 2 hours · a quarter of the marks cut for a wrong answer', role: 'The final merit for clerks. Officers have an interview after it.', papers: ['rrbpo-main'],
        sections: [
          { name: 'Reasoning', questions: 40, marks: 50, minutes: 30, topics: [...REASONING_BANK_MAINS, 'k-puzzles'], lines: REASONING_MAIN },
          { name: 'Computer Knowledge', questions: 40, marks: 20, minutes: 15, topics: COMPUTER, lines: ['Hardware, software, MS Office, internet, networks, short forms.'] },
          { name: 'General Awareness', questions: 40, marks: 40, minutes: 15, topics: [...GA_BANK, ...BANKING], lines: GA_LINES },
          { name: 'English or Hindi', questions: 40, marks: 40, minutes: 30, topics: ENGLISH_BANK, lines: ENGLISH_LINES },
          { name: 'Quantitative Aptitude', questions: 40, marks: 50, minutes: 30, topics: [...MATHS_BANK, 'k-di'], lines: QUANT_MAIN },
        ],
      },
      { id: 'interview', name: 'Interview (officers only)', format: '100 marks', role: 'Twenty per cent of the final merit for officers.', sections: [{ name: 'Interview', marks: 100, topics: ['k-interview'] }] },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Computer is a full section here. Do not leave it out.'], gate: '35 or more right out of 40 in reasoning.' },
      { id: 'extra', title: 'Banking awareness, puzzles and data', track: { kind: 'topics', ids: ['k-puzzles', 'k-di', 'k-rbi', 'k-accounts', 'k-finance'] }, points: ['Add rural banking: NABARD, Kisan Credit Card, priority sector.'], gate: '30 or more right out of 40 in awareness.' },
      ...mocks('rrbpo-pre', 'rrbpo-main', '65 or more out of 80 in five mocks in a row.', '125 or more out of 200 in three mocks in a row.'),
      { id: 'interview', title: 'Interview (officers)', track: { kind: 'topics', ids: ['k-interview'] }, points: ['Know the bank you listed first: sponsor, branches, districts.'], gate: 'Two mock interviews done.' },
    ],
    books: BOOKS,
    cutoffs: [],
    dates: [{ label: 'RRB XV (2026)', value: 'Form 1 to 21 September, Prelims November–December, Mains December 2026 or January 2027', official: true }],
    cycle: 'Form in September, Prelims in November or December, Mains in December or January, interview in January or February.',
    links: [IBPS, { label: 'RRB XV notice', url: 'https://www.ibps.in/wp-content/uploads/CRP-RRBs-XV-notification_Revised.pdf' }, RBI],
  },
];
