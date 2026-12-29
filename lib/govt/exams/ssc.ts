import type { Exam } from '../types';
import { COMPUTER, ENGLISH_BASIC, ENGLISH_SSC, GS_ALL, MATHS_BASIC, MATHS_GD, MATHS_SSC1, MATHS_SSC2, REASONING_GD, REASONING_MTS, REASONING_SSC } from './groups';

const NOTICES = 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards';
const LINKS = (label: string, file: string) => [
  { label: 'SSC website', url: 'https://ssc.gov.in/' },
  { label, url: `${NOTICES}/${file}` },
];

const REASONING_LINES = [
  'Analogy, classification and series: semantic, symbolic, number and figural.',
  'Space orientation, Venn diagrams, drawing inferences, punched hole and pattern folding, figural completion, embedded figures.',
  'Critical thinking, problem solving, emotional intelligence, social intelligence, word building.',
  'Coding and decoding, numerical and symbolic operations, trends.',
];
const MATHS_LINES = [
  'Whole numbers, decimals, fractions and relations between numbers.',
  'Percentage, ratio and proportion, square roots, averages, interest, profit and loss, discount, partnership, mixture and alligation, time and distance, time and work.',
  'Basic algebraic identities and elementary surds, graphs of linear equations.',
  'Triangle and its centres, congruence and similarity, circle, chords, tangents, common tangents.',
  'Quadrilaterals, regular polygons, prism, cone, cylinder, sphere, hemisphere, cuboid, pyramid.',
  'Trigonometric ratios, degree and radian, standard identities, complementary angles, heights and distances.',
  'Histogram, frequency polygon, bar diagram, pie chart.',
];
const ENGLISH_LINES = [
  'Spot the error, fill in the blanks, synonyms, antonyms, homonyms, spelling, idioms and phrases, one-word substitution.',
  'Improvement of sentences, active and passive voice, direct and indirect speech.',
  'Shuffled sentence parts and sentences, cloze passage, comprehension passage.',
];
const GA_LINES = [
  'India and its neighbours: history, culture, geography, economic scene, general policy, scientific research.',
  'Current events, and everyday science.',
];
const COMPUTER_LINES = [
  'Basics: CPU, input and output devices, memory, back-up devices, ports, Windows Explorer, keyboard shortcuts.',
  'Windows, Word, Excel, PowerPoint.',
  'Internet and e-mail: browsing, downloading, managing an account, e-banking.',
  'Networking devices and protocols, hacking, virus, worm, trojan, and how to prevent them.',
];

export const SSC: Exam[] = [
  {
    id: 'ssc-cgl',
    family: 'ssc',
    name: 'SSC CGL',
    full: 'Combined Graduate Level Examination',
    about: 'The main graduate exam for ministries: Assistant, Inspector, Auditor, Tax Assistant.',
    headline: 'Tier I only shortlists. The rank comes from Tier II, so maths and English speed decide it.',
    posts: ['Assistant Section Officer', 'Inspector: Income Tax, GST, Customs, Examiner', 'Assistant Audit / Accounts Officer', 'Sub-Inspector (CBI, NIA)', 'Auditor, Accountant, Tax Assistant', 'Junior Statistical Officer'],
    pay: 'Pay Level 4 (₹25,500) to Level 8 (₹47,600)',
    eligibility: {
      education: 'Any degree. JSO needs 60% in class 12 maths or statistics in the degree.',
      age: '18–27, 20–30, 18–30 or 18–32 by post, on 1 August of the exam year. OBC +3, SC/ST +5, PwBD +10.',
    },
    stages: [
      {
        id: 't1', name: 'Tier I', format: '100 questions · 200 marks · 60 minutes · 0.50 cut for a wrong answer',
        role: 'Only shortlists for Tier II.', papers: ['cgl-t1'],
        points: ['Every section has its own 15-minute clock. You cannot carry time over.', 'The order is reasoning, general awareness, maths, English.'],
        sections: [
          { name: 'General Intelligence & Reasoning', questions: 25, marks: 50, minutes: 15, topics: REASONING_SSC, lines: REASONING_LINES },
          { name: 'General Awareness', questions: 25, marks: 50, minutes: 15, topics: GS_ALL, lines: GA_LINES },
          { name: 'Quantitative Aptitude', questions: 25, marks: 50, minutes: 15, topics: MATHS_SSC1, lines: MATHS_LINES },
          { name: 'English Comprehension', questions: 25, marks: 50, minutes: 15, topics: ENGLISH_SSC, lines: ENGLISH_LINES },
        ],
      },
      {
        id: 't2', name: 'Tier II', format: 'Paper I for every post · 390 marks count · 1 cut for a wrong answer',
        role: 'The final merit list is made from this paper.', papers: ['cgl-t2'],
        points: ['Computer and typing are pass or fail, but failing them ends the race.'],
        sections: [
          { name: 'Section I: Mathematical Abilities', questions: 30, marks: 90, minutes: 30, topics: [...MATHS_SSC2, 'x-maths'], lines: [...MATHS_LINES.slice(0, 6), 'Statistics and probability: charts, mean, median, mode, standard deviation, simple probability.'] },
          { name: 'Section I: Reasoning', questions: 30, marks: 90, minutes: 30, topics: REASONING_SSC, lines: REASONING_LINES },
          { name: 'Section II: English', questions: 45, marks: 135, minutes: 40, topics: [...ENGLISH_SSC, 'x-english'], lines: [...ENGLISH_LINES, 'Two or more comprehension passages: one simple, one from an editorial or a report.'] },
          { name: 'Section II: General Awareness', questions: 25, marks: 75, minutes: 20, topics: GS_ALL, lines: GA_LINES },
          { name: 'Section III: Computer Knowledge', questions: 20, marks: 60, minutes: 15, qualifying: true, topics: COMPUTER, lines: COMPUTER_LINES },
          { name: 'Section III: Data entry test', minutes: 15, qualifying: true, topics: ['x-typing'], lines: ['About 2,000 key depressions in 15 minutes.'] },
        ],
      },
      {
        id: 'posts', name: 'Papers II & III', optional: true, format: '100 questions · 200 marks · 2 hours each · 0.50 cut for a wrong answer',
        role: 'Paper II is only for Junior Statistical Officer and Statistical Investigator. Paper III is only for Assistant Audit and Accounts Officer. Skip them for every other post.',
        sections: [
          {
            name: 'Paper II: Statistics', questions: 100, marks: 200, minutes: 120, topics: ['x-statistics'],
            lines: ['Collecting, classifying and presenting data. Mean, median, mode, quartiles, deciles, percentiles.', 'Range, quartile, mean and standard deviation. Moments, skewness and kurtosis.', 'Correlation and regression, rank correlation, multiple and partial correlation.', 'Probability, Bayes’ theorem, random variables, binomial, Poisson, normal and exponential distributions.', 'Sampling, estimation, hypothesis tests (Z, t, chi-square, F), analysis of variance.', 'Time series and index numbers.'],
          },
          {
            name: 'Paper III: Finance & Economics', questions: 100, marks: 200, minutes: 120, topics: ['x-finance'],
            lines: ['Finance and accounts, 80 marks: accounting principles, journal, ledger, trial balance, final accounts, balance sheet, depreciation, inventories, bills of exchange.', 'Economics and governance, 120 marks: CAG and Finance Commission, demand and supply, production and cost, market forms, Indian economy, reforms since 1991, money and banking, FRBM Act, information technology in governance.'],
          },
        ],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Maths every day. It is the section most people run out of time in.', 'Ten new words a day, all year.', 'General awareness: finish science, polity and modern history first.'], gate: '25 maths questions in 25 minutes with 20 right.' },
      { id: 't1', title: 'Tier I mocks', track: { kind: 'papers', papers: [{ id: 'cgl-t1', full: 14 }] }, points: ['Practise the 15-minute section clock from the first mock.', 'Order inside a section: sure questions first, long ones in the second round.', 'Add real previous-year papers on the test days.'], gate: '150 or more out of 200 in five mocks in a row.' },
      { id: 't2', title: 'Tier II depth', track: { kind: 'topics', ids: ['x-maths', 'x-english', 'x-typing'] }, points: ['Start this the day after Tier I. Do not wait for the result.', 'Typing 15 minutes every day.', 'Computer is already in the common syllabus. Read it once more.'], gate: 'Typing 27 words a minute, computer section above 60%.' },
      { id: 't2m', title: 'Tier II mocks', track: { kind: 'papers', papers: [{ id: 'cgl-t2', full: 10 }] }, points: ['A wrong answer costs one full mark here. Skip more than you did in Tier I.', 'Maths and reasoning back to back, one hour, no break.'], gate: '300 or more out of 390 in three mocks in a row.' },
      { id: 'docs', title: 'Post preference and documents', track: { kind: 'manual' }, length: 'after Tier II', points: ['List posts in the order you truly want. It cannot be changed later.', 'Keep the degree, class 10 and category certificates ready with the right dates.'], gate: 'Preference list filled and checked twice.' },
    ],
    books: [
      { subject: 'Maths', pick: 'NCERT 6–10 for basics, one concept book, then SSC previous-year chapter-wise sets' },
      { subject: 'English', pick: 'Plinth to Paramount or S.P. Bakshi, and SSC previous-year vocabulary' },
      { subject: 'Reasoning', pick: 'Previous-year papers. No separate book is needed.' },
      { subject: 'General awareness', pick: 'Lucent’s General Knowledge and a monthly current-affairs magazine' },
      { subject: 'Computer', pick: 'Lucent’s Computer or the topic notes here' },
    ],
    cutoffs: [
      { label: 'CGL 2025, Tier I (out of 200, normalised)', rows: [['Unreserved', '136.83'], ['OBC', '130.37'], ['EWS', '127.42'], ['SC', '114.97'], ['ST', '106.37'], ['Unreserved, JSO post', '153.46']], note: 'Official result sheet. These are the marks for all posts other than JSO and Statistical Investigator.' },
      { label: 'CGL 2025, Tier II (out of 390)', rows: [['Unreserved, most posts', '316 to 362']], note: 'Lowest and highest closing marks among the posts read from the official final result.' },
    ],
    dates: [
      { label: 'CGL 2026, Tier I', value: 'Held from 30 September to 30 October 2026', official: true },
      { label: 'CGL 2026, Tier II', value: 'Planned for December 2026 in the notice', official: true },
      { label: 'CGL 2027', value: 'The 2027–28 calendar is not out yet', official: false },
    ],
    cycle: 'Notice between April and June, Tier I two to four months later, Tier II about three months after that.',
    links: LINKS('CGL 2026 notice', 'Notice_of_adv_cgl_2026.pdf'),
  },
  {
    id: 'ssc-chsl',
    family: 'ssc',
    name: 'SSC CHSL',
    full: 'Combined Higher Secondary (10+2) Level Examination',
    about: 'Clerk and data-entry posts in ministries, open after class 12.',
    headline: 'The same Tier I as CGL with slightly easier questions. Prepare for CGL and this is covered.',
    posts: ['Lower Division Clerk / Junior Secretariat Assistant', 'Data Entry Operator', 'Data Entry Operator, Grade A'],
    pay: 'Pay Level 2 (₹19,900) to Level 5 (₹29,200)',
    eligibility: { education: 'Class 12. Some DEO posts need science with maths.', age: '18–27 on 1 August of the exam year. OBC +3, SC/ST +5, PwBD +10.' },
    stages: [
      {
        id: 't1', name: 'Tier I', format: '100 questions · 200 marks · 60 minutes · 0.50 cut for a wrong answer',
        role: 'Only shortlists for Tier II.', papers: ['chsl-t1'], points: ['Fifteen minutes for each section, as in CGL.'],
        sections: [
          { name: 'English Language', questions: 25, marks: 50, minutes: 15, topics: ENGLISH_SSC, lines: ENGLISH_LINES },
          { name: 'General Intelligence', questions: 25, marks: 50, minutes: 15, topics: REASONING_SSC, lines: REASONING_LINES },
          { name: 'Quantitative Aptitude', questions: 25, marks: 50, minutes: 15, topics: MATHS_SSC1, lines: MATHS_LINES },
          { name: 'General Awareness', questions: 25, marks: 50, minutes: 15, topics: GS_ALL, lines: GA_LINES },
        ],
      },
      {
        id: 't2', name: 'Tier II', format: '360 marks count · 1 cut for a wrong answer',
        role: 'Decides the final merit.', papers: ['chsl-t2'], points: ['Computer and typing are pass or fail.'],
        sections: [
          { name: 'Section I: Mathematical Abilities', questions: 30, marks: 90, minutes: 30, topics: MATHS_SSC2, lines: [...MATHS_LINES.slice(0, 6), 'Statistics and probability: charts, mean, median, mode, standard deviation, simple probability.'] },
          { name: 'Section I: Reasoning', questions: 30, marks: 90, minutes: 30, topics: REASONING_SSC, lines: REASONING_LINES },
          { name: 'Section II: English', questions: 40, marks: 120, minutes: 40, topics: [...ENGLISH_SSC, 'x-english'], lines: ENGLISH_LINES },
          { name: 'Section II: General Awareness', questions: 20, marks: 60, minutes: 20, topics: GS_ALL, lines: GA_LINES },
          { name: 'Section III: Computer Knowledge', questions: 15, marks: 45, minutes: 15, qualifying: true, topics: COMPUTER, lines: COMPUTER_LINES },
          { name: 'Section III: Typing or skill test', minutes: 10, qualifying: true, topics: ['x-typing'], lines: ['Clerk: 35 words a minute in English or 30 in Hindi, 10 minutes. DEO: key-depression test, 15 minutes.'] },
        ],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Same list as CGL. Nothing extra to read for Tier I.', 'English is 120 of the 360 marks in Tier II. Give it time every day.'], gate: '20 or more right out of 25 in every section.' },
      { id: 't1', title: 'Tier I mocks', track: { kind: 'papers', papers: [{ id: 'chsl-t1', full: 12 }] }, points: ['The cut-off is higher than CGL because the paper is easier. Accuracy matters more than attempts.'], gate: '155 or more out of 200 in five mocks in a row.' },
      { id: 't2', title: 'Typing and Tier II English', track: { kind: 'topics', ids: ['x-english', 'x-typing'] }, points: ['Typing 15 minutes a day from the day Tier I ends.', 'Take the typing test in the language you are faster in.'], gate: '35 words a minute in English, or 30 in Hindi, for ten minutes without stopping.' },
      { id: 't2m', title: 'Tier II mocks', track: { kind: 'papers', papers: [{ id: 'chsl-t2', full: 8 }] }, points: ['A wrong answer costs one full mark. Leave what you are not sure of.'], gate: '280 or more out of 360 in three mocks in a row.' },
    ],
    books: [
      { subject: 'All sections', pick: 'The CGL books. Add CHSL previous-year papers.' },
      { subject: 'Typing', pick: 'Any free typing trainer, with SSC-style passages' },
    ],
    cutoffs: [
      { label: 'CHSL 2025, Tier I, clerk posts (out of 200, normalised)', rows: [['Unreserved', '144.26'], ['OBC', '143.83'], ['EWS', '141.42'], ['SC', '125.40'], ['ST', '115.25'], ['Unreserved, DEO posts', '165 to 170']], note: 'Official result sheet.' },
    ],
    dates: [
      { label: 'CHSL 2026, form', value: 'Closed on 7 October 2026', official: true },
      { label: 'CHSL 2026, Tier I', value: 'To be told later, says the notice', official: true },
    ],
    cycle: 'Notice between May and September, Tier I two to four months later.',
    links: LINKS('CHSL 2026 notice', 'Notice_of_adv_chsle_2026.pdf'),
  },
  {
    id: 'ssc-cpo',
    family: 'ssc',
    name: 'SSC CPO',
    full: 'Sub-Inspector in Delhi Police and Central Armed Police Forces',
    about: 'Sub-Inspector in Delhi Police, CRPF, BSF, CISF, ITBP and SSB.',
    headline: 'The pattern changed in 2026: a shorter Paper I and a bigger Paper II. Running decides as much as the paper.',
    posts: ['Sub-Inspector (Executive), Delhi Police', 'Sub-Inspector (GD), CAPFs', 'Sub-Inspector (Fire), CISF'],
    pay: 'Pay Level 6, ₹35,400',
    eligibility: {
      education: 'Any degree. Men applying for Delhi Police need a valid driving licence for motorcycle and car.',
      age: '20–25 on 1 August of the exam year. OBC +3, SC/ST +5.',
      more: ['Height for general men 170 cm and women 157 cm, with chest and eyesight limits. See the notice.'],
    },
    stages: [
      {
        id: 'p1', name: 'Paper I', format: '100 questions · 100 marks · 60 minutes · 0.25 cut for a wrong answer',
        role: 'Shortlists for the physical test.', papers: ['cpo-1'], points: ['Fifteen minutes for each section.'],
        sections: [
          { name: 'General Intelligence', questions: 25, marks: 25, minutes: 15, topics: REASONING_SSC, lines: REASONING_LINES },
          { name: 'General Knowledge', questions: 25, marks: 25, minutes: 15, topics: GS_ALL, lines: GA_LINES },
          { name: 'Quantitative Aptitude', questions: 25, marks: 25, minutes: 15, topics: MATHS_SSC1, lines: MATHS_LINES },
          { name: 'English Comprehension', questions: 25, marks: 25, minutes: 15, topics: ENGLISH_BASIC, lines: ['Error recognition, fill in the blanks, vocabulary, spelling, sentence structure, synonyms, antonyms, idioms, comprehension.'] },
        ],
      },
      {
        id: 'pet', name: 'Physical test', format: 'Pass or fail', role: 'Must be cleared to sit Paper II.',
        sections: [{ name: 'Run, jumps, shot put', qualifying: true, topics: ['x-physical'], lines: ['Men: 100 m in 16 s, 1.6 km in 6½ minutes, long jump 3.65 m, high jump 1.2 m, shot put 4.5 m.', 'Women: 100 m in 18 s, 800 m in 4 minutes, long jump 2.7 m, high jump 0.9 m.'] }],
      },
      {
        id: 'p2', name: 'Paper II', format: '320 marks · 2 hours · 0.50 cut for a wrong answer', role: 'Harder than Paper I. English alone is 200 marks.', papers: ['cpo-2'],
        sections: [
          { name: 'General Intelligence', questions: 20, marks: 40, minutes: 20, topics: REASONING_SSC },
          { name: 'General Knowledge', questions: 20, marks: 40, minutes: 20, topics: GS_ALL },
          { name: 'Quantitative Aptitude', questions: 20, marks: 40, minutes: 20, topics: MATHS_SSC1 },
          { name: 'English Language & Comprehension', questions: 100, marks: 200, minutes: 60, topics: [...ENGLISH_SSC, 'x-english'], lines: ENGLISH_LINES },
        ],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['English carries 225 of 420 marks. Put it first.', 'Start running on day one, three days a week.'], gate: 'Topic quizzes above 75% in English.' },
      { id: 'run', title: 'Physical training and English depth', track: { kind: 'topics', ids: ['x-physical', 'x-english'] }, points: ['Build to 1.6 km in 6½ minutes over twelve weeks.', 'Practise the jumps with a coach once. Most people fail on technique.'], gate: 'All the events cleared on one morning.' },
      { id: 'p1', title: 'Paper I mocks', track: { kind: 'papers', papers: [{ id: 'cpo-1', full: 10 }] }, points: ['The old Paper I was out of 200. Halve old cut-offs to compare.'], gate: '70 or more out of 100 in five mocks in a row.' },
      { id: 'p2', title: 'Paper II mocks', track: { kind: 'papers', papers: [{ id: 'cpo-2', full: 8 }] }, points: ['One hundred English questions in one hour. Train for length.'], gate: '150 or more out of 200 in English.' },
    ],
    books: [
      { subject: 'All sections', pick: 'The CGL books, with extra time on English' },
      { subject: 'Practice', pick: 'CPO previous-year Paper II English sets' },
    ],
    cutoffs: [
      { label: 'CPO 2025, Paper I (out of 200, old pattern)', rows: [['Men, unreserved', '119.48'], ['Men, OBC', '115.03'], ['Men, SC', '88.95'], ['Women, unreserved', '128.02']], note: 'Official result sheet. Paper I is out of 100 from 2026.' },
    ],
    dates: [{ label: 'CPO 2026, form', value: 'Closed on 30 September 2026. Exam date to be told later.', official: true }],
    cycle: 'Notice between March and September, Paper I two to four months later.',
    links: LINKS('CPO 2026 notice', 'Notice_of_adv_capf_2026.pdf'),
  },
  {
    id: 'ssc-mts',
    family: 'ssc',
    name: 'SSC MTS',
    full: 'Multi-Tasking Staff and Havaldar (CBIC & CBN)',
    about: 'Office support posts and Havaldar in customs and narcotics, open after class 10.',
    headline: 'Session I only has to be passed. Rank comes from general awareness and English.',
    posts: ['Multi-Tasking Staff', 'Havaldar, CBIC and CBN'],
    pay: 'Pay Level 1, ₹18,000',
    eligibility: { education: 'Class 10.', age: '18–25 or 18–27 by post. OBC +3, SC/ST +5.' },
    stages: [
      {
        id: 'cbt', name: 'Computer test', format: 'Two sessions of 45 minutes on one day', role: 'Session I is pass or fail. Merit is on Session II.', papers: ['mts'],
        points: ['No mark is cut in Session I. In Session II a wrong answer costs 1.'],
        sections: [
          { name: 'Session I: Numerical & Mathematical Ability', questions: 20, marks: 60, qualifying: true, topics: MATHS_BASIC, lines: ['Whole numbers, LCM and HCF, decimals and fractions, BODMAS, percentage, ratio, work and time, direct and inverse proportion, averages, simple interest, profit and loss, discount.', 'Area and perimeter, distance and time, lines and angles, simple graphs and data, square roots.'] },
          { name: 'Session I: Reasoning & Problem Solving', questions: 20, marks: 60, qualifying: true, topics: REASONING_MTS, lines: ['Alphanumeric series, coding and decoding, analogy, following directions, similarities and differences, jumbling, problem solving, diagram reasoning, age calculations, calendar and clock.'] },
          { name: 'Session II: General Awareness', questions: 25, marks: 75, topics: GS_ALL, lines: ['History, geography, art and culture, civics, economics, general science and environment, up to class 10.'] },
          { name: 'Session II: English', questions: 25, marks: 75, topics: ENGLISH_BASIC, lines: ['Vocabulary, grammar, sentence structure, synonyms, antonyms, and a simple paragraph.'] },
        ],
      },
      {
        id: 'pet', name: 'Physical test (Havaldar only)', format: 'Pass or fail', role: 'Only for the Havaldar post.',
        sections: [{ name: 'Walk', qualifying: true, topics: ['x-physical'], lines: ['Men: 1,600 m in 15 minutes. Women: 1 km in 20 minutes.'] }],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Basic maths and reasoning are enough. Spend the time on GA and English.'], gate: '20 or more right out of 25 in GA and in English.' },
      { id: 'mocks', title: 'Mocks', track: { kind: 'papers', papers: [{ id: 'mts', full: 12 }] }, points: ['Both sessions in one sitting.'], gate: '130 or more out of 150 in Session II.' },
      { id: 'walk', title: 'Walk practice (Havaldar)', track: { kind: 'topics', ids: ['x-physical'] }, points: ['A month of brisk walking is enough.'], gate: '1,600 m in 14 minutes.' },
    ],
    books: [{ subject: 'All sections', pick: 'Lucent’s General Knowledge and MTS previous-year papers' }],
    cutoffs: [{ label: 'Latest Havaldar result, Session II (out of 150)', rows: [['Unreserved, by region', 'about 138 to 142']], note: 'Read from the first regions in the official result sheet. It differs by region.' }],
    dates: [{ label: 'Next notice', value: 'No confirmed date. Watch ssc.gov.in.', official: false }],
    cycle: 'Notice around June or July in most years.',
    links: LINKS('MTS 2025 notice', 'Notice_of_adv_mts_2025.pdf'),
  },
  {
    id: 'ssc-gd',
    family: 'ssc',
    name: 'SSC GD',
    full: 'Constable (GD) in CAPFs, SSF and Rifleman in Assam Rifles',
    about: 'Constable in BSF, CISF, CRPF, SSB, ITBP, Assam Rifles and SSF, open after class 10.',
    headline: 'An easy paper with a very high cut-off, then a 5 km run. Train for both together.',
    posts: ['Constable (GD): BSF, CISF, CRPF, SSB, ITBP, SSF', 'Rifleman (GD): Assam Rifles'],
    pay: 'Pay Level 3, ₹21,700',
    eligibility: { education: 'Class 10.', age: '18–23. OBC +3, SC/ST +5.', more: ['Height 170 cm for men and 157 cm for women, with relaxations by region and category.'] },
    stages: [
      {
        id: 'cbt', name: 'Computer test', format: '80 questions · 160 marks · 60 minutes · 0.25 cut for a wrong answer', role: 'Decides the merit, after the physical test is passed.', papers: ['gd'],
        sections: [
          { name: 'Reasoning', questions: 20, marks: 40, topics: REASONING_GD, lines: ['Mostly non-verbal: analogy, similarities and differences, space visualisation, visual memory, number and figure series, coding and decoding.'] },
          { name: 'General Knowledge', questions: 20, marks: 40, topics: GS_ALL, lines: ['Sports, history, culture, geography, economy, polity, Constitution, science, and India’s neighbours.'] },
          { name: 'Elementary Mathematics', questions: 20, marks: 40, topics: MATHS_GD, lines: ['Number system, decimals and fractions, percentage, ratio, averages, interest, profit and loss, discount, mensuration, time and distance, time and work.'] },
          { name: 'English or Hindi', questions: 20, marks: 40, topics: ENGLISH_BASIC, lines: ['Basic understanding of the language and comprehension. You choose the language.'] },
        ],
      },
      {
        id: 'pet', name: 'Physical test', format: 'Pass or fail', role: 'Called on the basis of the computer test.',
        sections: [{ name: 'Run', qualifying: true, topics: ['x-physical'], lines: ['Men: 5 km in 24 minutes. Women: 1.6 km in 8½ minutes.'] }],
      },
    ],
    roadmap: [
      { id: 'core', title: 'Common syllabus', track: { kind: 'core' }, points: ['Keep to basics. Speed and zero mistakes win this paper.', 'Run three days a week from the start.'], gate: '70 or more right out of 80.' },
      { id: 'run', title: 'Running', track: { kind: 'topics', ids: ['x-physical'] }, points: ['Reach 5 km slowly first, then work on time.'], gate: '5 km in 23 minutes, twice in a week.' },
      { id: 'mocks', title: 'Mocks', track: { kind: 'papers', papers: [{ id: 'gd', full: 12 }] }, points: ['Finish in 50 minutes and check for 10.'], gate: '140 or more out of 160 in five mocks in a row.' },
    ],
    books: [{ subject: 'All sections', pick: 'Lucent’s General Knowledge and GD previous-year papers' }],
    cutoffs: [],
    dates: [{ label: 'GD 2027', value: 'Notice not out. The old calendar said January to March 2027.', official: false }],
    cycle: 'Notice between September and December, exam in the first quarter of the next year.',
    links: LINKS('GD 2026 notice', 'Notice_of_CTGD_2026.pdf'),
  },
];
