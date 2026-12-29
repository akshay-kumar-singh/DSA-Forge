// Word material for the reasoning generators.

/** Pairs with one relation. Wrong options come from the same list, so only the relation can decide. */
export const RELATIONS: { name: string; pairs: [string, string][] }[] = [
  { name: 'a worker and the tool he uses', pairs: [['Carpenter', 'Saw'], ['Tailor', 'Needle'], ['Farmer', 'Plough'], ['Surgeon', 'Scalpel'], ['Blacksmith', 'Anvil'], ['Sculptor', 'Chisel'], ['Barber', 'Razor'], ['Writer', 'Pen'], ['Painter', 'Brush']] },
  { name: 'a person and the place of work', pairs: [['Teacher', 'School'], ['Doctor', 'Hospital'], ['Chef', 'Kitchen'], ['Judge', 'Court'], ['Pilot', 'Cockpit'], ['Astronomer', 'Observatory'], ['Actor', 'Stage'], ['Farmer', 'Field'], ['Scientist', 'Laboratory']] },
  { name: 'an animal and its young one', pairs: [['Cow', 'Calf'], ['Dog', 'Puppy'], ['Cat', 'Kitten'], ['Sheep', 'Lamb'], ['Horse', 'Foal'], ['Lion', 'Cub'], ['Hen', 'Chick'], ['Duck', 'Duckling'], ['Goat', 'Kid'], ['Frog', 'Tadpole'], ['Deer', 'Fawn'], ['Swan', 'Cygnet']] },
  { name: 'an animal and its home', pairs: [['Lion', 'Den'], ['Bee', 'Hive'], ['Spider', 'Web'], ['Horse', 'Stable'], ['Bird', 'Nest'], ['Rabbit', 'Burrow'], ['Dog', 'Kennel'], ['Pig', 'Sty']] },
  { name: 'an animal and its sound', pairs: [['Lion', 'Roar'], ['Dog', 'Bark'], ['Snake', 'Hiss'], ['Horse', 'Neigh'], ['Cow', 'Moo'], ['Sheep', 'Bleat'], ['Frog', 'Croak'], ['Owl', 'Hoot'], ['Donkey', 'Bray'], ['Bee', 'Buzz'], ['Elephant', 'Trumpet']] },
  { name: 'an instrument and what it measures', pairs: [['Thermometer', 'Temperature'], ['Barometer', 'Air pressure'], ['Ammeter', 'Current'], ['Hygrometer', 'Humidity'], ['Speedometer', 'Speed'], ['Seismograph', 'Earthquakes'], ['Anemometer', 'Wind speed'], ['Lactometer', 'Purity of milk'], ['Odometer', 'Distance']] },
  { name: 'a branch of study and its subject', pairs: [['Botany', 'Plants'], ['Zoology', 'Animals'], ['Ornithology', 'Birds'], ['Entomology', 'Insects'], ['Cardiology', 'Heart'], ['Numismatics', 'Coins'], ['Ichthyology', 'Fish'], ['Geology', 'Rocks'], ['Haematology', 'Blood'], ['Cytology', 'Cells']] },
  { name: 'a word and its opposite', pairs: [['Brave', 'Cowardly'], ['Ancient', 'Modern'], ['Expand', 'Contract'], ['Generous', 'Miserly'], ['Victory', 'Defeat'], ['Ascend', 'Descend'], ['Transparent', 'Opaque'], ['Scarce', 'Plentiful'], ['Arrive', 'Depart']] },
  { name: 'a thing and a stronger form of it', pairs: [['Warm', 'Hot'], ['Breeze', 'Gale'], ['Drizzle', 'Downpour'], ['Hill', 'Mountain'], ['Whisper', 'Shout'], ['Like', 'Adore'], ['Cool', 'Freezing'], ['Annoyed', 'Furious']] },
  { name: 'a product and what it is made from', pairs: [['Bread', 'Flour'], ['Paper', 'Pulp'], ['Furniture', 'Wood'], ['Cloth', 'Yarn'], ['Butter', 'Milk'], ['Wine', 'Grapes'], ['Jaggery', 'Sugarcane'], ['Shoe', 'Leather'], ['Brick', 'Clay']] },
  { name: 'animals or things and the word for a group of them', pairs: [['Lions', 'Pride'], ['Wolves', 'Pack'], ['Bees', 'Swarm'], ['Fish', 'School'], ['Sheep', 'Flock'], ['Cattle', 'Herd'], ['Ships', 'Fleet'], ['Flowers', 'Bouquet'], ['Stars', 'Constellation']] },
];

/** Three from `items`, one from `odd`. */
export const GROUPS: { is: string; items: string[]; odd: string[] }[] = [
  { is: 'planets', items: ['Mars', 'Venus', 'Jupiter', 'Saturn', 'Neptune', 'Mercury'], odd: ['Moon', 'Sun', 'Titan'] },
  { is: 'metals', items: ['Iron', 'Copper', 'Zinc', 'Silver', 'Gold', 'Tin'], odd: ['Sulphur', 'Carbon', 'Phosphorus'] },
  { is: 'rivers', items: ['Godavari', 'Krishna', 'Narmada', 'Kaveri', 'Tapi', 'Mahanadi'], odd: ['Chilika', 'Nilgiri', 'Thar'] },
  { is: 'mammals', items: ['Whale', 'Bat', 'Dolphin', 'Cow', 'Tiger'], odd: ['Shark', 'Crocodile', 'Eagle', 'Frog'] },
  { is: 'string instruments', items: ['Sitar', 'Veena', 'Guitar', 'Violin', 'Sarod'], odd: ['Flute', 'Tabla', 'Shehnai'] },
  { is: 'vegetables that grow under the ground', items: ['Potato', 'Carrot', 'Radish', 'Turnip', 'Beetroot'], odd: ['Tomato', 'Brinjal', 'Cabbage'] },
  { is: 'state capitals', items: ['Patna', 'Jaipur', 'Bhopal', 'Lucknow', 'Shimla'], odd: ['Surat', 'Indore', 'Kanpur', 'Pune'] },
  { is: 'units of length', items: ['Metre', 'Mile', 'Inch', 'Yard', 'Furlong'], odd: ['Acre', 'Litre', 'Kilogram'] },
  { is: 'indoor games', items: ['Chess', 'Carrom', 'Ludo', 'Billiards'], odd: ['Hockey', 'Football', 'Cricket'] },
  { is: 'sense organs', items: ['Eye', 'Ear', 'Nose', 'Tongue', 'Skin'], odd: ['Heart', 'Liver', 'Kidney'] },
  { is: 'cereals', items: ['Rice', 'Wheat', 'Maize', 'Barley'], odd: ['Gram', 'Mustard', 'Groundnut'] },
  { is: 'birds that cannot fly', items: ['Ostrich', 'Penguin', 'Emu', 'Kiwi'], odd: ['Eagle', 'Parrot', 'Crow'] },
  { is: 'classical dances', items: ['Kathak', 'Odissi', 'Kuchipudi', 'Bharatanatyam', 'Manipuri'], odd: ['Garba', 'Bihu', 'Bhangra'] },
  { is: 'crops of the kharif season', items: ['Rice', 'Cotton', 'Jute', 'Groundnut', 'Bajra'], odd: ['Wheat', 'Mustard', 'Gram'] },
  { is: 'input devices of a computer', items: ['Keyboard', 'Mouse', 'Scanner', 'Joystick', 'Microphone'], odd: ['Printer', 'Monitor', 'Speaker'] },
];

/** Words close to each other in a dictionary. */
export const NEAR_WORDS = [
  ['Pastel', 'Paste', 'Pastor', 'Pastry', 'Pasture'], ['Contain', 'Contact', 'Contest', 'Context', 'Contract'], ['Prison', 'Prince', 'Print', 'Prior', 'Private'],
  ['Season', 'Search', 'Seaside', 'Seal', 'Seat'], ['Transfer', 'Transform', 'Transit', 'Translate', 'Transport'], ['Different', 'Difficult', 'Diffuse', 'Differ', 'Diffident'],
  ['Forest', 'Foreign', 'Forecast', 'Forever', 'Forehead'], ['Market', 'Marble', 'March', 'Margin', 'Marriage'], ['Station', 'State', 'Statue', 'Status', 'Stature'],
  ['Perform', 'Perfume', 'Perhaps', 'Period', 'Permit'], ['Ballot', 'Ballet', 'Balance', 'Balcony', 'Balloon'], ['Reflect', 'Reform', 'Refuse', 'Refer', 'Refund'],
  ['Computer', 'Compute', 'Compass', 'Compact', 'Complex'], ['Danger', 'Dance', 'Dancer', 'Damage', 'Danish'], ['Island', 'Issue', 'Isolate', 'Item', 'Itself'],
];

export const LONG_WORDS = ['CONSTITUTION', 'ENVIRONMENT', 'DEPARTMENT', 'INSTRUMENT', 'REPRESENTATION', 'MANUFACTURE', 'ADMINISTRATION', 'EXAMINATION', 'INTERNATIONAL', 'COMMERCIAL', 'TRANSPORTATION', 'MATHEMATICS', 'PARLIAMENT', 'STEADFASTNESS', 'CONSIDERATION'];
export const SHORT_WORDS = ['TRAIN', 'NATION', 'STATE', 'TASTE', 'PRINT', 'POINT', 'MASTER', 'STREAM', 'TEAM', 'MEAT', 'RENT', 'TENT', 'MINT', 'TRUST', 'STONE', 'NOTE', 'TONE', 'SMART', 'MART', 'PARENT', 'PLANT', 'PANEL', 'PEARL', 'LEAP', 'MAIL', 'METAL', 'TRIM', 'MINER', 'RIVER', 'NEVER', 'MOVE', 'VENT', 'ROOT', 'ACTOR', 'FACTOR', 'NATURE', 'FUTURE', 'FACE', 'TEACH', 'CHAT', 'MATCH', 'CHEST', 'STICK', 'TOAST', 'COAST', 'COIN', 'CONTENT', 'STATION', 'MOTION', 'MISSION', 'ROMAN', 'RATION', 'COMIC', 'REAL', 'CLAIM', 'MODERN', 'TREND', 'DREAM', 'TRADE', 'ENTER', 'TENDER', 'SPORT', 'PORTAL', 'ORBIT', 'BRAIN', 'GRAIN', 'LIGHT', 'WATER', 'PAPER', 'HOUSE', 'SUGAR'];
/** Everyday words for letter puzzles and coding */
export const CODE_WORDS = ['TRAIN', 'HOUSE', 'PLANT', 'RIVER', 'MONEY', 'LIGHT', 'WATER', 'BREAD', 'CHAIR', 'STONE', 'CLOUD', 'TIGER', 'MANGO', 'PAPER', 'WORLD', 'GRAIN', 'BLACK', 'HEART', 'POWER', 'SUGAR', 'MARKET', 'GARDEN', 'BRIDGE', 'PLANET', 'SILVER', 'WINTER', 'FOREST', 'SCHOOL'];
export const TINY_WORDS = ['CAT', 'DOG', 'PEN', 'SUN', 'BAG', 'MAN', 'BOX', 'CUP', 'HEN', 'JAR', 'KEY', 'LAP', 'NET', 'PIG', 'RAT', 'TOY', 'VAN', 'WAX', 'ZIP', 'FAN'];

export const THINGS = ['pens', 'books', 'chairs', 'tables', 'cups', 'plates', 'roads', 'rivers', 'phones', 'shirts', 'trees', 'birds', 'boxes', 'trains', 'houses', 'flowers', 'cards', 'coins', 'lamps', 'doors', 'clocks', 'boats', 'stones', 'keys'];
/** Made-up code words */
export const NONSENSE = ['pa', 'ki', 'ro', 'ta', 'mi', 'zu', 'le', 'jo', 'ne', 'su', 'ha', 'vi', 'do', 'lu', 'fe', 'ko', 'ti', 'na'];

/** Which circles fit three classes. */
export const VENN: { kind: string; sets: [string, string, string][] }[] = [
  { kind: 'nested', sets: [['Day', 'Month', 'Year'], ['Tigers', 'Mammals', 'Animals'], ['Squares', 'Rectangles', 'Quadrilaterals'], ['Patna', 'Bihar', 'India'], ['Second', 'Minute', 'Hour']] },
  { kind: 'pairIn', sets: [['Dogs', 'Cats', 'Animals'], ['Iron', 'Copper', 'Metals'], ['Carrots', 'Potatoes', 'Vegetables'], ['Boys', 'Girls', 'Children'], ['Nitrogen', 'Oxygen', 'Gases']] },
  { kind: 'overlapIn', sets: [['Teachers', 'Women', 'People'], ['Singers', 'Dancers', 'Artists'], ['Cricketers', 'Footballers', 'Sportspersons'], ['Doctors', 'Men', 'Human beings']] },
  { kind: 'overlapSep', sets: [['Teachers', 'Women', 'Trees'], ['Doctors', 'Fathers', 'Tables'], ['Students', 'Singers', 'Mountains']] },
  { kind: 'inSep', sets: [['Roses', 'Flowers', 'Cars'], ['Mangoes', 'Fruits', 'Birds'], ['Sparrows', 'Birds', 'Fish'], ['Copper', 'Metals', 'Wood']] },
  { kind: 'allSep', sets: [['Cows', 'Tables', 'Rivers'], ['Pencils', 'Rice', 'Clouds'], ['Trains', 'Shirts', 'Lions']] },
  { kind: 'allOverlap', sets: [['Women', 'Doctors', 'Singers'], ['Engineers', 'Fathers', 'Cricketers'], ['Students', 'Athletes', 'Boys']] },
  { kind: 'inOverlap', sets: [['Mothers', 'Women', 'Doctors'], ['Fathers', 'Men', 'Teachers'], ['Brothers', 'Men', 'Engineers']] },
  { kind: 'bridge', sets: [['Men', 'Teachers', 'Women'], ['Boys', 'Students', 'Girls'], ['Fathers', 'Doctors', 'Mothers']] },
];
export const VENN_WHY: Record<string, string> = {
  nested: 'Each one lies wholly inside the next: circles one inside the other.',
  pairIn: 'The first two share nothing, and both belong to the third: two separate circles inside a big one.',
  overlapIn: 'Some of the first are also the second, and all of both belong to the third: two crossing circles inside a big one.',
  overlapSep: 'The first two have some members in common. The third shares nothing with them.',
  inSep: 'The first lies wholly inside the second. The third is separate.',
  allSep: 'The three have nothing in common: three separate circles.',
  allOverlap: 'Any two of them can have members in common, and so can all three: three circles that all cross.',
  inOverlap: 'All of the first belong to the second. The third shares some members with both.',
  bridge: 'The first and the third share nothing, but the middle one has members in common with each.',
};

/** Pointing to a photo. */
export const PHOTO: { q: string; a: string; why: string }[] = [
  { q: 'Pointing to a boy, Seema says, “He is the son of my father’s only son.” How is the boy related to Seema?', a: 'Nephew', why: 'Her father’s only son is her brother. His son is her nephew.' },
  { q: 'Pointing to a woman, Ramesh says, “She is the daughter of the only child of my grandmother.” How is the woman related to Ramesh?', a: 'Sister', why: 'The only child of his grandmother is his own parent. That parent’s daughter is his sister.' },
  { q: 'Pointing to a man, a woman says, “His mother is the only daughter of my mother.” How is the woman related to the man?', a: 'Mother', why: 'The only daughter of her mother is the woman herself. So she is the man’s mother.' },
  { q: 'Looking at a photo, Arun says, “She is the mother of my son’s father’s sister.” How is the woman related to Arun?', a: 'Mother', why: 'His son’s father is Arun himself. The mother of his sister is his own mother.' },
  { q: 'Pointing to a girl, Mohan says, “Her father is the only son of my father.” How is Mohan related to the girl?', a: 'Father', why: 'The only son of Mohan’s father is Mohan. So the girl is his daughter, and he is her father.' },
  { q: 'Pointing to a lady, Vijay says, “She is the sister of my father’s wife’s only son.” How is the lady related to Vijay?', a: 'Sister', why: 'His father’s wife is his mother, and her only son is Vijay. The lady is his sister.' },
  { q: 'Introducing a man, Rekha says, “He is the only son of my husband’s mother.” How is the man related to Rekha?', a: 'Husband', why: 'The only son of her husband’s mother is her husband himself.' },
  { q: 'Pointing to a photo, Amit says, “He is the father of my brother’s daughter’s only uncle on her father’s side.” How is the man related to Amit?', a: 'Father', why: 'His brother’s daughter’s only paternal uncle is Amit himself. So the man is Amit’s father.' },
  { q: 'Pointing to a boy, Kiran says to Meera, “He is the brother of my only sister’s mother’s daughter.” Kiran is a man. How is the boy related to Kiran?', a: 'Brother', why: 'His sister’s mother is his own mother. Her daughter is his sister, and that sister’s brother is Kiran’s brother.' },
  { q: 'A man says, “This girl is the wife of the grandson of my mother.” How is the man related to the girl, if he is an only child?', a: 'Father-in-law', why: 'He is an only child, so his mother’s grandson is his son. The girl is his son’s wife.' },
  { q: 'Pointing to a man, Sunita says, “He is the brother of the father of my brother.” How is the man related to Sunita?', a: 'Uncle', why: 'Her brother’s father is her own father. His brother is her uncle.' },
  { q: 'Looking at a photo, Deepa says, “She is the daughter of my mother’s father’s only daughter.” Deepa has one sister. Whose photo can it be, if it is not Deepa’s?', a: 'Sister', why: 'Her mother’s father’s only daughter is her mother. Her mother’s other daughter is Deepa’s sister.' },
];
