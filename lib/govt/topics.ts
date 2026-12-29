// ======================================================
// GOVT PREP — the master list of topics
//
// The common syllabus (maths … computer) is studied once and
// counts for every exam. The five extra groups hold only what a
// single exam family asks on top of it.
//
// A session is about 75 minutes: learn, then 20–30 questions.
// Ids are for ever — ticks, notes and question stats hang on them.
// ======================================================

import type { Subject, SubjectId, Topic } from './types';

export const SUBJECTS: Subject[] = [
  { id: 'maths', title: 'Maths', about: 'Asked in every exam. The biggest scorer in SSC and Banks.' },
  { id: 'reasoning', title: 'Reasoning', about: 'Asked in every exam. Puzzles decide Bank papers.' },
  { id: 'english', title: 'English', about: 'SSC, Banks and the UPSC language paper. Railway does not ask it.' },
  { id: 'history', title: 'History & culture', about: 'UPSC, BPSC, SSC and Railway. The freedom struggle comes most.' },
  { id: 'geography', title: 'Geography', about: 'UPSC, BPSC, SSC and Railway. Physical first, then India.' },
  { id: 'polity', title: 'Polity', about: 'UPSC, BPSC, SSC and Railway. Small syllabus, sure marks.' },
  { id: 'economy', title: 'Economy', about: 'All five. Banks go deepest into money and RBI.' },
  { id: 'science', title: 'Science', about: 'Railway asks the most, up to class 10 level. SSC and BPSC next.' },
  { id: 'environment', title: 'Environment', about: 'A big block in UPSC Prelims, a few questions elsewhere.' },
  { id: 'gk', title: 'Static GK', about: 'One-line facts for SSC, Railway, Banks and BPSC.' },
  { id: 'computer', title: 'Computer', about: 'SSC Tier II, Bank Mains and a few Railway questions.' },
  { id: 'upsc', title: 'UPSC only', about: 'CSAT depth, the Mains papers, the optional and the interview.', extra: true },
  { id: 'bpsc', title: 'BPSC only', about: 'Bihar special, Hindi, and the BPSC Mains papers.', extra: true },
  { id: 'ssc', title: 'SSC only', about: 'Tier II depth, typing, and the running tests.', extra: true },
  { id: 'railway', title: 'Railway only', about: 'Science drill, railway GK, and the ALP and Group D extras.', extra: true },
  { id: 'bank', title: 'Banks only', about: 'Mains-level data and puzzles, banking awareness, the descriptive paper.', extra: true },
];

const T = (subject: SubjectId, id: string, title: string, sessions: number, covers: string[]): Topic => ({ id, subject, title, sessions, covers });

export const TOPICS: Topic[] = [
  // ── Maths ──
  T('maths', 'm-numbers', 'Number system', 2, ['Kinds of numbers', 'Divisibility rules', 'Fractions and decimals', 'Sum of the first n numbers, squares, cubes']),
  T('maths', 'm-remainders', 'Unit digit, remainders & factors', 1, ['Unit digit of powers', 'Remainder theorem', 'Number of factors', 'Zeros at the end of a factorial']),
  T('maths', 'm-hcf-lcm', 'HCF & LCM', 1, ['HCF and LCM of numbers and fractions', 'Bells and tiles questions', 'Least number that leaves a remainder']),
  T('maths', 'm-simplify', 'Simplification & approximation', 2, ['BODMAS', 'Squares, cubes and their roots', 'Fractions to percentages', 'Approximate values']),
  T('maths', 'm-surds', 'Surds & indices', 1, ['Laws of indices', 'Rationalising', 'Comparing surds', 'Nested roots']),
  T('maths', 'm-percent', 'Percentage', 2, ['Increase and decrease', 'Successive change', 'Elections, marks and population', 'Income and expenditure']),
  T('maths', 'm-ratio', 'Ratio & proportion', 2, ['Combining ratios', 'Mean, third and fourth proportional', 'Dividing an amount', 'Coins and incomes']),
  T('maths', 'm-ages', 'Partnership & ages', 1, ['Capital × time', 'Working and sleeping partners', 'Ages now, before and after']),
  T('maths', 'm-average', 'Average', 1, ['A member joins or leaves', 'Wrong entry corrected', 'Consecutive numbers', 'Runs and marks']),
  T('maths', 'm-profit', 'Profit, loss & discount', 2, ['Cost, selling and marked price', 'Successive discounts', 'Dishonest dealer', 'Buy x get y free']),
  T('maths', 'm-si', 'Simple interest', 1, ['SI formula', 'Money doubling', 'Different rates', 'Equal instalments']),
  T('maths', 'm-ci', 'Compound interest', 2, ['Yearly and half-yearly', 'CI − SI for 2 and 3 years', 'Growth and depreciation', 'Instalments']),
  T('maths', 'm-mixture', 'Mixture & alligation', 1, ['Rule of alligation', 'Milk and water', 'Replacing part of a mixture']),
  T('maths', 'm-work', 'Time & work', 2, ['LCM method', 'Efficiency', 'Men, women and days', 'Leaving and joining', 'Wages']),
  T('maths', 'm-pipes', 'Pipes & cisterns', 1, ['Filling and emptying together', 'Leak in the tank', 'Closing a pipe early']),
  T('maths', 'm-speed', 'Time, speed & distance', 2, ['Average speed', 'Early and late', 'Relative speed', 'Meeting points']),
  T('maths', 'm-trains', 'Trains, boats & races', 2, ['Crossing a pole, platform or train', 'Upstream and downstream', 'Races and circular tracks']),
  T('maths', 'm-algebra', 'Algebraic identities', 2, ['x + 1/x', 'a² + b², a³ + b³, a³ + b³ + c³ − 3abc', 'Maximum and minimum', 'Value putting']),
  T('maths', 'm-equations', 'Linear & quadratic equations', 2, ['Two equations, two unknowns', 'Roots of a quadratic', 'Comparing x and y (Bank style)', 'Word problems']),
  T('maths', 'm-triangles', 'Lines, angles & triangles', 2, ['Parallel lines', 'Angle sum and exterior angle', 'Pythagoras and triplets', 'Triangle inequality']),
  T('maths', 'm-centres', 'Similarity & triangle centres', 2, ['Congruence and similarity', 'Ratio of areas', 'Centroid, incentre, circumcentre, orthocentre', 'Angle bisector and Apollonius']),
  T('maths', 'm-circles', 'Circles, chords & tangents', 2, ['Angle at the centre', 'Cyclic quadrilateral', 'Tangent–secant rule', 'Common tangents of two circles']),
  T('maths', 'm-polygons', 'Quadrilaterals & polygons', 1, ['Parallelogram, rhombus, trapezium', 'Interior and exterior angles', 'Number of diagonals']),
  T('maths', 'm-coordinate', 'Coordinate geometry & graphs', 1, ['Distance and section formula', 'Slope of a line', 'Graphs of linear equations', 'Area of a triangle from its points']),
  T('maths', 'm-area', 'Mensuration: flat shapes', 2, ['Triangles and quadrilaterals', 'Circle, sector and ring', 'Paths and carpets', 'Percentage change in area']),
  T('maths', 'm-volume', 'Mensuration: solids', 2, ['Cube and cuboid', 'Cylinder, cone and frustum', 'Sphere and hemisphere', 'Prism and pyramid', 'Melting and recasting']),
  T('maths', 'm-trig', 'Trigonometry', 3, ['Ratios and standard angles', 'Identities', 'Complementary angles', 'Maximum and minimum', 'Degree and radian']),
  T('maths', 'm-heights', 'Heights & distances', 1, ['One angle', 'Two angles of elevation', 'Shadows', 'Angles that add to 90°']),
  T('maths', 'm-statistics', 'Mean, median, mode & SD', 1, ['Mean and weighted mean', 'Median and mode', 'Mode = 3 median − 2 mean', 'Variance and standard deviation']),
  T('maths', 'm-di', 'Data interpretation', 2, ['Tables', 'Bar and line charts', 'Pie charts in degrees and per cent', 'Histogram and frequency polygon']),
  T('maths', 'm-series', 'Number series', 1, ['Missing term', 'Wrong term', 'Differences, products, squares and cubes']),
  T('maths', 'm-sufficiency', 'Data sufficiency & comparison', 1, ['Is statement I enough?', 'Quantity I against quantity II']),
  T('maths', 'm-counting', 'Permutation & combination', 1, ['Arranging letters', 'Choosing a team', 'Together or never together', 'Round a table']),
  T('maths', 'm-probability', 'Probability', 1, ['Coins, dice and cards', 'Balls from a bag', 'At least one']),
  T('maths', 'm-progressions', 'AP & GP', 1, ['nth term', 'Sum of n terms', 'Infinite GP']),

  // ── Reasoning ──
  T('reasoning', 'r-analogy', 'Analogy & odd one out', 1, ['Word pairs', 'Number pairs and sets', 'Letter groups', 'Classification']),
  T('reasoning', 'r-series', 'Number & letter series', 2, ['Number series', 'Letter and mixed series', 'Repeating letter blanks']),
  T('reasoning', 'r-coding', 'Coding–decoding', 2, ['Letter shift', 'Number codes', 'Coded sentences', 'Substitution']),
  T('reasoning', 'r-blood', 'Blood relations', 1, ['Family statements', 'Pointing to a photo', 'Coded relations']),
  T('reasoning', 'r-direction', 'Direction & distance', 1, ['Turns', 'Shortest distance', 'Shadow and sun']),
  T('reasoning', 'r-ranking', 'Order & ranking', 1, ['Position in a row', 'People between two', 'Comparison of heights and marks']),
  T('reasoning', 'r-words', 'Alphabet & word problems', 1, ['Dictionary order', 'Letter positions', 'Words made from a word', 'Letter pairs']),
  T('reasoning', 'r-operations', 'Mathematical operations & missing number', 1, ['Signs swapped', 'Balancing an equation', 'Number in the grid']),
  T('reasoning', 'r-venn', 'Venn diagrams', 1, ['Which diagram fits', 'Counting with two and three sets']),
  T('reasoning', 'r-syllogism', 'Syllogism', 2, ['All, some, no', 'Two and three statements', 'Either–or', 'Possibility']),
  T('reasoning', 'r-inequality', 'Inequalities', 1, ['Direct', 'Coded signs', 'Either–or']),
  T('reasoning', 'r-linear', 'Seating in rows', 2, ['One row', 'Two rows facing each other', 'Facing north and south']),
  T('reasoning', 'r-circular', 'Seating around a table', 2, ['Facing the centre', 'Facing in and out', 'Square and rectangular tables']),
  T('reasoning', 'r-puzzles', 'Puzzles: floors, days, boxes', 3, ['Floors', 'Days and months', 'Boxes in a stack', 'Two or three things matched']),
  T('reasoning', 'r-calendar', 'Calendar & clock', 1, ['Odd days', 'Day of a date', 'Angle between hands', 'Fast and slow clocks']),
  T('reasoning', 'r-dice', 'Cubes & dice', 1, ['Opposite faces', 'Open dice', 'Painted cube cut into small cubes']),
  T('reasoning', 'r-figures', 'Figures: mirror, folding, hidden', 2, ['Mirror and water image', 'Paper folding and punched holes', 'Embedded figure', 'Completing a pattern']),
  T('reasoning', 'r-statements', 'Statement & conclusion', 2, ['Conclusion', 'Assumption', 'Argument', 'Course of action', 'Cause and effect']),
  T('reasoning', 'r-sufficiency', 'Data sufficiency', 1, ['Which statements are enough', 'With ranking, blood relation and direction']),
  T('reasoning', 'r-critical', 'Critical thinking & social intelligence', 1, ['Strengthen and weaken', 'Emotional intelligence', 'Address and date matching', 'Decision making']),

  // ── English ──
  T('english', 'e-agreement', 'Subject–verb agreement', 1, ['Singular and plural subjects', 'Either–or, neither–nor', 'One of, each, every', 'Collective nouns']),
  T('english', 'e-tenses', 'Tenses & conditionals', 2, ['Twelve tenses', 'Since and for', 'If-sentences', 'Sequence of tenses']),
  T('english', 'e-nouns', 'Nouns, pronouns & articles', 2, ['Uncountable nouns', 'Who, whom, whose', 'Reflexive pronouns', 'A, an, the and no article', 'Few, a few, little']),
  T('english', 'e-modifiers', 'Adjectives, adverbs & comparison', 1, ['Degrees of comparison', 'Position of adverbs', 'Hard and hardly, late and lately']),
  T('english', 'e-prepositions', 'Prepositions & phrasal verbs', 2, ['Fixed prepositions', 'Time and place', 'Common phrasal verbs']),
  T('english', 'e-structure', 'Conjunctions, participles & parallel form', 1, ['Paired conjunctions', 'Gerund or infinitive', 'Dangling participle', 'Parallel structure', 'Question tags']),
  T('english', 'e-voice', 'Active & passive voice', 1, ['All tenses', 'Imperatives', 'Questions', 'Two objects']),
  T('english', 'e-narration', 'Direct & indirect speech', 1, ['Statements', 'Questions', 'Commands', 'Exclamations']),
  T('english', 'e-errors', 'Spotting errors & improving sentences', 2, ['Finding the wrong part', 'Replacing the phrase', 'The twenty rules asked most']),
  T('english', 'e-blanks', 'Fill in the blanks', 1, ['Single blank', 'Double blank', 'Same word for two sentences']),
  T('english', 'e-vocab', 'Synonyms & antonyms', 3, ['High-frequency words', 'Word roots', 'Words in context']),
  T('english', 'e-ows', 'One-word substitution', 2, ['People', 'Places', 'Fears and manias', 'Government', 'Killing words (-cide)']),
  T('english', 'e-idioms', 'Idioms & phrases', 2, ['Body idioms', 'Animal idioms', 'Colour idioms', 'Everyday phrases']),
  T('english', 'e-spelling', 'Spelling & confusing words', 1, ['Double letters', 'ie and ei', 'Homonyms', 'Words that sound alike']),
  T('english', 'e-cloze', 'Cloze test', 1, ['Reading for the sense', 'Grammar clues', 'Collocations']),
  T('english', 'e-order', 'Para jumbles & sentence order', 1, ['Opening sentence', 'Linking words', 'Odd sentence out', 'Parts of a sentence']),
  T('english', 'e-reading', 'Reading comprehension', 2, ['Fact questions', 'Inference', 'Tone and title', 'Word meaning in context']),
  T('english', 'e-writing', 'Letter, essay & précis', 2, ['Formal letter and e-mail', '250-word essay', 'Précis to one third', 'Report']),

  // ── History & culture ──
  T('history', 'h-indus', 'Stone Age & Indus Valley', 1, ['Palaeolithic to Neolithic', 'Harappan sites and finds', 'Town planning', 'Decline']),
  T('history', 'h-vedic', 'Vedic age & Mahajanapadas', 1, ['Four Vedas', 'Rig Vedic and Later Vedic society', 'Sixteen Mahajanapadas', 'Rise of Magadha']),
  T('history', 'h-buddha', 'Buddhism & Jainism', 1, ['Life of the Buddha', 'Councils and sects', 'Tirthankaras', 'Texts and terms']),
  T('history', 'h-maurya', 'Mauryas & after', 1, ['Chandragupta, Ashoka and dhamma', 'Edicts', 'Sungas, Satavahanas, Kushanas', 'Sangam age']),
  T('history', 'h-gupta', 'Guptas & Harsha', 1, ['Rulers', 'Administration and land grants', 'Science, art and literature', 'Harsha and Hiuen Tsang']),
  T('history', 'h-south', 'South India & early medieval', 1, ['Pallavas, Chalukyas, Rashtrakutas', 'Cholas and village self-rule', 'Palas and Pratiharas', 'Rajputs']),
  T('history', 'h-sultanate', 'Delhi Sultanate', 1, ['Five dynasties', 'Alauddin’s market reforms', 'Muhammad bin Tughlaq', 'Iqta and architecture']),
  T('history', 'h-mughal', 'Mughals', 2, ['Babur to Aurangzeb', 'Sher Shah', 'Mansabdari and revenue', 'Art, architecture and books', 'Decline']),
  T('history', 'h-regional', 'Vijayanagara, Marathas & Sikhs', 1, ['Krishnadevaraya', 'Bahmani and Deccan states', 'Shivaji’s administration', 'Sikh Gurus and Ranjit Singh']),
  T('history', 'h-bhakti', 'Bhakti & Sufi', 1, ['Alvars and Nayanars', 'Kabir, Nanak, Mirabai, Tulsidas', 'Chishti and Suhrawardi orders', 'Main ideas']),
  T('history', 'h-company', 'Europeans & British conquest', 1, ['Portuguese, Dutch, French, English', 'Plassey and Buxar', 'Mysore, Maratha and Sikh wars', 'Subsidiary Alliance and Doctrine of Lapse']),
  T('history', 'h-rule', 'British rule: Acts, land & Governors-General', 2, ['Acts from 1773 to 1935', 'Permanent, Ryotwari and Mahalwari', 'Education and press', 'Governors-General and Viceroys', 'Drain of wealth']),
  T('history', 'h-1857', '1857 & peasant–tribal revolts', 1, ['Causes, leaders and centres', 'Santhal, Munda and Kol revolts', 'Indigo and Deccan riots', 'Moplah and Tebhaga']),
  T('history', 'h-reform', 'Social & religious reform', 1, ['Brahmo, Arya, Prarthana Samaj', 'Ramakrishna Mission', 'Aligarh movement', 'Phule, Periyar, Narayana Guru']),
  T('history', 'h-congress', 'National movement 1885–1918', 1, ['Founding of the Congress', 'Moderates and Extremists', 'Partition of Bengal and Swadeshi', 'Home Rule, Lucknow Pact', 'Revolutionaries']),
  T('history', 'h-gandhi', 'Gandhian era 1917–1947', 2, ['Champaran to Rowlatt', 'Non-Cooperation, Civil Disobedience, Quit India', 'Round Table Conferences', 'INA', 'Cripps, Cabinet Mission, Mountbatten']),
  T('history', 'h-after47', 'Partition & India after 1947', 1, ['Integration of the states', 'Linguistic states', 'Wars', 'Land reforms, Emergency']),
  T('history', 'h-architecture', 'Architecture, sculpture & painting', 1, ['Stupas, caves and temples', 'Nagara, Dravida, Vesara', 'Indo-Islamic', 'Mughal and folk painting', 'UNESCO sites']),
  T('history', 'h-culture', 'Dance, music, literature & festivals', 1, ['Eight classical dances', 'Folk dances by state', 'Hindustani and Carnatic', 'Classical languages', 'Festivals']),

  // ── Geography ──
  T('geography', 'g-earth', 'The Earth, latitudes & time', 1, ['Solar system', 'Rotation and revolution', 'Latitude and longitude', 'Time zones', 'Eclipses']),
  T('geography', 'g-land', 'Interior, rocks & landforms', 2, ['Crust, mantle, core', 'Plate tectonics', 'Earthquakes and volcanoes', 'Rocks', 'River, wind, glacier and karst landforms']),
  T('geography', 'g-climate', 'Atmosphere & climate', 2, ['Layers of the atmosphere', 'Pressure belts and winds', 'Rainfall and clouds', 'Cyclones', 'Climate regions']),
  T('geography', 'g-ocean', 'Oceans', 1, ['Relief of the ocean floor', 'Currents', 'Tides', 'Salinity', 'Corals']),
  T('geography', 'g-physical', 'Physical India', 1, ['Himalayas and passes', 'Northern plains', 'Peninsular plateau and ghats', 'Coasts and islands', 'Boundaries']),
  T('geography', 'g-rivers', 'Rivers, lakes & dams', 1, ['Indus, Ganga, Brahmaputra', 'Peninsular rivers', 'Tributaries', 'Dams and projects', 'Lakes']),
  T('geography', 'g-monsoon', 'Monsoon, soils & forests', 1, ['South-west and retreating monsoon', 'El Niño', 'Soil types', 'Forest types']),
  T('geography', 'g-farming', 'Crops & irrigation', 1, ['Kharif, rabi, zaid', 'Crop needs and leading states', 'Green and other revolutions', 'Irrigation']),
  T('geography', 'g-minerals', 'Minerals, energy & industry', 1, ['Iron, coal, bauxite, mica', 'Steel plants', 'Oil, nuclear and solar', 'Industrial regions']),
  T('geography', 'g-people', 'Transport, ports & population', 1, ['Census 2011 figures', 'Tribes', 'National highways and waterways', 'Major ports', 'Railway zones']),
  T('geography', 'g-world', 'World map', 2, ['Continents, mountains, rivers', 'Straits and canals', 'Deserts and grasslands', 'Border lines', 'Places in the news']),

  // ── Polity ──
  T('polity', 'p-making', 'Making of the Constitution', 1, ['Constituent Assembly', 'Sources', 'Preamble', 'Twelve Schedules', 'Salient features']),
  T('polity', 'p-union', 'Union, states & citizenship', 1, ['Articles 1–4', 'Reorganisation of states', 'Citizenship Act']),
  T('polity', 'p-rights', 'Fundamental Rights', 2, ['Articles 12–35', 'Reasonable restrictions', 'Five writs', 'Article 21 today']),
  T('polity', 'p-dpsp', 'Directive Principles & Duties', 1, ['Articles 36–51', 'Rights against directives', 'Eleven duties, Article 51A']),
  T('polity', 'p-executive', 'President, PM & Council', 1, ['Election and removal', 'Ordinances', 'Pardon', 'Vice-President', 'Attorney General']),
  T('polity', 'p-parliament', 'Parliament', 2, ['Lok Sabha and Rajya Sabha', 'Sessions and motions', 'Money Bill', 'Committees', 'Budget in Parliament']),
  T('polity', 'p-states', 'Governor & state legislature', 1, ['Governor’s powers', 'Legislative Council', 'Union Territories', 'Special provisions, Article 371']),
  T('polity', 'p-courts', 'Judiciary', 1, ['Supreme Court and High Courts', 'Appointment and removal', 'Jurisdictions', 'Judicial review and PIL', 'Tribunals']),
  T('polity', 'p-local', 'Panchayats & municipalities', 1, ['73rd and 74th Amendments', 'Committees before them', 'Gram Sabha', 'PESA']),
  T('polity', 'p-bodies', 'Constitutional & other bodies', 1, ['Election Commission, UPSC, CAG', 'Finance Commission', 'NITI Aayog, NHRC, CIC, CVC', 'Lokpal']),
  T('polity', 'p-centre-state', 'Centre–state relations & emergency', 1, ['Three lists', 'Taxes and grants', 'Inter-State Council', 'Articles 352, 356, 360']),
  T('polity', 'p-amendments', 'Amendments & landmark cases', 1, ['Article 368', '42nd, 44th, 61st, 73rd, 86th, 101st, 103rd, 106th', 'Kesavananda, Maneka, Minerva Mills']),
  T('polity', 'p-governance', 'Elections, parties & governance', 1, ['Representation of the People Acts', 'Anti-defection', 'RTI', 'E-governance', 'National and state parties']),

  // ── Economy ──
  T('economy', 'ec-income', 'National income', 1, ['GDP, GNP, NNP', 'Three methods', 'Real and nominal', 'Base year', 'GDP deflator']),
  T('economy', 'ec-planning', 'Planning, poverty & jobs', 1, ['Five-Year Plans', 'NITI Aayog', 'Poverty lines', 'Kinds of unemployment', 'HDI']),
  T('economy', 'ec-money', 'Money, RBI & monetary policy', 2, ['Money supply', 'Functions of RBI', 'Repo, reverse repo, SDF, MSF', 'CRR and SLR', 'Kinds of banks', 'NPA']),
  T('economy', 'ec-inflation', 'Inflation', 1, ['Demand-pull and cost-push', 'CPI and WPI', 'Inflation targeting', 'Deflation, stagflation']),
  T('economy', 'ec-budget', 'Budget & fiscal policy', 1, ['Revenue and capital', 'Fiscal, revenue and primary deficit', 'FRBM', 'Public debt']),
  T('economy', 'ec-tax', 'Taxes & GST', 1, ['Direct and indirect', 'GST and the GST Council', 'Cess and surcharge', 'Tax terms']),
  T('economy', 'ec-external', 'Trade, forex & world bodies', 1, ['Balance of payments', 'Forex reserves', 'Rupee value', 'IMF, World Bank, WTO, ADB', 'FDI and FPI']),
  T('economy', 'ec-sectors', 'Farming, industry & infrastructure', 1, ['MSP and procurement', 'Land reforms', 'MSME', 'PSUs and disinvestment', 'Infrastructure']),
  T('economy', 'ec-markets', 'Share market, insurance & pensions', 1, ['SEBI', 'Shares, bonds, mutual funds', 'IRDAI and PFRDA', 'Money and capital market']),
  T('economy', 'ec-schemes', 'Government schemes', 1, ['Farm', 'Health', 'Women and children', 'Jobs and skills', 'Housing and energy', 'Financial inclusion']),

  // ── Science ──
  T('science', 's-motion', 'Units, motion & force', 1, ['SI units', 'Speed, velocity, acceleration', 'Newton’s laws', 'Friction and momentum']),
  T('science', 's-energy', 'Work, energy, gravity & fluids', 1, ['Work, energy, power', 'Gravitation and weight', 'Pressure and Archimedes', 'Surface tension']),
  T('science', 's-heat', 'Heat & sound', 1, ['Temperature scales', 'Conduction, convection, radiation', 'Latent heat', 'Sound, echo, Doppler effect']),
  T('science', 's-light', 'Light', 1, ['Reflection and mirrors', 'Refraction and lenses', 'Total internal reflection', 'Eye defects', 'Dispersion and scattering']),
  T('science', 's-electric', 'Electricity & magnetism', 1, ['Ohm’s law', 'Series and parallel', 'Power and units', 'Magnetic effect', 'Motor and generator']),
  T('science', 's-matter', 'Matter, atoms & periodic table', 2, ['States of matter', 'Mixtures and separation', 'Protons, neutrons, electrons', 'Isotopes', 'Periodic trends', 'Mole']),
  T('science', 's-acids', 'Acids, bases & reactions', 1, ['pH', 'Salts and their uses', 'Oxidation and reduction', 'Kinds of reactions']),
  T('science', 's-metals', 'Metals, carbon & everyday chemistry', 1, ['Reactivity series', 'Alloys and ores', 'Hydrocarbons', 'Soap, plastics, medicines', 'Fuels']),
  T('science', 's-cell', 'Cell, tissues & genetics', 1, ['Cell parts', 'Plant and animal tissues', 'Cell division', 'DNA', 'Mendel']),
  T('science', 's-human', 'Human body', 2, ['Digestion and breathing', 'Heart and blood', 'Kidney', 'Brain and nerves', 'Glands and hormones', 'Bones']),
  T('science', 's-health', 'Food, vitamins & diseases', 1, ['Vitamins and shortage diseases', 'Bacterial, viral, protozoan', 'Vaccines and antibiotics']),
  T('science', 's-life', 'Plants & kinds of living things', 1, ['Five kingdoms', 'Photosynthesis', 'Plant hormones', 'Reproduction', 'Animal groups']),
  T('science', 's-tech', 'Space, defence, nuclear & new technology', 2, ['ISRO missions', 'Missiles', 'Nuclear energy', 'Biotechnology', 'AI, 5G, quantum', 'Inventions']),

  // ── Environment ──
  T('environment', 'en-ecology', 'Ecology basics', 1, ['Food chain and web', 'Ecological pyramids', 'Carbon and nitrogen cycles', 'Succession', 'Biomes']),
  T('environment', 'en-species', 'Biodiversity & protected areas', 2, ['Hotspots', 'IUCN Red List', 'National parks and sanctuaries', 'Tiger reserves and Ramsar sites', 'Biosphere reserves']),
  T('environment', 'en-climate', 'Pollution & climate change', 1, ['Greenhouse gases', 'Air, water and plastic pollution', 'Ozone layer', 'Carbon markets', 'India’s climate goals']),
  T('environment', 'en-laws', 'Conventions, laws & bodies', 1, ['Ramsar, CITES, CBD, UNFCCC', 'Montreal, Kyoto, Paris', 'Indian environment laws', 'NGT, CPCB, NTCA']),

  // ── Static GK ──
  T('gk', 'gk-awards', 'Awards, books & authors', 1, ['Bharat Ratna and Padma', 'Nobel laureates of India', 'Gallantry awards', 'Jnanpith, Booker', 'Famous books']),
  T('gk', 'gk-sports', 'Sports', 1, ['Cups and trophies', 'Players on the field', 'Olympics and Asian Games', 'Terms and grounds']),
  T('gk', 'gk-days', 'Days & firsts', 1, ['National and world days', 'First in India', 'First in the world', 'Highest, longest, largest']),
  T('gk', 'gk-bodies', 'World organisations', 1, ['UN and its agencies', 'Headquarters', 'G7, G20, BRICS, SAARC, ASEAN', 'Heads and members']),
  T('gk', 'gk-india', 'Indian states & landmarks', 1, ['Capitals and formation days', 'Famous temples and forts', 'Dams and airports', 'Research institutes']),
  T('gk', 'gk-countries', 'Countries, capitals & currencies', 1, ['Capitals', 'Currencies', 'Parliaments', 'Neighbours of India', 'Old and new names']),

  // ── Computer ──
  T('computer', 'c-basics', 'Hardware, memory & number system', 1, ['Generations', 'CPU, input, output', 'RAM, ROM, cache, storage', 'Bit to terabyte', 'Binary and hexadecimal']),
  T('computer', 'c-office', 'Windows, Word, Excel & PowerPoint', 2, ['Windows Explorer', 'Word shortcuts', 'Excel cells and functions', 'PowerPoint views', 'Keyboard shortcuts']),
  T('computer', 'c-internet', 'Internet & e-mail', 1, ['Browsers and search', 'URL, HTTP, HTML', 'To, Cc, Bcc', 'Downloading and uploading', 'E-banking']),
  T('computer', 'c-network', 'Networks & cyber security', 1, ['LAN, MAN, WAN', 'Devices and protocols', 'Virus, worm, trojan', 'Phishing', 'Firewall and safe habits']),
  T('computer', 'c-software', 'Software, databases & short forms', 1, ['System and application software', 'Languages', 'DBMS keys', 'Full forms']),

  // ── UPSC only ──
  T('upsc', 'u-polity-book', 'Polity: the standard book, cover to cover', 8, ['Laxmikanth, all chapters', 'Bare articles alongside', 'Previous ten years’ Prelims questions']),
  T('upsc', 'u-history-book', 'Modern history: the standard book', 6, ['Spectrum or Bipan Chandra', 'NCERT class 12, Themes III', 'Personalities and organisations']),
  T('upsc', 'u-geography-book', 'Geography: NCERT 11–12 and G.C. Leong', 6, ['Physical geography in full', 'India: physical, people, economy', 'Atlas work: twenty places a week']),
  T('upsc', 'u-economy-book', 'Economy: NCERT, Survey and Budget', 6, ['NCERT class 11 and 12', 'Economic Survey summary', 'Union Budget']),
  T('upsc', 'u-environment-book', 'Environment: one standard book', 4, ['Shankar IAS or NCERT biology, ecology chapters', 'Species and parks in the news', 'Acts and conventions']),
  T('upsc', 'u-culture-book', 'Art & culture: one standard book', 4, ['NCERT class 11, An Introduction to Indian Art', 'Nitin Singhania or CCRT notes']),
  T('upsc', 'u-csat', 'CSAT at UPSC level', 4, ['Long passages and assumptions', 'Number puzzles', 'Hard P&C and remainders', 'Data sufficiency']),
  T('upsc', 'u-answer', 'How to write a Mains answer', 2, ['Directive words', 'Introduction, body, conclusion', '150 words in 7 minutes', 'Diagrams, data and examples']),
  T('upsc', 'u-essay', 'Essay', 3, ['Brainstorming', 'Structure of 1,000–1,200 words', 'Philosophical topics', 'Two essays in three hours']),
  T('upsc', 'u-world-history', 'GS I: World history', 2, ['Industrial Revolution', 'World wars', 'Redrawing of borders, colonisation', 'Communism, capitalism, socialism']),
  T('upsc', 'u-society', 'GS I: Indian society', 2, ['Diversity of India', 'Women and population', 'Urbanisation', 'Globalisation', 'Communalism, regionalism, secularism']),
  T('upsc', 'u-geography', 'GS I: Geography for Mains', 2, ['Distribution of key resources', 'Location of industries', 'Earthquake, tsunami, volcano, cyclone', 'Changes in water bodies and ice caps']),
  T('upsc', 'u-governance', 'GS II: Governance & social justice', 3, ['Policies and their design', 'NGOs, SHGs, donors', 'Transparency and e-governance', 'Health, education, hunger', 'Vulnerable sections']),
  T('upsc', 'u-ir', 'GS II: International relations', 3, ['India and its neighbours', 'Groupings and agreements', 'Policies of big powers', 'Indian diaspora', 'World institutions']),
  T('upsc', 'u-economy', 'GS III: Economy & farming for Mains', 3, ['Inclusive growth', 'Budgeting', 'Cropping, irrigation, storage, MSP, PDS', 'Food processing', 'Investment models']),
  T('upsc', 'u-security', 'GS III: Internal security', 2, ['Extremism and development', 'Border management', 'Cyber security and social media', 'Money laundering', 'Security forces']),
  T('upsc', 'u-disaster', 'GS III: Disaster management', 1, ['Disaster cycle', 'NDMA and the 2005 Act', 'Sendai Framework', 'Case studies']),
  T('upsc', 'u-ethics', 'GS IV: Ethics theory', 5, ['Ethics and human interface', 'Attitude and aptitude', 'Emotional intelligence', 'Thinkers', 'Probity in governance']),
  T('upsc', 'u-cases', 'GS IV: Case studies', 2, ['Stakeholders', 'Options and their merits', 'Course of action', 'Six cases in 90 minutes']),
  T('upsc', 'u-language', 'Paper A & Paper B (qualifying)', 1, ['Indian language: essay, précis, translation', 'English: essay, précis, comprehension', '25% to pass']),
  T('upsc', 'u-optional-1', 'Optional subject: Paper I', 40, ['Choose by interest, material and overlap', 'Syllabus line by line', 'Previous ten years’ questions', 'Short notes']),
  T('upsc', 'u-optional-2', 'Optional subject: Paper II', 40, ['Applied half of the optional', 'Answer practice', 'Four full tests']),
  T('upsc', 'u-interview', 'Interview (Personality Test)', 2, ['Your application form (DAF)', 'Home state, hobbies, degree', 'Opinion questions', 'Mock boards']),

  // ── BPSC only ──
  T('bpsc', 'b-history', 'Bihar: ancient to medieval', 2, ['Magadha, Vaishali, Anga', 'Nalanda and Vikramshila', 'Palas', 'Sher Shah', 'Patna Kalam']),
  T('bpsc', 'b-freedom', 'Bihar in the freedom struggle', 1, ['1857 and Kunwar Singh', 'Santhal and Birsa movements', 'Champaran 1917', 'Kisan Sabha', 'Quit India in Bihar']),
  T('bpsc', 'b-geography', 'Geography & rivers of Bihar', 2, ['Plains and southern plateau', 'Ganga, Son, Gandak, Kosi', 'Soils and crops', 'Floods and drought', 'Parks and wetlands']),
  T('bpsc', 'b-economy', 'Economy & budget of Bihar', 1, ['Bihar Economic Survey', 'Farming, makhana, litchi', 'Industry after 2000', 'Migration', 'State budget']),
  T('bpsc', 'b-culture', 'Art, culture & people of Bihar', 1, ['Madhubani, Manjusha, Sujani', 'Chhath and Sonepur fair', 'Folk dances and songs', 'Famous people']),
  T('bpsc', 'b-government', 'Polity & schemes of Bihar', 1, ['Vidhan Sabha and Parishad', 'Panchayat Raj Act 2006', 'Saat Nischay', 'Women and education schemes']),
  T('bpsc', 'b-hindi', 'General Hindi (qualifying)', 3, ['निबंध', 'व्याकरण', 'वाक्य विन्यास', 'संक्षेपण']),
  T('bpsc', 'b-stats', 'GS I: statistics, graphs & diagrams', 2, ['Bar, line and pie from given data', 'Mean, median, mode', 'Reading and commenting on a table']),
  T('bpsc', 'b-gs1', 'GS I: history, culture & current events', 2, ['Modern India and Bihar', 'Mauryan and Pala art', 'Gandhi, Tagore, Nehru', 'Current national and world events']),
  T('bpsc', 'b-gs2', 'GS II: polity, economy, geography, science', 3, ['Polity of India and Bihar', 'Economy and geography of India and Bihar', 'Science and technology in development']),
  T('bpsc', 'b-essay', 'Essay paper', 3, ['Three sections, one essay each', 'Philosophical topics', 'National issues', 'Bihar proverbs (लोकोक्ति)']),
  T('bpsc', 'b-optional', 'Optional paper (objective, qualifying)', 10, ['One subject from the official list', '100 questions in two hours', 'Pick what you studied at college']),
  T('bpsc', 'b-interview', 'Interview', 1, ['Bihar current affairs', 'Home district', 'Your degree and job', 'Why the civil service']),

  // ── SSC only ──
  T('ssc', 'x-maths', 'Tier II maths drill', 4, ['30 questions in 30 minutes', 'Geometry and trigonometry at speed', 'Statistics and probability', 'Previous-year sets']),
  T('ssc', 'x-english', 'Tier II English drill', 2, ['45 questions in 40 minutes', 'Two comprehension passages', 'Previous-year vocabulary']),
  T('ssc', 'x-typing', 'Typing practice', 3, ['CGL: 2,000 key depressions in 15 minutes', 'CHSL: 35 wpm English or 30 wpm Hindi', '15 minutes a day']),
  T('ssc', 'x-statistics', 'Paper II: Statistics', 10, ['Only for JSO and Statistical Investigator', 'Measures and dispersion', 'Correlation, regression, index numbers', 'Probability, sampling, time series']),
  T('ssc', 'x-finance', 'Paper III: Finance & economics', 10, ['Only for Assistant Audit/Accounts Officer', 'Accounting basics', 'Economics and governance']),
  T('ssc', 'x-physical', 'Running & physical test', 4, ['GD: 5 km in 24 minutes (men), 1.6 km in 8½ (women)', 'CPO: 1.6 km in 6½ minutes (men), 800 m in 4 (women)', 'Jumps and shot put', 'Start three months early']),

  // ── Railway only ──
  T('railway', 'y-science', 'Science drill: class 9–10', 3, ['NCERT back exercises', 'Physics numericals', 'Chemistry reactions', 'Biology diagrams']),
  T('railway', 'y-railway', 'Indian Railways GK', 1, ['History and firsts', 'Zones and headquarters', 'Production units', 'New trains and safety systems']),
  T('railway', 'y-engineering', 'ALP: basic science & engineering', 3, ['Engineering drawing', 'Units and measurement', 'Levers and simple machines', 'Heat, electricity, IT literacy']),
  T('railway', 'y-trade', 'ALP Part B: your trade', 6, ['Your ITI trade syllabus', '35% to qualify', 'Only for ITI, diploma or degree in the listed trades']),
  T('railway', 'y-aptitude', 'Aptitude test (CBAT)', 1, ['ALP and Station Master', 'Memory, following directions', 'Depth, concentration, perceptual speed']),
  T('railway', 'y-physical', 'Group D physical test', 3, ['Men: 35 kg for 100 m in 2 minutes, 1 km in 4:15', 'Women: 20 kg for 100 m in 2 minutes, 1 km in 5:40', 'One attempt only']),

  // ── Banks only ──
  T('bank', 'k-di', 'Data analysis for Mains', 4, ['Caselets', 'Missing data', 'Radar, mixed and three-part charts', 'Arithmetic inside data']),
  T('bank', 'k-puzzles', 'Mains-level puzzles & seating', 4, ['Three and four things matched', 'Uncertain number of people', 'Blood relation inside seating', 'Conditional rows']),
  T('bank', 'k-machine', 'Input–output & coded logic', 1, ['Word and number arrangement', 'Steps of the machine', 'Coded inequality and direction']),
  T('bank', 'k-rbi', 'Banking system & RBI', 2, ['History and nationalisation', 'Kinds of banks', 'RBI Act, Banking Regulation Act', 'Committees and ombudsman']),
  T('bank', 'k-accounts', 'Accounts, cheques & payments', 2, ['Savings, current, NRE, NRO', 'Cheque types and crossing', 'NEFT, RTGS, IMPS, UPI', 'KYC and deposit insurance']),
  T('bank', 'k-finance', 'Financial awareness', 2, ['NPA, SARFAESI, IBC', 'Basel norms', 'Priority sector', 'Money and capital market instruments', 'Financial inclusion']),
  T('bank', 'k-english', 'English for bank Mains', 2, ['Economy passages', 'Sentence connectors', 'Word swap and match the columns', 'Phrase replacement']),
  T('bank', 'k-descriptive', 'Descriptive paper', 2, ['Essay and comprehension (IBPS PO)', 'E-mail, situation analysis, report or précis (SBI PO)', 'Typed, 30 minutes']),
  T('bank', 'k-interview', 'Interview & group exercise', 1, ['Why banking', 'Your degree and job', 'Bank current affairs', 'Group exercise at SBI']),
  T('bank', 'k-language', 'Local language test', 1, ['Clerk posts only', 'Reading, writing, speaking', 'Not needed if studied in class 10 or 12']),
];

const BY_ID = new Map(TOPICS.map(t => [t.id, t]));
export const topicById = (id: string): Topic | undefined => BY_ID.get(id);
/** For ids written in this codebase; the self-check proves each exists. */
export const topic = (id: string): Topic => {
  const t = BY_ID.get(id);
  if (!t) throw new Error(`Unknown topic: ${id}`);
  return t;
};
export const subjectById = (id: SubjectId): Subject => SUBJECTS.find(s => s.id === id)!;
export const topicsOf = (id: SubjectId): Topic[] => TOPICS.filter(t => t.subject === id);

const EXTRA = new Set(SUBJECTS.filter(s => s.extra).map(s => s.id));
export const isExtra = (t: Topic): boolean => EXTRA.has(t.subject);
export const CORE_SUBJECTS = SUBJECTS.filter(s => !s.extra);
export const EXTRA_SUBJECTS = SUBJECTS.filter(s => s.extra);
export const CORE_TOPICS = TOPICS.filter(t => !isExtra(t));

/** The tick ids of a topic: one per study session. */
export const partIds = (t: Topic): string[] => Array.from({ length: t.sessions }, (_, i) => `${t.id}#${i + 1}`);
