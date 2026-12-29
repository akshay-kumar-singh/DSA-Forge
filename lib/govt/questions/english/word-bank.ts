// Words: families of synonyms and antonyms, one-word substitutions, idioms,
// spellings and pairs that get mixed up.

/** same meaning | opposite meaning. No word stands in two families. */
export const FAMILIES: Record<'adj' | 'verb' | 'noun', string> = {
  adj: `
abundant, plentiful, copious | scarce, meagre
candid, frank, outspoken | evasive, guarded
diligent, industrious, hard-working | lazy, indolent
timid, cowardly, faint-hearted | bold, valiant
generous, liberal, open-handed | stingy, miserly
humble, modest, unassuming | arrogant, haughty
hostile, unfriendly, antagonistic | amicable, cordial
obsolete, outdated, antiquated | modern, current
transparent, clear, see-through | opaque, murky
trivial, petty, insignificant | important, momentous
fragile, brittle, delicate | sturdy, robust
sluggish, slow, lethargic | brisk, swift
genuine, authentic, real | fake, counterfeit
cautious, wary, careful | reckless, rash
rigid, stiff, inflexible | pliable, supple
temporary, fleeting, transient | permanent, lasting
barren, sterile, infertile | fertile, productive
loquacious, talkative, garrulous | taciturn, reticent
harmful, detrimental, injurious | beneficial, wholesome
voluntary, optional, by choice | compulsory, mandatory
gloomy, dismal, dreary | cheerful, bright
sceptical, doubtful, unconvinced | certain, sure
novice, inexperienced, raw | veteran, seasoned
prudent, sensible, judicious | foolish, unwise
ancient, age-old, primeval | recent, new-found
vague, unclear, hazy | precise, exact
serene, calm, tranquil | stormy, turbulent
obstinate, stubborn, headstrong | yielding, compliant
eminent, famous, renowned | obscure, unknown
lenient, merciful, indulgent | strict, stern
spontaneous, impulsive, unplanned | rehearsed, premeditated
feasible, practicable, workable | impossible, unachievable
lucid, easily understood, intelligible | confusing, baffling
enormous, huge, colossal | tiny, minute
impartial, unbiased, even-handed | prejudiced, partisan
innocent, blameless, guiltless | guilty, culpable`,
  verb: `
abandon, desert, forsake | keep, retain
abolish, scrap, do away with | establish, set up
accelerate, speed up, quicken | retard, slow down
admire, esteem, look up to | despise, scorn
admit, confess, acknowledge | deny, refute
aggravate, worsen, exacerbate | alleviate, soothe
amplify, enlarge, magnify | shrink, reduce
assemble, gather, congregate | disperse, scatter
compel, force, coerce | leave free, give a choice
conceal, hide, mask | reveal, expose
condemn, censure, denounce | praise, applaud
commence, begin, initiate | conclude, terminate
create, produce, generate | demolish, destroy
prohibit, forbid, ban | permit, allow
encourage, hearten, inspire | discourage, dishearten
surrender, submit, capitulate | resist, defy
flourish, thrive, prosper | wither, decline
unite, combine, merge | separate, split
adorn, decorate, embellish | disfigure, deface
hinder, obstruct, impede | assist, facilitate`,
  noun: `
adversity, misfortune, hardship | good fortune, prosperity
animosity, enmity, ill will | friendship, goodwill
brevity, conciseness, shortness | wordiness, verbosity
calamity, disaster, catastrophe | blessing, boon
courage, bravery, gallantry | cowardice, timidity
chaos, disorder, confusion | order, neatness
deceit, fraud, dishonesty | honesty, truthfulness
knowledge, learning, erudition | ignorance, illiteracy
peak, summit, zenith | base, nadir
sympathy, compassion, pity | cruelty, heartlessness
wealth, riches, affluence | poverty, penury
harmony, accord, concord | discord, conflict
freedom, liberty, independence | slavery, bondage
zeal, fervour, enthusiasm | apathy, indifference`,
};

export const ONE_WORD: Record<string, string> = {
  people: `
philanthropist = A person who gives money and help to others
misanthrope = A person who hates mankind
atheist = A person who does not believe in God
agnostic = A person who holds that nobody can know whether God exists
optimist = A person who looks at the bright side of things
pessimist = A person who looks at the dark side of things
polyglot = A person who speaks many languages
teetotaller = A person who never drinks alcohol
ambidextrous person = A person who can use both hands equally well
connoisseur = A person with expert judgement in matters of art or taste
hypochondriac = A person who is always worried about his own health
somnambulist = A person who walks in sleep
insomniac = A person who cannot sleep
stoic = A person who bears pain and pleasure without showing it
altruist = A person who cares for others before himself
egotist = A person who always talks about himself
introvert = A person who is more interested in his own thoughts than in company
bibliophile = A person who loves and collects books
mercenary = A soldier who fights for any side that pays
martyr = A person who dies for a noble cause
fugitive = A person who runs away from the law
orphan = A child whose parents are dead
glutton = A person who eats too much
bigamist = A person who has two wives or husbands at one time
spendthrift = A person who spends money wastefully`,
  jobs: `
cartographer = A person who draws maps
lexicographer = A person who writes dictionaries
numismatist = A person who studies or collects coins
philatelist = A person who collects stamps
ornithologist = A scientist who studies birds
entomologist = A scientist who studies insects
archaeologist = A person who studies the past by digging up remains
curator = A person in charge of a museum
choreographer = A person who arranges the steps of a dance
sculptor = A person who carves figures in stone or wood
cardiologist = A doctor who treats the heart
dermatologist = A doctor who treats the skin
paediatrician = A doctor who treats children
ophthalmologist = A doctor who treats the eyes
oncologist = A doctor who treats cancer
veterinarian = A doctor who treats animals`,
  places: `
aviary = A place where birds are kept
apiary = A place where bees are kept
aquarium = A tank or building where fish are kept
orchard = A piece of land where fruit trees grow
granary = A place where grain is stored
arsenal = A place where weapons are stored
hangar = A place where aeroplanes are kept
mint = A place where coins are made
mortuary = A place where dead bodies are kept for a time
cemetery = A place where the dead are buried
dormitory = A large room where many people sleep
kennel = A small house for a dog
sanatorium = A place where people recover from a long illness
archives = A place where public records are kept
abattoir = A place where animals are killed for meat
monastery = A place where monks live`,
  fears: `
hydrophobia = Fear of water
acrophobia = Fear of heights
claustrophobia = Fear of closed spaces
agoraphobia = Fear of open or public places
xenophobia = Fear or hatred of foreigners
nyctophobia = Fear of darkness
kleptomania = An urge to steal
pyromania = An urge to set things on fire
bibliomania = A craze for collecting books
megalomania = A craze for power and greatness`,
  rule: `
democracy = Rule by the people
autocracy = Rule by one person with full power
oligarchy = Rule by a small group
plutocracy = Rule by the rich
aristocracy = Rule by the nobles
theocracy = Rule by priests in the name of God
anarchy = Absence of any government
bureaucracy = Rule by officials
monarchy = Rule by a king or queen
gerontocracy = Rule by old people`,
  killing: `
homicide = Killing of a human being
patricide = Killing of one’s father
matricide = Killing of one’s mother
fratricide = Killing of one’s brother
sororicide = Killing of one’s sister
infanticide = Killing of a baby
regicide = Killing of a king
genocide = Killing of a whole race or community
suicide = Killing of oneself
uxoricide = Killing of one’s wife`,
  things: `
inaudible = That cannot be heard
invisible = That cannot be seen
illegible = That cannot be read
indelible = That cannot be rubbed out
inevitable = That cannot be avoided
incorrigible = That cannot be corrected
invincible = That cannot be conquered
inflammable = That catches fire easily
edible = That is fit to be eaten
potable = That is fit for drinking
portable = That can be carried easily
perishable = That goes bad quickly
infallible = That never makes a mistake
unanimous = Agreed to by everyone
anonymous = Without the name of the writer
posthumous = Published or given after death
contemporary = Living or happening in the same period
omnipresent = Present everywhere
omnipotent = Having all power
nocturnal = Active at night`,
  writing: `
autobiography = The story of a person’s life written by that person
biography = The story of a person’s life written by someone else
anthology = A collection of poems or stories by different writers
epitaph = Words written on a tomb
elegy = A sad poem about a dead person
manuscript = A book or paper written by hand
plagiarism = Copying another’s work and calling it one’s own
soliloquy = Speaking one’s thoughts aloud when alone on the stage
glossary = A list of difficult words with their meanings
obituary = A notice of a person’s death in a newspaper
eulogy = A speech in praise of a person
verdict = The decision of a jury or judge`,
};

export const IDIOMS = `
a piece of cake = something very easy
once in a blue moon = very rarely
to let the cat out of the bag = to reveal a secret
to beat about the bush = to avoid the main point
to burn the midnight oil = to study or work late into the night
to break the ice = to start talking and end the shyness
to bite the bullet = to face something unpleasant with courage
to add fuel to the fire = to make a bad situation worse
a bolt from the blue = a sudden shock
to turn over a new leaf = to change one’s ways for the better
to hit the nail on the head = to say exactly the right thing
to cry over spilt milk = to regret what cannot be undone
a white elephant = a costly thing of little use
a wolf in sheep’s clothing = a dangerous person who seems harmless
to smell a rat = to feel that something is wrong
to take the bull by the horns = to deal with a problem directly
to kill two birds with one stone = to get two results with one effort
to have an axe to grind = to have a selfish motive
at the eleventh hour = at the last moment
by hook or by crook = by fair means or foul
to pull someone’s leg = to joke with someone
to turn a deaf ear = to refuse to listen
to give a cold shoulder = to treat someone in an unfriendly way
to keep an eye on = to watch carefully
to have a sweet tooth = to like sugary food
to cost an arm and a leg = to be very expensive
to see eye to eye = to agree fully
to lose heart = to become discouraged
a red-letter day = an important and happy day
red tape = too many official rules that cause delay
to be in the red = to owe money to the bank
to give the green light = to allow something to start
to catch red-handed = to find someone in the act of doing wrong
in black and white = in writing
the black sheep = the person who brings shame to a family
the apple of one’s eye = a person who is loved very much
to be on cloud nine = to be extremely happy
to call it a day = to stop working for the day
to call a spade a spade = to speak plainly
to blow one’s own trumpet = to praise oneself
to throw in the towel = to accept defeat
to spill the beans = to give away hidden information
a storm in a teacup = a big fuss over a small matter
to burn one’s boats = to do something that leaves no way back
to build castles in the air = to have dreams that cannot come true
crocodile tears = false sorrow
the lion’s share = the largest part
to nip in the bud = to stop something at the very start
to get cold feet = to become too nervous to do something
to leave no stone unturned = to try every possible way
to make both ends meet = to manage with the money one earns
to play second fiddle = to take a less important role
to read between the lines = to find the hidden meaning
to be under the weather = to feel slightly ill
a hard nut to crack = a difficult problem or person
to sit on the fence = to avoid taking sides
to rest on one’s laurels = to stop trying after a success
an Achilles’ heel = a weak point in a strong person
to bury the hatchet = to end a quarrel
to eat humble pie = to apologise for one’s mistake
to face the music = to accept the results of one’s actions
to go against the grain = to be against one’s nature
in a nutshell = in very few words
to jump on the bandwagon = to join what is already popular
to keep one’s fingers crossed = to hope for good luck
to put the cart before the horse = to do things in the wrong order
a rule of thumb = a rough method based on practice
to show a clean pair of heels = to run away fast
the gift of the gab = the ability to speak well
to wash one’s dirty linen in public = to discuss private quarrels openly
tooth and nail = with all one’s strength
through thick and thin = in good times and bad
ups and downs = successes and failures
a fish out of water = a person in strange surroundings`;

/** right | three or four misspellings */
export const SPELLINGS = `
accommodation | accomodation, acommodation, accommadation, acomodation
necessary | neccessary, necessery, neccesary, necesary
occurrence | occurence, ocurrence, occurrance, ocurence
embarrassment | embarassment, embarrasment, embarasment, embbarassment
committee | comittee, commitee, committe, comitee
privilege | priviledge, privelege, privilige, previlege
separate | seperate, separete, seperete, sepparate
definitely | definately, definitly, definetely, definatly
receive | recieve, receeve, reiceve, receve
believe | beleive, belive, beleeve, bilieve
conscience | concience, consience, conscence, consciense
conscious | concious, consious, conscius, conscous
government | goverment, governmant, govermment, governement
environment | enviroment, enviornment, environmant, envirnoment
maintenance | maintainance, maintenence, maintanance, maintinance
questionnaire | questionaire, questionnair, questionairre, questionnarie
beginning | begining, beggining, begginning, beginining
independent | independant, indipendent, independint, indepandent
guarantee | gaurantee, garantee, guarrantee, guarentee
lieutenant | leiutenant, lieutenent, leutenant, lieutanant
pronunciation | pronounciation, pronunciacion, pronuncation, pronounsation
restaurant | restaurent, resturant, restraunt, restaraunt
rhythm | rythm, rhythem, rythem, rhytm
psychology | phsycology, psycology, psychalogy, pyschology
bureaucracy | beaurocracy, bureaucrasy, burocracy, buraucracy
entrepreneur | enterpreneur, entreprenur, entreprenuer, entrepeneur
millennium | millenium, milennium, milenium, millenniam
harassment | harrassment, harasment, harrasment, harassmant
disappear | dissapear, disapear, dissappear, disappeer
exaggerate | exagerate, exaggarate, exagarate, exegerate
grammar | grammer, gramar, gramer, grammor
knowledge | knowlege, knowledege, knowladge, nowledge
noticeable | noticable, notiseable, noticeble, notisable
perseverance | perseverence, preseverance, perserverance, persaverance
possession | posession, possesion, posesion, possesssion
recommend | recomend, reccommend, reccomend, recommand
schedule | shedule, scedule, schedual, schedulle
successful | succesful, successfull, sucessful, succesfull
surveillance | survaillance, surveilance, surveillence, survellance
tomorrow | tommorow, tommorrow, tomorow, tomorro
vacuum | vaccum, vacum, vaccuum, vacuumm
weird | wierd, weired, weerd, wiered
handkerchief | hankerchief, handkerchif, handkercheif, hankercheif
miscellaneous | miscelaneous, miscellanious, misellaneous, miscellaneus
parallel | paralel, parallal, parralel, paralell
February | Febuary, Februry, Feburary, Febraury
humorous | humourous, humerous, humourus, humorus
itinerary | itinerery, itinary, itinarary, itenerary
judicious | judiscious, judicous, juditious, judisious
supersede | supercede, superseed, supersead, superceed`;

/** First word goes in the first blank, second word in the second */
export const PAIRS = `
The ___ of our school says that honesty is a good ___. | principal, principle | “Principal” is the head of a school. “Principle” is a rule or belief.
Smoking will ___ your health, and the ___ may last for years. | affect, effect | “Affect” is the verb. “Effect” is the noun.
I would ___ you to sleep early. It is good ___. | advise, advice | “Advise” is the verb. “Advice” is the noun.
The army marched through the ___ and then ate a sweet ___. | desert, dessert | “Desert” is dry land. “Dessert” is the sweet dish.
He bought some ___ and wrote a letter in a ___ train. | stationery, stationary | “Stationery” is paper and pens. “Stationary” means not moving.
Do not ___ the money, and see that the bag is not ___. | lose, loose | “Lose” means fail to keep. “Loose” means not tight.
These shoes ___ my dress, and she paid me a nice ___ on them. | complement, compliment | To “complement” is to go well with. A “compliment” is praise.
We could not ___ the gift ___ the one with a torn box. | accept, except | “Accept” means take. “Except” means leaving out.
You need a driving ___ before the state can ___ you to drive a bus. | licence, license | In British spelling “licence” is the noun and “license” is the verb.
The dog wagged ___ tail because ___ dinner time. | its, it’s | “Its” shows belonging. “It’s” means “it is”.
The boys have left ___ bags over ___. | their, there | “Their” shows belonging. “There” is a place.
The king’s long ___ ended when heavy ___ washed the city away. | reign, rain | “Reign” is the rule of a king.
She sat ___ me, and ___ her there was only one other guest. | beside, besides | “Beside” means next to. “Besides” means in addition to.
He could hardly ___ after the run, for he was out of ___. | breathe, breath | “Breathe” is the verb. “Breath” is the noun.
A judge must be fair and ___, but he must never be ___ in the case. | disinterested, uninterested | “Disinterested” means fair. “Uninterested” means bored.
The city ___ hired a senior lawyer as its legal ___. | council, counsel | A “council” is a group that governs. “Counsel” is advice or a lawyer.
The cloth used in the sewing ___ was rough and ___. | course, coarse | “Coarse” means rough. A “course” is a plan of study.
The farmers ___ the seeds while the women ___ the torn sacks. | sow, sew | “Sow” means put seeds in the ground. “Sew” means stitch.
The ___ in the story teaches us to keep our ___ high in hard times. | moral, morale | A “moral” is a lesson. “Morale” is confidence and spirit.
Pay the bus ___ and you can reach the village ___ by noon. | fare, fair | “Fare” is the money for a journey. A “fair” is a mela.
The wound will ___ if you do not put weight on your ___. | heal, heel | “Heal” means get well. The “heel” is the back of the foot.
I would like a ___ of cake and a little ___ and quiet. | piece, peace | A “piece” is a part. “Peace” is calm.
He was too ___ after the illness to work for a whole ___. | weak, week | “Weak” means not strong. A “week” is seven days.`;

/** Families that come close to each other never share a question. */
export const CLOSE = `
obsolete ancient temporary novice
diligent sluggish accelerate
transparent vague lucid eminent candid sceptical
rigid obstinate lenient fragile
cautious prudent timid spontaneous candid sceptical
abundant enormous trivial eminent generous
impartial candid genuine innocent
hostile serene lenient harmful generous
humble timid loquacious candid
barren harmful feasible abundant
voluntary spontaneous
gloomy serene barren
abandon abolish surrender
abolish prohibit create commence
accelerate hinder encourage amplify flourish
hinder prohibit surrender compel accelerate
amplify aggravate flourish
assemble unite create
compel encourage
conceal admit
admire condemn encourage
surrender admit
adversity calamity wealth
animosity harmony sympathy deceit
chaos harmony calamity
courage zeal
to let the cat out of the bag, to spill the beans
to leave no stone unturned, tooth and nail, by hook or by crook
to lose heart, to get cold feet, to throw in the towel
to give a cold shoulder, to turn a deaf ear`;
