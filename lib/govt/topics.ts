// ======================================================
// GOVT PREP — the syllabus as a checklist
//
// Five exams: UPSC, BPSC, SSC, Railway and Banks. Each topic is written
// once and names the exams that ask it, so one tick counts in all of them.
// The last five subjects hold what only one exam asks.
//
// Topic ids are for ever: the saved ticks hang on them.
// ======================================================

export const EXAMS = [
  { id: 'upsc', code: 'u', title: 'UPSC' },
  { id: 'bpsc', code: 'b', title: 'BPSC' },
  { id: 'ssc', code: 's', title: 'SSC' },
  { id: 'railway', code: 'r', title: 'Railway' },
  { id: 'bank', code: 'k', title: 'Banks' },
] as const;
export type Exam = (typeof EXAMS)[number];
export type ExamId = Exam['id'];

export interface Topic {
  id: string;
  title: string;
  /** What is inside, as the exams name it */
  covers: string;
  exams: ExamId[];
}

export interface Subject {
  id: string;
  title: string;
  /** Set when only this exam asks it */
  only?: ExamId;
  topics: Topic[];
}

/** id, title, what it covers, and the exams that ask it where the subject's own list does not fit */
type Row = [id: string, title: string, covers: string, asked?: string];

const examsOf = (codes: string): ExamId[] => EXAMS.filter(e => codes.includes(e.code)).map(e => e.id);

/** `asked` is one letter per exam: u UPSC, b BPSC, s SSC, r Railway, k Banks. */
const subject = (id: string, title: string, asked: string, rows: Row[]): Subject => ({
  id, title, topics: rows.map(([tid, name, covers, own]) => ({ id: tid, title: name, covers, exams: examsOf(own ?? asked) })),
});
const only = (exam: ExamId, title: string, rows: Row[]): Subject => ({
  id: exam, title, only: exam, topics: rows.map(([tid, name, covers]) => ({ id: tid, title: name, covers, exams: [exam] })),
});

export const SUBJECTS: Subject[] = [
  subject('maths', 'Maths', 'ubsrk', [
    ['m-numbers', 'Number system', 'Kinds of numbers · Divisibility rules · Fractions and decimals · Sum of the first n numbers, squares, cubes'],
    ['m-remainders', 'Unit digit, remainders & factors', 'Unit digit of powers · Remainder theorem · Number of factors · Zeros at the end of a factorial', 'usr'],
    ['m-hcf-lcm', 'HCF & LCM', 'HCF and LCM of numbers and fractions · Bells and tiles questions · Least number that leaves a remainder', 'ubsr'],
    ['m-simplify', 'Simplification & approximation', 'BODMAS · Squares, cubes and their roots · Fractions to percentages · Approximate values'],
    ['m-surds', 'Surds & indices', 'Laws of indices · Rationalising · Comparing surds · Nested roots', 'srk'],
    ['m-percent', 'Percentage', 'Increase and decrease · Successive change · Elections, marks and population · Income and expenditure'],
    ['m-ratio', 'Ratio & proportion', 'Combining ratios · Mean, third and fourth proportional · Dividing an amount · Coins and incomes'],
    ['m-ages', 'Partnership & ages', 'Capital × time · Working and sleeping partners · Ages now, before and after'],
    ['m-average', 'Average', 'A member joins or leaves · Wrong entry corrected · Consecutive numbers · Runs and marks'],
    ['m-profit', 'Profit, loss & discount', 'Cost, selling and marked price · Successive discounts · Dishonest dealer · Buy x get y free'],
    ['m-si', 'Simple interest', 'SI formula · Money doubling · Different rates · Equal instalments', 'bsrk'],
    ['m-ci', 'Compound interest', 'Yearly and half-yearly · CI − SI for 2 and 3 years · Growth and depreciation · Instalments'],
    ['m-mixture', 'Mixture & alligation', 'Rule of alligation · Milk and water · Replacing part of a mixture', 'usrk'],
    ['m-work', 'Time & work', 'LCM method · Efficiency · Men, women and days · Leaving and joining · Wages'],
    ['m-pipes', 'Pipes & cisterns', 'Filling and emptying together · Leak in the tank · Closing a pipe early', 'usrk'],
    ['m-speed', 'Time, speed & distance', 'Average speed · Early and late · Relative speed · Meeting points'],
    ['m-trains', 'Trains, boats & races', 'Crossing a pole, platform or train · Upstream and downstream · Races and circular tracks', 'usrk'],
    ['m-algebra', 'Algebraic identities', 'x + 1/x · a² + b², a³ + b³, a³ + b³ + c³ − 3abc · Maximum and minimum · Value putting', 'sr'],
    ['m-equations', 'Linear & quadratic equations', 'Two equations, two unknowns · Roots of a quadratic · Comparing x and y (Bank style) · Word problems', 'usrk'],
    ['m-triangles', 'Lines, angles & triangles', 'Parallel lines · Angle sum and exterior angle · Pythagoras and triplets · Triangle inequality', 'sr'],
    ['m-centres', 'Similarity & triangle centres', 'Congruence and similarity · Ratio of areas · Centroid, incentre, circumcentre, orthocentre · Angle bisector and Apollonius', 'sr'],
    ['m-circles', 'Circles, chords & tangents', 'Angle at the centre · Cyclic quadrilateral · Tangent–secant rule · Common tangents of two circles', 'sr'],
    ['m-polygons', 'Quadrilaterals & polygons', 'Parallelogram, rhombus, trapezium · Interior and exterior angles · Number of diagonals', 'sr'],
    ['m-coordinate', 'Coordinate geometry & graphs', 'Distance and section formula · Slope of a line · Graphs of linear equations · Area of a triangle from its points', 's'],
    ['m-area', 'Mensuration: flat shapes', 'Triangles and quadrilaterals · Circle, sector and ring · Paths and carpets · Percentage change in area'],
    ['m-volume', 'Mensuration: solids', 'Cube and cuboid · Cylinder, cone and frustum · Sphere and hemisphere · Prism and pyramid · Melting and recasting', 'usrk'],
    ['m-trig', 'Trigonometry', 'Ratios and standard angles · Identities · Complementary angles · Maximum and minimum · Degree and radian', 'sr'],
    ['m-heights', 'Heights & distances', 'One angle · Two angles of elevation · Shadows · Angles that add to 90°', 'sr'],
    ['m-statistics', 'Mean, median, mode & SD', 'Mean and weighted mean · Median and mode · Mode = 3 median − 2 mean · Variance and standard deviation', 'sr'],
    ['m-di', 'Data interpretation', 'Tables · Bar and line charts · Pie charts in degrees and per cent · Histogram and frequency polygon', 'usrk'],
    ['m-series', 'Number series', 'Missing term · Wrong term · Differences, products, squares and cubes', 'ubk'],
    ['m-sufficiency', 'Data sufficiency & comparison', 'Is statement I enough? · Quantity I against quantity II', 'uk'],
    ['m-counting', 'Permutation & combination', 'Arranging letters · Choosing a team · Together or never together · Round a table', 'uk'],
    ['m-probability', 'Probability', 'Coins, dice and cards · Balls from a bag · At least one', 'usk'],
    ['m-progressions', 'AP & GP', 'nth term · Sum of n terms · Infinite GP', 'u'],
  ]),
  subject('reasoning', 'Reasoning', 'ubsrk', [
    ['r-analogy', 'Analogy & odd one out', 'Word pairs · Number pairs and sets · Letter groups · Classification', 'sr'],
    ['r-series', 'Number & letter series', 'Number series · Letter and mixed series · Repeating letter blanks'],
    ['r-coding', 'Coding–decoding', 'Letter shift · Number codes · Coded sentences · Substitution'],
    ['r-blood', 'Blood relations', 'Family statements · Pointing to a photo · Coded relations'],
    ['r-direction', 'Direction & distance', 'Turns · Shortest distance · Shadow and sun'],
    ['r-ranking', 'Order & ranking', 'Position in a row · People between two · Comparison of heights and marks'],
    ['r-words', 'Alphabet & word problems', 'Dictionary order · Letter positions · Words made from a word · Letter pairs', 'srk'],
    ['r-operations', 'Mathematical operations & missing number', 'Signs swapped · Balancing an equation · Number in the grid', 'sr'],
    ['r-venn', 'Venn diagrams', 'Which diagram fits · Counting with two and three sets', 'ubsr'],
    ['r-syllogism', 'Syllogism', 'All, some, no · Two and three statements · Either–or · Possibility'],
    ['r-inequality', 'Inequalities', 'Direct · Coded signs · Either–or', 'k'],
    ['r-linear', 'Seating in rows', 'One row · Two rows facing each other · Facing north and south', 'usrk'],
    ['r-circular', 'Seating around a table', 'Facing the centre · Facing in and out · Square and rectangular tables', 'usrk'],
    ['r-puzzles', 'Puzzles: floors, days, boxes', 'Floors · Days and months · Boxes in a stack · Two or three things matched', 'urk'],
    ['r-calendar', 'Calendar & clock', 'Odd days · Day of a date · Angle between hands · Fast and slow clocks', 'ubsr'],
    ['r-dice', 'Cubes & dice', 'Opposite faces · Open dice · Painted cube cut into small cubes', 'us'],
    ['r-figures', 'Figures: mirror, folding, hidden', 'Mirror and water image · Paper folding and punched holes · Embedded figure · Completing a pattern', 's'],
    ['r-statements', 'Statement & conclusion', 'Conclusion · Assumption · Argument · Course of action · Cause and effect', 'usrk'],
    ['r-sufficiency', 'Data sufficiency', 'Which statements are enough · With ranking, blood relation and direction', 'urk'],
    ['r-critical', 'Critical thinking & social intelligence', 'Strengthen and weaken · Emotional intelligence · Address and date matching · Decision making', 'usrk'],
  ]),
  subject('english', 'English', 'sk', [
    ['e-agreement', 'Subject–verb agreement', 'Singular and plural subjects · Either–or, neither–nor · One of, each, every · Collective nouns'],
    ['e-tenses', 'Tenses & conditionals', 'Twelve tenses · Since and for · If-sentences · Sequence of tenses'],
    ['e-nouns', 'Nouns, pronouns & articles', 'Uncountable nouns · Who, whom, whose · Reflexive pronouns · A, an, the and no article · Few, a few, little'],
    ['e-modifiers', 'Adjectives, adverbs & comparison', 'Degrees of comparison · Position of adverbs · Hard and hardly, late and lately'],
    ['e-prepositions', 'Prepositions & phrasal verbs', 'Fixed prepositions · Time and place · Common phrasal verbs'],
    ['e-structure', 'Conjunctions, participles & parallel form', 'Paired conjunctions · Gerund or infinitive · Dangling participle · Parallel structure · Question tags'],
    ['e-voice', 'Active & passive voice', 'All tenses · Imperatives · Questions · Two objects', 's'],
    ['e-narration', 'Direct & indirect speech', 'Statements · Questions · Commands · Exclamations', 's'],
    ['e-errors', 'Spotting errors & improving sentences', 'Finding the wrong part · Replacing the phrase'],
    ['e-blanks', 'Fill in the blanks', 'Single blank · Double blank · Same word for two sentences'],
    ['e-vocab', 'Synonyms & antonyms', 'High-frequency words · Word roots · Words in context', 'usk'],
    ['e-ows', 'One-word substitution', 'People · Places · Fears and manias · Government · Killing words (-cide)', 's'],
    ['e-idioms', 'Idioms & phrases', 'Body idioms · Animal idioms · Colour idioms · Everyday phrases'],
    ['e-spelling', 'Spelling & confusing words', 'Double letters · ie and ei · Homonyms · Words that sound alike'],
    ['e-cloze', 'Cloze test', 'Reading for the sense · Grammar clues · Collocations'],
    ['e-order', 'Para jumbles & sentence order', 'Opening sentence · Linking words · Odd sentence out · Parts of a sentence'],
    ['e-reading', 'Reading comprehension', 'Fact questions · Inference · Tone and title · Word meaning in context', 'usk'],
    ['e-writing', 'Letter, essay & précis', 'Formal letter and e-mail · 250-word essay · Précis to one third · Report', 'uk'],
  ]),
  subject('history', 'History & culture', 'ubsr', [
    ['h-indus', 'Stone Age & Indus Valley', 'Palaeolithic to Neolithic · Harappan sites and finds · Town planning · Decline'],
    ['h-vedic', 'Vedic age & Mahajanapadas', 'Four Vedas · Rig Vedic and Later Vedic society · Sixteen Mahajanapadas · Rise of Magadha'],
    ['h-buddha', 'Buddhism & Jainism', 'Life of the Buddha · Councils and sects · Tirthankaras · Texts and terms'],
    ['h-maurya', 'Mauryas & after', 'Chandragupta, Ashoka and dhamma · Edicts · Sungas, Satavahanas, Kushanas · Sangam age'],
    ['h-gupta', 'Guptas & Harsha', 'Rulers · Administration and land grants · Science, art and literature · Harsha and Hiuen Tsang'],
    ['h-south', 'South India & early medieval', 'Pallavas, Chalukyas, Rashtrakutas · Cholas and village self-rule · Palas and Pratiharas · Rajputs'],
    ['h-sultanate', 'Delhi Sultanate', 'Five dynasties · Alauddin’s market reforms · Muhammad bin Tughlaq · Iqta and architecture'],
    ['h-mughal', 'Mughals', 'Babur to Aurangzeb · Sher Shah · Mansabdari and revenue · Art, architecture and books · Decline'],
    ['h-regional', 'Vijayanagara, Marathas & Sikhs', 'Krishnadevaraya · Bahmani and Deccan states · Shivaji’s administration · Sikh Gurus and Ranjit Singh'],
    ['h-bhakti', 'Bhakti & Sufi', 'Alvars and Nayanars · Kabir, Nanak, Mirabai, Tulsidas · Chishti and Suhrawardi orders · Main ideas'],
    ['h-company', 'Europeans & British conquest', 'Portuguese, Dutch, French, English · Plassey and Buxar · Mysore, Maratha and Sikh wars · Subsidiary Alliance and Doctrine of Lapse'],
    ['h-rule', 'British rule: Acts, land & Governors-General', 'Acts from 1773 to 1935 · Permanent, Ryotwari and Mahalwari · Education and press · Governors-General and Viceroys · Drain of wealth'],
    ['h-1857', '1857 & peasant–tribal revolts', 'Causes, leaders and centres · Santhal, Munda and Kol revolts · Indigo and Deccan riots · Moplah and Tebhaga'],
    ['h-reform', 'Social & religious reform', 'Brahmo, Arya, Prarthana Samaj · Ramakrishna Mission · Aligarh movement · Phule, Periyar, Narayana Guru'],
    ['h-congress', 'National movement 1885–1918', 'Founding of the Congress · Moderates and Extremists · Partition of Bengal and Swadeshi · Home Rule, Lucknow Pact · Revolutionaries'],
    ['h-gandhi', 'Gandhian era 1917–1947', 'Champaran to Rowlatt · Non-Cooperation, Civil Disobedience, Quit India · Round Table Conferences · INA · Cripps, Cabinet Mission, Mountbatten'],
    ['h-after47', 'Partition & India after 1947', 'Integration of the states · Linguistic states · Wars · Land reforms, Emergency'],
    ['h-architecture', 'Architecture, sculpture & painting', 'Stupas, caves and temples · Nagara, Dravida, Vesara · Indo-Islamic · Mughal and folk painting · UNESCO sites'],
    ['h-culture', 'Dance, music, literature & festivals', 'Eight classical dances · Folk dances by state · Hindustani and Carnatic · Classical languages · Festivals'],
  ]),
  subject('geography', 'Geography', 'ubsr', [
    ['g-earth', 'The Earth, latitudes & time', 'Solar system · Rotation and revolution · Latitude and longitude · Time zones · Eclipses'],
    ['g-land', 'Interior, rocks & landforms', 'Crust, mantle, core · Plate tectonics · Earthquakes and volcanoes · Rocks · River, wind, glacier and karst landforms'],
    ['g-climate', 'Atmosphere & climate', 'Layers of the atmosphere · Pressure belts and winds · Rainfall and clouds · Cyclones · Climate regions'],
    ['g-ocean', 'Oceans', 'Relief of the ocean floor · Currents · Tides · Salinity · Corals'],
    ['g-physical', 'Physical India', 'Himalayas and passes · Northern plains · Peninsular plateau and ghats · Coasts and islands · Boundaries'],
    ['g-rivers', 'Rivers, lakes & dams', 'Indus, Ganga, Brahmaputra · Peninsular rivers · Tributaries · Dams and projects · Lakes'],
    ['g-monsoon', 'Monsoon, soils & forests', 'South-west and retreating monsoon · El Niño · Soil types · Forest types'],
    ['g-farming', 'Crops & irrigation', 'Kharif, rabi, zaid · Crop needs and leading states · Green and other revolutions · Irrigation'],
    ['g-minerals', 'Minerals, energy & industry', 'Iron, coal, bauxite, mica · Steel plants · Oil, nuclear and solar · Industrial regions'],
    ['g-people', 'Transport, ports & population', 'Census 2011 figures · Tribes · National highways and waterways · Major ports · Railway zones'],
    ['g-world', 'World map', 'Continents, mountains, rivers · Straits and canals · Deserts and grasslands · Border lines · Places in the news'],
  ]),
  subject('polity', 'Polity', 'ubsr', [
    ['p-making', 'Making of the Constitution', 'Constituent Assembly · Sources · Preamble · Twelve Schedules · Salient features'],
    ['p-union', 'Union, states & citizenship', 'Articles 1–4 · Reorganisation of states · Citizenship Act'],
    ['p-rights', 'Fundamental Rights', 'Articles 12–35 · Reasonable restrictions · Five writs · Article 21 today'],
    ['p-dpsp', 'Directive Principles & Duties', 'Articles 36–51 · Rights against directives · Eleven duties, Article 51A'],
    ['p-executive', 'President, PM & Council', 'Election and removal · Ordinances · Pardon · Vice-President · Attorney General'],
    ['p-parliament', 'Parliament', 'Lok Sabha and Rajya Sabha · Sessions and motions · Money Bill · Committees · Budget in Parliament'],
    ['p-states', 'Governor & state legislature', 'Governor’s powers · Legislative Council · Union Territories · Special provisions, Article 371'],
    ['p-courts', 'Judiciary', 'Supreme Court and High Courts · Appointment and removal · Jurisdictions · Judicial review and PIL · Tribunals'],
    ['p-local', 'Panchayats & municipalities', '73rd and 74th Amendments · Committees before them · Gram Sabha · PESA'],
    ['p-bodies', 'Constitutional & other bodies', 'Election Commission, UPSC, CAG · Finance Commission · NITI Aayog, NHRC, CIC, CVC · Lokpal'],
    ['p-centre-state', 'Centre–state relations & emergency', 'Three lists · Taxes and grants · Inter-State Council · Articles 352, 356, 360'],
    ['p-amendments', 'Amendments & landmark cases', 'Article 368 · 42nd, 44th, 61st, 73rd, 86th, 101st, 103rd, 106th · Kesavananda, Maneka, Minerva Mills'],
    ['p-governance', 'Elections, parties & governance', 'Representation of the People Acts · Anti-defection · RTI · E-governance · National and state parties'],
  ]),
  subject('economy', 'Economy', 'ubsrk', [
    ['ec-income', 'National income', 'GDP, GNP, NNP · Three methods · Real and nominal · Base year · GDP deflator'],
    ['ec-planning', 'Planning, poverty & jobs', 'Five-Year Plans · NITI Aayog · Poverty lines · Kinds of unemployment · HDI'],
    ['ec-money', 'Money, RBI & monetary policy', 'Money supply · Functions of RBI · Repo, reverse repo, SDF, MSF · CRR and SLR · Kinds of banks · NPA'],
    ['ec-inflation', 'Inflation', 'Demand-pull and cost-push · CPI and WPI · Inflation targeting · Deflation, stagflation'],
    ['ec-budget', 'Budget & fiscal policy', 'Revenue and capital · Fiscal, revenue and primary deficit · FRBM · Public debt'],
    ['ec-tax', 'Taxes & GST', 'Direct and indirect · GST and the GST Council · Cess and surcharge · Tax terms'],
    ['ec-external', 'Trade, forex & world bodies', 'Balance of payments · Forex reserves · Rupee value · IMF, World Bank, WTO, ADB · FDI and FPI'],
    ['ec-sectors', 'Farming, industry & infrastructure', 'MSP and procurement · Land reforms · MSME · PSUs and disinvestment · Infrastructure'],
    ['ec-markets', 'Share market, insurance & pensions', 'SEBI · Shares, bonds, mutual funds · IRDAI and PFRDA · Money and capital market'],
    ['ec-schemes', 'Government schemes', 'Farm · Health · Women and children · Jobs and skills · Housing and energy · Financial inclusion'],
  ]),
  subject('science', 'Science', 'ubsr', [
    ['s-motion', 'Units, motion & force', 'SI units · Speed, velocity, acceleration · Newton’s laws · Friction and momentum'],
    ['s-energy', 'Work, energy, gravity & fluids', 'Work, energy, power · Gravitation and weight · Pressure and Archimedes · Surface tension'],
    ['s-heat', 'Heat & sound', 'Temperature scales · Conduction, convection, radiation · Latent heat · Sound, echo, Doppler effect'],
    ['s-light', 'Light', 'Reflection and mirrors · Refraction and lenses · Total internal reflection · Eye defects · Dispersion and scattering'],
    ['s-electric', 'Electricity & magnetism', 'Ohm’s law · Series and parallel · Power and units · Magnetic effect · Motor and generator'],
    ['s-matter', 'Matter, atoms & periodic table', 'States of matter · Mixtures and separation · Protons, neutrons, electrons · Isotopes · Periodic trends · Mole'],
    ['s-acids', 'Acids, bases & reactions', 'pH · Salts and their uses · Oxidation and reduction · Kinds of reactions'],
    ['s-metals', 'Metals, carbon & everyday chemistry', 'Reactivity series · Alloys and ores · Hydrocarbons · Soap, plastics, medicines · Fuels'],
    ['s-cell', 'Cell, tissues & genetics', 'Cell parts · Plant and animal tissues · Cell division · DNA · Mendel'],
    ['s-human', 'Human body', 'Digestion and breathing · Heart and blood · Kidney · Brain and nerves · Glands and hormones · Bones'],
    ['s-health', 'Food, vitamins & diseases', 'Vitamins and shortage diseases · Bacterial, viral, protozoan · Vaccines and antibiotics'],
    ['s-life', 'Plants & kinds of living things', 'Five kingdoms · Photosynthesis · Plant hormones · Reproduction · Animal groups'],
    ['s-tech', 'Space, defence, nuclear & new technology', 'ISRO missions · Missiles · Nuclear energy · Biotechnology · AI, 5G, quantum · Inventions'],
  ]),
  subject('environment', 'Environment', 'ubsr', [
    ['en-ecology', 'Ecology basics', 'Food chain and web · Ecological pyramids · Carbon and nitrogen cycles · Succession · Biomes'],
    ['en-species', 'Biodiversity & protected areas', 'Hotspots · IUCN Red List · National parks and sanctuaries · Tiger reserves and Ramsar sites · Biosphere reserves'],
    ['en-climate', 'Pollution & climate change', 'Greenhouse gases · Air, water and plastic pollution · Ozone layer · Carbon markets · India’s climate goals'],
    ['en-laws', 'Conventions, laws & bodies', 'Ramsar, CITES, CBD, UNFCCC · Montreal, Kyoto, Paris · Indian environment laws · NGT, CPCB, NTCA'],
  ]),
  subject('gk', 'GK & current affairs', 'bsrk', [
    ['gk-current', 'Current affairs', 'Last 12 months · India and the world · Appointments and awards · Reports and rankings', 'ubsrk'],
    ['gk-awards', 'Awards, books & authors', 'Bharat Ratna and Padma · Nobel laureates of India · Gallantry awards · Jnanpith, Booker · Famous books'],
    ['gk-sports', 'Sports', 'Cups and trophies · Players on the field · Olympics and Asian Games · Terms and grounds'],
    ['gk-days', 'Days & firsts', 'National and world days · First in India · First in the world · Highest, longest, largest'],
    ['gk-bodies', 'World organisations', 'UN and its agencies · Headquarters · G7, G20, BRICS, SAARC, ASEAN · Heads and members', 'ubsrk'],
    ['gk-india', 'Indian states & landmarks', 'Capitals and formation days · Famous temples and forts · Dams and airports · Research institutes'],
    ['gk-countries', 'Countries, capitals & currencies', 'Capitals · Currencies · Parliaments · Neighbours of India · Old and new names'],
  ]),
  subject('computer', 'Computer', 'srk', [
    ['c-basics', 'Hardware, memory & number system', 'Generations · CPU, input, output · RAM, ROM, cache, storage · Bit to terabyte · Binary and hexadecimal'],
    ['c-office', 'Windows, Word, Excel & PowerPoint', 'Windows Explorer · Word shortcuts · Excel cells and functions · PowerPoint views · Keyboard shortcuts'],
    ['c-internet', 'Internet & e-mail', 'Browsers and search · URL, HTTP, HTML · To, Cc, Bcc · Downloading and uploading · E-banking'],
    ['c-network', 'Networks & cyber security', 'LAN, MAN, WAN · Devices and protocols · Virus, worm, trojan · Phishing · Firewall and safe habits', 'sk'],
    ['c-software', 'Software, databases & short forms', 'System and application software · Languages · DBMS keys · Full forms'],
  ]),

  only('upsc', 'UPSC only', [
    ['u-csat', 'CSAT: hard passages & puzzles', 'Long passages and assumptions · Number puzzles · Decision making'],
    ['u-essay', 'Essay', 'Two essays of 1,000–1,200 words · Philosophical topics · Social and national issues'],
    ['u-world-history', 'World history', 'Industrial Revolution · World wars · Redrawing of borders, colonisation · Communism, capitalism, socialism'],
    ['u-society', 'Indian society', 'Diversity of India · Women and population · Urbanisation · Globalisation · Communalism, regionalism, secularism'],
    ['u-geography', 'Geography for Mains', 'Distribution of key resources · Location of industries · Earthquake, tsunami, volcano, cyclone · Changes in water bodies and ice caps'],
    ['u-governance', 'Governance & social justice', 'Policies and their design · NGOs, SHGs, donors · Transparency and e-governance · Health, education, hunger · Vulnerable sections'],
    ['u-ir', 'International relations', 'India and its neighbours · Groupings and agreements · Policies of big powers · Indian diaspora · World institutions'],
    ['u-economy', 'Economy & farming for Mains', 'Inclusive growth · Budgeting · Cropping, irrigation, storage, MSP, PDS · Food processing · Investment models'],
    ['u-security', 'Internal security', 'Extremism and development · Border management · Cyber security and social media · Money laundering · Security forces'],
    ['u-disaster', 'Disaster management', 'Disaster cycle · NDMA and the 2005 Act · Sendai Framework'],
    ['u-ethics', 'Ethics', 'Ethics and human interface · Attitude and aptitude · Emotional intelligence · Thinkers · Probity in governance'],
    ['u-cases', 'Ethics case studies', 'Stakeholders · Options and their merits · Course of action'],
    ['u-language', 'Language papers', 'Indian language · English · Essay, précis, comprehension · Pass or fail only'],
    ['u-optional-1', 'Optional subject: Paper I', 'Your chosen subject, first paper'],
    ['u-optional-2', 'Optional subject: Paper II', 'Your chosen subject, second paper'],
    ['u-interview', 'Interview', 'Your application form · Home state, hobbies, degree · Opinion questions'],
  ]),
  only('bpsc', 'BPSC only', [
    ['b-history', 'Bihar: ancient to medieval', 'Magadha, Vaishali, Anga · Nalanda and Vikramshila · Palas · Sher Shah · Patna Kalam'],
    ['b-freedom', 'Bihar in the freedom struggle', '1857 and Kunwar Singh · Santhal and Birsa movements · Champaran 1917 · Kisan Sabha · Quit India in Bihar'],
    ['b-geography', 'Geography & rivers of Bihar', 'Plains and southern plateau · Ganga, Son, Gandak, Kosi · Soils and crops · Floods and drought · Parks and wetlands'],
    ['b-economy', 'Economy & budget of Bihar', 'Bihar Economic Survey · Farming, makhana, litchi · Industry after 2000 · Migration · State budget'],
    ['b-culture', 'Art, culture & people of Bihar', 'Madhubani, Manjusha, Sujani · Chhath and Sonepur fair · Folk dances and songs · Famous people'],
    ['b-government', 'Polity & schemes of Bihar', 'Vidhan Sabha and Parishad · Panchayat Raj Act 2006 · Saat Nischay · Women and education schemes'],
    ['b-hindi', 'General Hindi', 'निबंध · व्याकरण · वाक्य विन्यास · संक्षेपण · Pass or fail only'],
    ['b-stats', 'Statistics, graphs & diagrams', 'Bar, line and pie from given data · Mean, median, mode · Reading and commenting on a table'],
    ['b-gs1', 'Mains GS I: history, culture & current events', 'Modern India and Bihar · Mauryan and Pala art · Gandhi, Tagore, Nehru · Current national and world events'],
    ['b-gs2', 'Mains GS II: polity, economy, geography & science', 'Polity of India and Bihar · Economy and geography of India and Bihar · Science and technology in development'],
    ['b-essay', 'Essay', 'Three sections, one essay each · Philosophical topics · National issues · Bihar proverbs (लोकोक्ति)'],
    ['b-optional', 'Optional subject', 'One subject from the official list · Pass or fail only'],
    ['b-interview', 'Interview', 'Bihar current affairs · Home district · Your degree and job'],
  ]),
  only('ssc', 'SSC only', [
    ['x-typing', 'Typing test', 'English or Hindi · Speed and accuracy · Only for some posts'],
    ['x-physical', 'Physical test', 'Running · Jumps and shot put · Only for some posts'],
    ['x-statistics', 'Statistics paper', 'Averages and dispersion · Correlation, regression, index numbers · Probability, sampling, time series · Only for some posts'],
    ['x-finance', 'Finance & economics paper', 'Accounting basics · Economics and governance · Only for some posts'],
  ]),
  only('railway', 'Railway only', [
    ['y-railway', 'Indian Railways GK', 'History and firsts · Zones and headquarters · Production units · New trains and safety systems'],
    ['y-engineering', 'Basic science & engineering', 'Engineering drawing · Units and measurement · Levers and simple machines · Heat, electricity, IT literacy · Only for some posts'],
    ['y-trade', 'Trade subject', 'The syllabus of your own trade · Pass or fail only · Only for some posts'],
    ['y-aptitude', 'Aptitude test', 'Memory · Following directions · Depth, concentration, perceptual speed · Only for some posts'],
    ['y-physical', 'Physical test', 'Carrying a weight · 1 km run · Only for some posts'],
  ]),
  only('bank', 'Banks only', [
    ['k-di', 'Advanced data interpretation', 'Caselets · Missing data · Radar, mixed and three-part charts · Arithmetic inside data'],
    ['k-puzzles', 'Advanced puzzles & seating', 'Three and four things matched · Uncertain number of people · Blood relation inside seating · Conditional rows'],
    ['k-machine', 'Input–output & coded logic', 'Word and number arrangement · Steps of the machine · Coded inequality and direction'],
    ['k-rbi', 'Banking system & RBI', 'History and nationalisation · Kinds of banks · RBI Act, Banking Regulation Act · Committees and ombudsman'],
    ['k-accounts', 'Accounts, cheques & payments', 'Savings, current, NRE, NRO · Cheque types and crossing · NEFT, RTGS, IMPS, UPI · KYC and deposit insurance'],
    ['k-finance', 'Financial awareness', 'NPA, SARFAESI, IBC · Basel norms · Priority sector · Money and capital market instruments · Financial inclusion'],
    ['k-english', 'Advanced English', 'Economy passages · Sentence connectors · Word swap and match the columns · Phrase replacement'],
    ['k-interview', 'Interview & group exercise', 'Why banking · Your degree and job · Bank current affairs · Only for some posts'],
    ['k-language', 'Local language test', 'Reading, writing, speaking · Only for some posts'],
  ]),
];

const TOPICS = SUBJECTS.flatMap(s => s.topics);
export const TOPIC_IDS: ReadonlySet<string> = new Set(TOPICS.map(t => t.id));

/** The topics an exam asks, out of a list; every topic when no exam is chosen. */
export const askedBy = (topics: Topic[], exam?: ExamId): Topic[] => (exam ? topics.filter(t => t.exams.includes(exam)) : topics);

/** Topic id → the day it was ticked (YYYY-MM-DD) */
export type Done = Record<string, string>;

export const progress = (done: Done, topics: Topic[] = TOPICS): { done: number; total: number } => ({
  done: topics.filter(t => done[t.id]).length,
  total: topics.length,
});
export const examProgress = (done: Done, exam?: ExamId) => progress(done, askedBy(TOPICS, exam));
