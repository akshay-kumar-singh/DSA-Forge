// ======================================================
// GOVT PREP — the syllabus and the roadmap of each exam
//
// Five exams only: where posts of one exam differ, a note says so.
// `from` ties a paper or a step to the checklist: a subject id means
// every topic of that subject the exam asks, a topic id means that topic.
// Patterns were checked against the official notices on 29 December 2026.
// ======================================================

import { SUBJECTS, askedBy, type ExamId, type Topic } from './topics';

export interface Paper {
  name: string;
  /** "25 questions · 50 marks" */
  size?: string;
  from: string[];
  lines: string[];
}

export interface Stage {
  name: string;
  format: string;
  /** What the stage decides */
  role: string;
  papers: Paper[];
}

export interface Step {
  id: string;
  title: string;
  /** For steps tied to the exam date: "the last 6 weeks before Prelims" */
  when?: string;
  points: string[];
  /** The check that ends the step */
  gate: string;
  /** Topics that finish the step; a step without them is ticked by hand */
  from?: string[];
}

export interface Guide {
  /** The one thing to know before starting */
  headline: string;
  note?: string;
  site: { label: string; url: string };
  stages: Stage[];
  roadmap: Step[];
}

const REASONING = [
  'Analogy, classification and series, with words, numbers and figures.',
  'Coding and decoding, blood relations, directions, ranking, Venn diagrams, syllogism.',
  'Paper folding, embedded figures, completing a pattern.',
  'Critical thinking, problem solving, emotional and social intelligence.',
];
const FACTS = ['history', 'geography', 'polity', 'economy', 'science', 'environment', 'gk'];

export const GUIDES: Record<ExamId, Guide> = {
  upsc: {
    headline: 'Prelims is choosing answers, Mains is writing them. The optional, ethics and essay need their own months.',
    site: { label: 'upsc.gov.in', url: 'https://upsc.gov.in/' },
    stages: [
      {
        name: 'Prelims', format: 'Two papers on one day · 200 marks and 2 hours each · one third cut for a wrong answer',
        role: 'Only shortlists for Mains. The cut-off is on Paper I. Paper II needs 33% to pass.',
        papers: [
          { name: 'Paper I: History & culture', from: ['history'], lines: ['History of India and the Indian National Movement.'] },
          { name: 'Paper I: Geography', from: ['geography'], lines: ['Physical, social and economic geography of India and the world.'] },
          { name: 'Paper I: Polity & governance', from: ['polity'], lines: ['Constitution, political system, Panchayati Raj, public policy, rights issues.'] },
          { name: 'Paper I: Economy', from: ['economy'], lines: ['Sustainable development, poverty, inclusion, demographics, social sector initiatives.'] },
          { name: 'Paper I: Environment', from: ['environment'], lines: ['Environmental ecology, biodiversity and climate change.'] },
          { name: 'Paper I: Science & current events', from: ['science', 'gk'], lines: ['General science.', 'Current events of national and international importance.'] },
          { name: 'Paper II: CSAT', size: '80 questions · pass or fail', from: ['maths', 'reasoning', 'e-vocab', 'e-reading', 'u-csat'], lines: ['Comprehension and communication skills.', 'Logical reasoning, decision making and problem solving.', 'Basic numeracy and data interpretation, class 10 level.'] },
        ],
      },
      {
        name: 'Mains', format: 'Nine written papers · 3 hours each · 1,750 marks count',
        role: 'Decides the interview call and most of the final rank.',
        papers: [
          { name: 'Papers A & B: Languages', size: '300 marks each · 25% to pass', from: ['u-language', 'e-writing'], lines: ['One Indian language and English.', 'Comprehension, précis writing, usage and vocabulary, short essay.'] },
          { name: 'Paper I: Essay', size: '250 marks', from: ['u-essay'], lines: ['Two essays, one from each section, 1,000 to 1,200 words each.'] },
          {
            name: 'Paper II: GS I', size: '250 marks',
            from: ['h-architecture', 'h-culture', 'h-company', 'h-rule', 'h-1857', 'h-reform', 'h-congress', 'h-gandhi', 'h-after47', 'g-land', 'g-climate', 'g-ocean', 'g-minerals', 'u-world-history', 'u-society', 'u-geography'],
            lines: ['Art forms, literature and architecture from ancient to modern times.', 'Modern Indian history, the freedom struggle, and India after independence.', 'World history from the 18th century.', 'Indian society, role of women, population, urbanisation, globalisation, communalism, regionalism, secularism.', 'Physical geography of the world, natural resources, location of industries, earthquakes, cyclones and other events.'],
          },
          {
            name: 'Paper III: GS II', size: '250 marks', from: ['polity', 'u-governance', 'u-ir'],
            lines: ['Constitution: evolution, features, amendments, basic structure. Union and states, local bodies.', 'Parliament, state legislatures, executive, judiciary, constitutional and other bodies.', 'Government policies, NGOs and self-help groups, welfare schemes, health, education, poverty.', 'Transparency, accountability, e-governance, role of civil services.', 'India and its neighbours, groupings and agreements, international institutions.'],
          },
          {
            name: 'Paper IV: GS III', size: '250 marks', from: ['economy', 's-tech', 'g-farming', 'environment', 'u-economy', 'u-security', 'u-disaster'],
            lines: ['Planning, growth, employment, budgeting, infrastructure, investment models.', 'Crops, irrigation, storage and marketing, subsidies and MSP, PDS, food processing, land reforms.', 'Science and technology, IT, space, robotics, biotechnology, intellectual property.', 'Conservation, pollution, environmental impact assessment, disaster management.', 'Extremism, border areas, cyber security, money laundering, organised crime, security forces.'],
          },
          {
            name: 'Paper V: GS IV (ethics)', size: '250 marks', from: ['u-ethics', 'u-cases'],
            lines: ['Ethics and human interface, human values, attitude, aptitude, emotional intelligence.', 'Moral thinkers of India and the world.', 'Public service values and probity in governance.', 'Case studies on all of these.'],
          },
          { name: 'Papers VI & VII: Optional', size: '250 marks each', from: ['u-optional-1', 'u-optional-2'], lines: ['One subject from the official list, two papers.'] },
        ],
      },
      {
        name: 'Interview', format: 'Personality Test · 275 marks', role: 'Added to the Mains marks. The final list is made out of 2,025.',
        papers: [{ name: 'Personality Test', from: ['u-interview'], lines: ['Clear and logical thinking, balance of judgement, variety of interests, leadership, integrity.'] }],
      },
    ],
    roadmap: [
      { id: 'step-upsc-gs', title: 'General studies', from: FACTS, points: ['NCERT books first, class 6 to 12. Then one standard book for each subject.', 'One newspaper a day, 30 minutes.', 'Choose your optional subject before this step ends.'], gate: 'You get half of the past Prelims questions right in each subject on the first try.' },
      { id: 'step-upsc-csat', title: 'CSAT', from: ['maths', 'reasoning', 'e-vocab', 'e-reading', 'u-csat'], points: ['Twice a week, alongside general studies.', 'It only has to be passed, but nothing else counts if you fail it.'], gate: '80 or more out of 200 in three past papers in a row.' },
      { id: 'step-upsc-optional', title: 'Optional subject', from: ['u-optional-1', 'u-optional-2'], points: ['It carries 500 marks, as much as two GS papers.', 'Finish it before the Prelims phase. There is little time after.'], gate: 'You can answer the past questions of both papers.' },
      { id: 'step-upsc-mains', title: 'Mains topics and answer writing', from: ['u-world-history', 'u-society', 'u-geography', 'u-governance', 'u-ir', 'u-economy', 'u-security', 'u-disaster', 'u-ethics', 'u-cases', 'u-essay', 'u-language', 'e-writing'], points: ['Write one answer a day.', 'One essay every second week.'], gate: 'A 150-word answer in 7 minutes, with a fact or an example in it.' },
      { id: 'step-upsc-pre', title: 'Prelims mock tests', when: 'The last 10 to 12 weeks before Prelims', points: ['Stop Mains work. Give full papers at the real timing.', 'After every paper, read why each wrong option is wrong.', 'Read the current affairs of the last twelve months again.'], gate: 'Paper I above 100 and CSAT above 80 in five papers in a row.' },
      { id: 'step-upsc-tests', title: 'Mains mock tests', when: 'About 12 weeks after Prelims', points: ['Two full papers a week, three hours each, on paper.', 'Cover GS, essay and the optional.'], gate: 'All 20 questions attempted in 3 hours, every time.' },
      { id: 'step-upsc-interview', title: 'Interview', from: ['u-interview'], points: ['Know every word of your application form.', 'Five to eight mock interviews, then stop.'], gate: 'You can give both sides of any opinion question in a minute.' },
    ],
  },

  bpsc: {
    headline: 'One Prelims paper and no CSAT. Most of it is common general studies. The Bihar topics decide who crosses the line.',
    site: { label: 'bpsc.bihar.gov.in', url: 'https://bpsc.bihar.gov.in/' },
    stages: [
      {
        name: 'Prelims', format: 'One paper · 150 questions · 150 marks · 2 hours · one third cut for a wrong answer',
        role: 'Only shortlists for Mains. Every question has a fifth choice, E, for “Not attempted”. Mark it when you leave a question, or one third of a mark is cut.',
        papers: [
          { name: 'History', from: ['history', 'b-history', 'b-freedom'], lines: ['History of India, with the main features of the history of Bihar.', 'Indian National Movement and the role of Bihar in it.'] },
          { name: 'Geography', from: ['geography', 'b-geography'], lines: ['General geography, and the divisions and rivers of Bihar.'] },
          { name: 'Polity & economy', from: ['polity', 'economy', 'b-economy', 'b-government'], lines: ['Indian polity and economy.', 'Changes in the economy of Bihar after independence.'] },
          { name: 'General science', from: ['science', 'environment'], lines: ['General science and environment.'] },
          { name: 'Current events & facts', from: ['gk', 'b-culture'], lines: ['Current events of national and international importance.'] },
          { name: 'General mental ability', from: ['maths', 'reasoning'], lines: ['Simple maths and reasoning.'] },
        ],
      },
      {
        name: 'Mains', format: 'Written papers of 3 hours each · 900 marks count',
        role: 'Decides the interview call and most of the rank.',
        papers: [
          { name: 'General Hindi', size: '100 marks · 30 to pass', from: ['b-hindi'], lines: ['Essay, grammar, syntax and summary.'] },
          { name: 'General Studies I', size: '300 marks', from: ['h-company', 'h-rule', 'h-1857', 'h-reform', 'h-congress', 'h-gandhi', 'h-architecture', 'b-freedom', 'b-culture', 'b-gs1', 'b-stats'], lines: ['Modern history and culture of India, with Bihar.', 'Current events of national and international importance.', 'Statistical analysis, graphs and diagrams.'] },
          { name: 'General Studies II', size: '300 marks', from: ['polity', 'economy', 'g-physical', 'g-rivers', 'g-farming', 'g-minerals', 's-tech', 'b-geography', 'b-economy', 'b-government', 'b-gs2'], lines: ['Indian polity, with the political system of Bihar.', 'Economy and geography of India, with Bihar.', 'Role of science and technology in the development of India and Bihar.'] },
          { name: 'Essay', size: '300 marks', from: ['b-essay'], lines: ['Three sections, one essay from each, 100 marks each.'] },
          { name: 'Optional subject', size: '100 questions · 2 hours · pass or fail', from: ['b-optional'], lines: ['One subject from the official list.'] },
        ],
      },
      {
        name: 'Interview', format: '120 marks', role: 'Added to the Mains marks. The final list is made out of 1,020.',
        papers: [{ name: 'Interview', from: ['b-interview'], lines: ['Bihar current affairs, your district, your degree and your job.'] }],
      },
    ],
    roadmap: [
      { id: 'step-bpsc-gs', title: 'General studies', from: FACTS, points: ['History, science and polity give the most marks. Do them first.', 'Current affairs every week, with Bihar news.'], gate: 'Seven out of ten past questions right in history, polity and science.' },
      { id: 'step-bpsc-maths', title: 'Maths and reasoning', from: ['maths', 'reasoning'], points: ['A small part of the paper. Twenty minutes a day is enough.'], gate: 'You finish these questions of a past paper in 15 minutes.' },
      { id: 'step-bpsc-bihar', title: 'Bihar topics', from: ['b-history', 'b-freedom', 'b-geography', 'b-economy', 'b-culture', 'b-government'], points: ['Asked in Prelims and in every Mains GS paper.', 'Read the summary of the Bihar Economic Survey and the state budget.'], gate: 'You can write 200 words on any Bihar topic without looking.' },
      { id: 'step-bpsc-pre', title: 'Prelims mock tests', when: 'The last 5 to 6 weeks before Prelims', points: ['Practise with the fifth option, so that marking E becomes a habit.', 'Solve the last five years’ papers in 2 hours each.'], gate: '100 or more out of 150 in five papers in a row.' },
      { id: 'step-bpsc-mains', title: 'Mains papers', when: 'The 2 to 3 months after Prelims', from: ['b-hindi', 'b-stats', 'b-gs1', 'b-gs2', 'b-essay', 'b-optional'], points: ['One set of graphs and statistics a day. These are the surest marks.', 'One essay a week.', 'Choose an optional you studied at college. It only has to be passed.'], gate: 'Each written paper finished inside three hours.' },
      { id: 'step-bpsc-interview', title: 'Interview', from: ['b-interview'], points: ['Prepare your district, your degree, your job and the week’s Bihar news.'], gate: 'Three mock interviews done.' },
    ],
  },

  ssc: {
    headline: 'The first test only shortlists. The rank comes from the second, so speed in maths and English decides it.',
    note: 'The numbers are for the graduate and class 12 posts. Police, constable and class 10 posts ask the same subjects in papers of a different size.',
    site: { label: 'ssc.gov.in', url: 'https://ssc.gov.in/' },
    stages: [
      {
        name: 'Tier I', format: '100 questions · 200 marks · 60 minutes · 0.50 cut for a wrong answer',
        role: 'Only shortlists for Tier II. Every section has its own 15-minute clock.',
        papers: [
          { name: 'Reasoning', size: '25 questions · 50 marks', from: ['reasoning'], lines: REASONING },
          { name: 'General awareness', size: '25 questions · 50 marks', from: FACTS, lines: ['India and its neighbours: history, culture, geography, economy, policy, research.', 'Current events and everyday science.'] },
          { name: 'Maths', size: '25 questions · 50 marks', from: ['maths'], lines: ['Numbers, percentage, ratio, average, interest, profit and loss, mixture, work, time and distance.', 'Algebra, geometry, mensuration, trigonometry, heights and distances.', 'Bar diagram, pie chart, histogram.'] },
          { name: 'English', size: '25 questions · 50 marks', from: ['english'], lines: ['Errors, blanks, synonyms, antonyms, spelling, idioms, one-word substitution.', 'Improving sentences, voice, direct and indirect speech.', 'Sentence order, cloze test, comprehension.'] },
        ],
      },
      {
        name: 'Tier II', format: '3 marks a question · 1 cut for a wrong answer',
        role: 'The final merit list is made from this test. Computer and typing are pass or fail.',
        papers: [
          { name: 'Maths', size: '30 questions · 90 marks', from: ['maths'], lines: ['Tier I maths, plus mean, median, mode, standard deviation and simple probability.'] },
          { name: 'Reasoning', size: '30 questions · 90 marks', from: ['reasoning'], lines: ['Same as Tier I, at a harder level.'] },
          { name: 'English', size: '40 to 45 questions', from: ['english'], lines: ['Same as Tier I, with longer comprehension passages.'] },
          { name: 'General awareness', size: '20 to 25 questions', from: FACTS, lines: ['Same as Tier I.'] },
          { name: 'Computer', size: '15 to 20 questions · pass or fail', from: ['computer'], lines: ['Computer basics, Windows, Word, Excel, PowerPoint.', 'Internet, e-mail, networks and cyber security.'] },
          { name: 'Typing', size: '10 to 15 minutes · pass or fail', from: ['x-typing'], lines: ['Typing or data entry on a computer.'] },
        ],
      },
      {
        name: 'Extra tests for some posts', format: 'Check the notice of your post', role: 'Leave these out if your post does not ask them.',
        papers: [
          { name: 'Physical test', size: 'Pass or fail', from: ['x-physical'], lines: ['Running, and jumps and shot put for police posts.'] },
          { name: 'Statistics paper', size: '100 questions · 200 marks', from: ['x-statistics'], lines: ['Averages, dispersion, correlation, regression, probability, sampling, index numbers, time series.'] },
          { name: 'Finance & economics paper', size: '100 questions · 200 marks', from: ['x-finance'], lines: ['Accounting basics, economics and governance.'] },
        ],
      },
    ],
    roadmap: [
      { id: 'step-ssc-base', title: 'Maths, English and reasoning', from: ['maths', 'english', 'reasoning'], points: ['Maths every day. Most people run out of time in it.', 'Ten new English words a day.'], gate: '20 of 25 maths questions right in 25 minutes.' },
      { id: 'step-ssc-ga', title: 'General awareness', from: FACTS, points: ['Science, polity and modern history first.', 'Current affairs once a week.'], gate: '18 of 25 right in past papers.' },
      { id: 'step-ssc-t1', title: 'Tier I mock tests', when: 'The last 6 to 8 weeks before Tier I', points: ['Keep to 15 minutes a section from the first test.', 'Sure questions first, long ones in the second round.'], gate: '150 or more out of 200 in five tests in a row.' },
      { id: 'step-ssc-t2', title: 'Computer and typing', when: 'From the day after Tier I', from: ['computer', 'x-typing'], points: ['Do not wait for the result.', 'Typing for 15 minutes every day.'], gate: '35 words a minute in English, or 30 in Hindi.' },
      { id: 'step-ssc-t2m', title: 'Tier II mock tests', when: 'Up to Tier II', points: ['A wrong answer costs a full mark here. Leave more than you did in Tier I.'], gate: 'Three out of four marks in three tests in a row.' },
      { id: 'step-ssc-extra', title: 'Extra tests, if your post has them', from: ['x-physical', 'x-statistics', 'x-finance'], points: ['Start running three months before the physical test.', 'Leave this step out if your post does not ask these.'], gate: 'You clear the limits in the notice with a little to spare.' },
    ],
  },

  railway: {
    headline: 'No English paper. Science up to class 10 and general awareness bring the most marks.',
    note: 'The numbers are for the graduate and class 12 posts. Class 10 posts have one test with 25 questions on science, then a physical test. Technical posts have their own second test.',
    site: { label: 'rrb.indianrailways.gov.in', url: 'https://rrb.indianrailways.gov.in/' },
    stages: [
      {
        name: 'First computer test', format: '100 questions · 100 marks · 90 minutes · one third cut for a wrong answer',
        role: 'Only shortlists for the second test. One clock for the whole paper.',
        papers: [
          { name: 'General awareness', size: '40 questions', from: [...FACTS, 'computer', 'y-railway'], lines: ['Current events, sports, art and culture, monuments, famous people, government programmes.', 'General science up to class 10.', 'History and freedom struggle, geography, polity, economy, environment.', 'Space and nuclear programme, UN and world bodies, computer basics, transport.'] },
          { name: 'Maths', size: '30 questions', from: ['maths'], lines: ['Numbers, fractions, LCM and HCF, ratio, percentage, mensuration.', 'Time and work, time and distance, interest, profit and loss.', 'Elementary algebra, geometry, trigonometry and statistics.'] },
          { name: 'Reasoning', size: '30 questions', from: ['reasoning', 'm-di'], lines: ['Analogy, series, coding, relationships, syllogism, Venn diagrams, puzzles.', 'Data sufficiency, statement and conclusion, course of action, decision making, reading graphs and maps.'] },
        ],
      },
      {
        name: 'Second computer test', format: '120 questions · 120 marks · 90 minutes · one third cut for a wrong answer',
        role: 'Decides the final merit.',
        papers: [
          { name: 'General awareness', size: '50 questions', from: [...FACTS, 'computer', 'y-railway'], lines: ['Same as the first test.'] },
          { name: 'Maths', size: '35 questions', from: ['maths'], lines: ['Same as the first test.'] },
          { name: 'Reasoning', size: '35 questions', from: ['reasoning', 'm-di'], lines: ['Same as the first test.'] },
        ],
      },
      {
        name: 'Extra tests for some posts', format: 'Check the notice of your post', role: 'Leave these out if your post does not ask them.',
        papers: [
          { name: 'Physical test', size: 'Pass or fail · one chance', from: ['y-physical'], lines: ['Men: carry 35 kg for 100 m in 2 minutes, then run 1 km in 4 minutes 15 seconds.', 'Women: carry 20 kg for 100 m in 2 minutes, then run 1 km in 5 minutes 40 seconds.'] },
          { name: 'Aptitude test', from: ['y-aptitude'], lines: ['Memory, following directions, depth, concentration and quick seeing.'] },
          { name: 'Basic science & engineering', from: ['y-engineering'], lines: ['Engineering drawing, units, work and energy, heat, basic electricity, levers and simple machines.'] },
          { name: 'Trade paper', size: '35% to pass', from: ['y-trade'], lines: ['The syllabus of your own trade.'] },
        ],
      },
    ],
    roadmap: [
      { id: 'step-railway-base', title: 'Maths and reasoning', from: ['maths', 'reasoning'], points: ['A little of both every day.', 'The level is class 10. Speed matters more than hard questions.'], gate: '30 questions in 27 minutes with 24 right.' },
      { id: 'step-railway-science', title: 'Science', from: ['science'], points: ['Read NCERT class 9 and 10, with the questions at the end of each chapter.'], gate: '18 of 20 science questions right in past papers.' },
      { id: 'step-railway-ga', title: 'General awareness', from: ['history', 'geography', 'polity', 'economy', 'environment', 'gk', 'computer', 'y-railway'], points: ['The biggest section in both tests.', 'Past railway questions are the best guide to what comes.'], gate: '30 of 40 right in past papers.' },
      { id: 'step-railway-mocks', title: 'Mock tests', when: 'The last 6 to 8 weeks before the test', points: ['General awareness first, in 12 minutes. Then maths and reasoning.', 'For the second test, practise 120 questions in 90 minutes.'], gate: '80 or more out of 100 in five tests in a row.' },
      { id: 'step-railway-extra', title: 'Extra tests, if your post has them', from: ['y-physical', 'y-aptitude', 'y-engineering', 'y-trade'], points: ['Physical test: train for eight weeks.', 'Leave this step out if your post does not ask these.'], gate: 'You clear the limits in the notice with a little to spare.' },
      { id: 'step-railway-docs', title: 'Documents and medical', when: 'After the last test', points: ['Keep certificates ready, with your name spelled the same on all of them.', 'Get your eyes tested early. Many railway posts have strict limits.'], gate: 'Everything on the notice’s list is in one folder.' },
    ],
  },

  bank: {
    headline: 'Prelims is pure speed. Mains has harder data and puzzles, with banking news on top.',
    note: 'Officer posts have a written paper and an interview. Clerk posts have a local language test instead. Numbers differ a little from bank to bank.',
    site: { label: 'ibps.in', url: 'https://www.ibps.in/' },
    stages: [
      {
        name: 'Prelims', format: '100 questions · 100 marks · 60 minutes · a quarter cut for a wrong answer',
        role: 'Only shortlists for Mains. Each section has its own 20 minutes.',
        papers: [
          { name: 'English', size: '30 to 40 questions', from: ['e-agreement', 'e-tenses', 'e-nouns', 'e-modifiers', 'e-prepositions', 'e-structure', 'e-errors', 'e-blanks', 'e-vocab', 'e-idioms', 'e-spelling', 'e-cloze', 'e-order', 'e-reading'], lines: ['Comprehension, cloze test, error spotting, sentence improvement, blanks.', 'Para jumbles, word swap, vocabulary in context.'] },
          { name: 'Maths', size: '30 to 35 questions', from: ['maths'], lines: ['Simplification, number series, comparing quadratic equations.', 'One or two data interpretation sets.', 'Percentage, ratio, average, profit and loss, interest, work, speed, probability.'] },
          { name: 'Reasoning', size: '30 to 35 questions', from: ['reasoning'], lines: ['Seating and puzzles, about half of the section.', 'Syllogism, inequality, coding, blood relations, direction, ranking, series.'] },
        ],
      },
      {
        name: 'Mains', format: '160 to 200 questions · 200 marks · 2 to 3 hours · a quarter cut for a wrong answer',
        role: 'Most or all of the final merit.',
        papers: [
          { name: 'Reasoning & computer', size: '40 to 50 questions', from: ['reasoning', 'k-puzzles', 'k-machine', 'computer'], lines: ['Puzzles with three or four things to match, seating with conditions, input–output.', 'Statement and conclusion, course of action, data sufficiency.', 'Computer basics, internet, networks.'] },
          { name: 'Banking & general awareness', size: '40 to 60 questions', from: ['economy', 'gk', 'k-rbi', 'k-accounts', 'k-finance'], lines: ['Banking and economy news of the last six months.', 'RBI, monetary policy, banking terms, government schemes, budget.', 'Headquarters, awards, summits, sports.'] },
          { name: 'Data analysis', size: '30 to 50 questions', from: ['maths', 'k-di'], lines: ['Caselets, tables, bar, line, pie and mixed charts, missing data.', 'Data sufficiency, comparing quantities, harder series.'] },
          { name: 'English', size: '40 questions', from: ['english', 'k-english'], lines: ['Prelims English at a harder level, with economy passages.'] },
          { name: 'Written paper', size: '25 to 30 marks · officer posts only', from: ['e-writing'], lines: ['Essay, e-mail, report or précis, typed in 30 minutes.'] },
        ],
      },
      {
        name: 'Interview or language test', format: 'Interview for officer posts · language test for clerk posts', role: 'The interview adds to the merit. The language test is pass or fail.',
        papers: [
          { name: 'Interview', from: ['k-interview'], lines: ['Why banking, your degree and job, banking news. Some banks add a group exercise.'] },
          { name: 'Local language test', from: ['k-language'], lines: ['Reading, writing and speaking. Not needed if your class 10 or 12 mark sheet shows the language.'] },
        ],
      },
    ],
    roadmap: [
      { id: 'step-bank-base', title: 'Maths and reasoning', from: ['maths', 'reasoning'], points: ['Learn squares to 30, cubes to 15 and common fractions by heart.', 'Three puzzles a day.'], gate: '25 simplification questions right in 12 minutes.' },
      { id: 'step-bank-english', title: 'English', from: ['english'], points: ['One editorial from a business paper a day.'], gate: '22 of 30 right in 20 minutes.' },
      { id: 'step-bank-ga', title: 'Banking, economy and computer', from: ['economy', 'gk', 'computer', 'k-rbi', 'k-accounts', 'k-finance'], points: ['The quickest marks in Mains.', 'Keep the last six months of banking news fresh.'], gate: '30 of 40 right in past papers.' },
      { id: 'step-bank-pre', title: 'Prelims mock tests', when: 'The last 6 to 8 weeks before Prelims', points: ['Keep to 20 minutes a section.', 'Short reasoning questions first, then the puzzles.'], gate: '65 or more out of 100 in five tests in a row.' },
      { id: 'step-bank-hard', title: 'Mains-level data and puzzles', from: ['k-di', 'k-puzzles', 'k-machine', 'k-english'], points: ['Start before the Prelims result. Only a few weeks lie between the two.', 'Two puzzles and one data set a day, 8 minutes each.'], gate: 'Four puzzles out of five solved inside 8 minutes.' },
      { id: 'step-bank-main', title: 'Mains mock tests', when: 'Up to Mains', points: ['Full length, in one sitting.', 'Officer posts: add one typed essay or e-mail a week.'], gate: 'About half the marks for officer posts, 120 out of 200 for clerk posts, in three tests in a row.' },
      { id: 'step-bank-last', title: 'Interview or language test', from: ['k-interview', 'k-language'], points: ['Have a short, true answer to “Why banking?”', 'You need only the one your post asks.'], gate: 'Three mock interviews done, or you read and write the language with ease.' },
    ],
  },
};

/** For all five together: the shared part first, then the exam that comes next. The last two steps repeat for every exam, so they carry no tick. */
export const COMMON_ROADMAP: Step[] = [
  { id: 'all-base', title: 'Maths, reasoning and English', from: ['maths', 'reasoning', 'english'], points: ['A little of each every day. These need practice, not reading.', 'Railway and BPSC have no English paper. The other three do.'], gate: 'Past questions of any exam feel familiar.' },
  { id: 'all-gs', title: 'General studies', from: FACTS, points: ['Polity, history, geography and science first, one subject at a time.', 'Then economy, environment and GK. Current affairs all along.'], gate: 'Seven out of ten past questions right in each subject.' },
  { id: 'all-computer', title: 'Computer', from: ['computer'], points: ['A short subject for SSC, Railway and Banks.'], gate: 'You can answer a past computer section without a book.' },
  { id: 'all-own', title: 'Topics only your next exam asks', points: ['Choose the exam above and open its Roadmap.', 'Finish the topics marked “only” for that exam.'], gate: 'The exam above shows close to 100%.' },
  { id: 'all-mocks', title: 'Mock tests for that exam', points: ['Give them from any test series, at the real timing.', 'After the exam, move to the next one. The common part is already done.'], gate: 'You cross the target in that exam’s roadmap.' },
];

const TOPIC = new Map(SUBJECTS.flatMap(s => s.topics).map(t => [t.id, t]));

/** The topics behind a paper or a step. */
export const topicsIn = (from: string[], exam?: ExamId): Topic[] => from.flatMap(id => {
  const subject = SUBJECTS.find(s => s.id === id);
  if (subject) return askedBy(subject.topics, exam);
  const topic = TOPIC.get(id);
  return topic ? [topic] : [];
});

/** Roadmap steps that are ticked by hand. */
export const STEP_IDS: ReadonlySet<string> = new Set(Object.values(GUIDES).flatMap(g => g.roadmap).filter(s => !s.from).map(s => s.id));
