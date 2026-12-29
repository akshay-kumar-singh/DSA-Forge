// Sentences with one mistake each. One line:
//   part / part <wrong=right;bad;bad;bad> / part / part | the rule
// From each line the maker builds three kinds of question: find the wrong
// part, improve the bold words, or fill the blank.

export const SENTENCES: Record<string, string> = {
  'e-agreement': `
Each of the boys / <have=has;are;having;were> finished / his homework / before dinner. | “Each” is singular, so the verb is singular.
The quality of these mangoes / <are=is;were;have been;being> not good / enough for / the export market. | The subject is “quality”, not “mangoes”.
Neither the teacher / nor the students / <was=were;is;has been;being> present / in the hall yesterday. | With neither–nor the verb follows the nearer subject: “students”.
One of my friends / <live=lives;living;are living;have lived> in Jaipur / and works / in a bank. | The subject is “one”, so the verb is singular.
The captain, / along with his players, / <are=is;were;have been;being> leaving / for Mumbai tonight. | Words joined by “along with” do not change the subject. “Captain” is singular.
Ten kilometres / <are=is;were;are being;have been> a long distance / to walk / in this heat. | One distance, sum of money or length of time takes a singular verb.
Either you or your brother / <have=has;are;having;were> to pay / the fine / by Monday. | With either–or the verb follows the nearer subject: “your brother”.
Bread and butter / <are=is;were;have been;being> his / usual breakfast / on working days. | “Bread and butter” is one dish here, so it is singular.
The number of accidents / on this road / <have=has;are;were;having> gone up / this year. | “The number of” is singular. “A number of” is plural.
A number of students / <was=were;is;has been;being> waiting / outside the office / at nine o’clock. | “A number of” means many, so it is plural.
Everybody in the village / <know=knows;are knowing;have known;knowing> the old man / who sells tea / near the temple. | Everybody, somebody and nobody are singular.
The news about the floods / <were=was;are;have been;being> broadcast / on every channel / last night. | “News” ends in s but is singular.
It is I / who <is=am;are;be;has been> responsible / for the delay / in sending the file. | After “who” the verb agrees with the word before it: I am.
Many a soldier / <have=has;are;were;having> given / his life / for the country. | “Many a” takes a singular noun and a singular verb.
There <is=are;was;has been;being> several reasons / why the plan / did not work / last year. | The real subject is “several reasons”, which is plural.
My scissors / <is=are;was;has been;being> not sharp / enough to cut / this thick cloth. | Scissors, trousers and spectacles are plural.`,
  'e-tenses': `
I <am living=have been living;live;was living;lived> in this house / since 2015 / and I know / all my neighbours. | An action that began in the past and still goes on takes “have been” + -ing.
If it <will rain=rains;rained;would rain;had rained> tomorrow, / we shall / put off / the match. | In a real condition the if-part is in the present and the other part is in the future.
He <has gone=went;goes;had been going;was gone> to Delhi / last week / to attend / his cousin’s wedding. | A finished time such as “last week” takes the simple past.
By the time / we reached the station, / the train <has left=had left;leaves;is leaving;will leave> / from platform two. | Of two past actions, the earlier one takes “had”.
If I <am=were;will be;would be;have been> a bird, / I would fly / over the hills / to see you. | An unreal wish takes “were” with every subject.
She told me yesterday / that she <will come=would come;comes;has come;shall come> / to the office / the next day. | After a past verb, “will” becomes “would”.
He <is knowing=knows;is known;knowing;has been knowing> / the answer / but he / will not tell us. | Know, believe, own and like are not used in the -ing tense.
They <are playing=have been playing;play;were playing;played> cricket / since morning / and they / are still on the field. | “Since” with an action that still goes on takes “have been” + -ing.
I <did not see=have not seen;do not see;am not seeing;was not seeing> him / since he moved / to another city / in 2022. | “Since” joins the past to now, so use the present perfect.
If you had worked hard, / you <would pass=would have passed;will pass;pass;will have passed> / the examination / held last year. | “If … had” is followed by “would have”.
The teacher told us / that the earth <had moved=moves;is moving;has moved;move> / round the sun / once a year. | A fact that is always true stays in the simple present.
It is time / we <will leave=left;have left;had left;are leaving> / for the airport / to catch our flight. | After “it is time” + subject, the verb is in the past.
Wait here / until I <will come=come;came;would come;am coming> back / from the market / with the vegetables. | After until, when, before and after, the present is used for the future.
When I was young, / I <use to swim=used to swim;am used to swim;have swum;use to swimming> / in the river / every morning. | A past habit takes “used to”.
He talks / as if he <is being=were;be;will be;has been> / the owner / of the whole company. | “As if” for something unreal takes “were”.`,
  'e-nouns': `
The police found / two <luggages=pieces of luggage;piece of luggages;luggage;pieces of luggages> / near the gate / of the temple. | “Luggage” has no plural. Count it in pieces.
He gave me / <many advices=a lot of advice;an advice;many advice;several advices> / before I went / for the interview. | “Advice” cannot be counted, so it has no plural.
The <sceneries=scenery;sceneries’;scenerys;scenic> / of Kashmir / is loved / by all tourists. | “Scenery” has no plural.
This is the boy / <who=whose;whom;which;who’s> father / won the award / for bravery. | “Whose” shows that something belongs to a person.
The man / <whom=who;which;whose;whomever> came here yesterday / is my uncle / from Pune. | The man did the action, so use the subject form “who”.
Between you / and <I=me;mine;myself;my>, / the new manager / does not know the work. | A preposition such as “between” takes me, him, her, us, them.
He is / <a=an;ones;some;any> honest officer / and everyone / in the district trusts him. | “Honest” starts with a vowel sound because the h is silent.
She studies at / <an=a;these;those;many> university / that is known / for its law courses. | “University” starts with the sound “yu”, so it takes “a”.
<Ganga=The Ganga;A Ganga;An Ganga;One Ganga> / rises in the Himalayas / and falls into / the Bay of Bengal. | Names of rivers, seas and mountain ranges take “the”.
The boys hurt / <theirselves=themselves;themself;their selves;them self> / while playing / on the wet ground. | The correct form is “themselves”.
There is <a few=a little;few;many;several> milk / left in the jug, / so we can / make some tea. | “Little” goes with things we cannot count. “A little” means some.
He has <little=few;less;a little;much> friends / in this city / because he moved here / only last month. | Friends can be counted, so use “few”.
One must do / <his=one’s;your;its;ones> duty / without thinking / of the reward. | In exam grammar “one” is followed by “one’s”.
<My all=All my;My every;All mine;Mine all> friends / came to the station / to see me off / last evening. | “All” and “both” come before “my”, “his” or “the”.
The <cattles=cattle;cattle’s;cattel;cattles’> / were grazing / in the field / behind the school. | “Cattle” is already plural.
He bought / <many furnitures=some new furniture;a new furniture;new furnitures;many new furniture> / for his office / last month. | “Furniture” has no plural and takes no “a”.
Ravi’s house / is bigger than <my=mine;my’s;mines;mine’s> / and has / a small garden. | “Mine” stands alone. “My” needs a noun after it.`,
  'e-modifiers': `
This road / is <more wider=wider;widest;most wide;more widest> / than the one / near our school. | Do not use “more” with a word that already ends in -er.
He is / the <taller=tallest;most tall;more tall;most tallest> / of the four brothers / in the family. | For three or more, use the superlative.
She is senior / <than=to;from;over;of> me / by three years / in this office. | Senior, junior, superior and inferior take “to”.
He worked <hardly=hard;more hard;hardness;hardened> / all year / and passed / with good marks. | “Hard” means with effort. “Hardly” means almost not.
I could / <hard=hardly;harder;hardest;not hardly> hear / what the speaker / was saying. | “Hardly” means almost not. It already has a negative sense.
The train / arrived <lately=late;latest;lateness;latter> / last night / because of the fog. | “Late” means after the right time. “Lately” means in recent days.
Of the two sisters, / Meena is / the <tallest=taller;most tall;more taller;tall> / and the quieter. | For two, use the comparative with “the”.
This is / a <more unique=unique;most unique;uniquely;uniqueness> design / that no one / has seen before. | “Unique” means the only one, so it has no degrees.
Gold is / <more heavier=heavier;heaviest;most heavy;heavily> / than iron / and much softer. | Do not use “more” with an -er word.
No other river / in India / is as <longer=long;longest;more long;length> / as the Ganga. | “As … as” takes the plain form of the adjective.
She sings / very <sweet=sweetly;sweeter;sweetest;sweetness> / and dances well / at every school function. | A verb is described by an adverb: sings sweetly.
The soup / tastes <well=good;goodly;goodness;more good> / because you added / fresh herbs to it. | Taste, smell, look and feel are followed by an adjective.
He is <enough strong=strong enough;so strong;stronger enough;strongly enough> / to lift / this heavy box / without help. | “Enough” comes after the adjective.
This tea / is <enough hot=too hot;so hot;much hot;hotter> / for me / to drink now. | “Too … to” means more than one can manage.
The second half / was <more better=better;best;most better;gooder> / than the first half / of the film. | “Better” is already the comparative of “good”.
I prefer tea / <than=to;from;by;with> coffee / on cold mornings / in the hills. | “Prefer” takes “to”.`,
  'e-prepositions': `
He has been ill / <since=for;from;by;at> ten days / and cannot / come to work. | “For” goes with a length of time. “Since” goes with a starting point.
She is good / <in=at;on;to;of> mathematics / and wants / to be an engineer. | The fixed pair is “good at”.
She has been / suffering <with=from;by;of;for> fever / since Sunday / and is very weak. | The fixed pair is “suffer from”.
We discussed / <about the plan=the plan;on the plan;of the plan;for the plan> / for two hours / at the meeting. | “Discuss” takes no preposition.
The teacher was / angry <on=with;upon;in;by> me / for coming late / to the class. | We are angry with a person and angry at a thing.
He is married / <with=to;from;of;on> a doctor / who works / in Nagpur. | The fixed pair is “married to”.
He ordered / <for tea=tea;to tea;on tea;of tea> / and sat down / near the window. | “Order” takes no preposition when it means ask for something.
She insisted / <for=on;to;at;in> paying / the bill / herself. | The fixed pair is “insist on”.
He has no / confidence <on=in;at;for;to> himself / and fears / every test. | The fixed pair is “confidence in”.
The child / was afraid <from=of;by;with;at> the dog / that barked / at the gate. | The fixed pair is “afraid of”.
We reached / <to the station=the station;at the station;on the station;into the station> / just before / the train left. | “Reach” takes no preposition.
He is capable / <to do=of doing;for doing;in doing;to doing> / this work / without any help. | The fixed pattern is “capable of” + -ing.
The meeting / was put <of=off;out;up;in> till Friday / because the chairman / was ill. | “Put off” means move to a later time.
He <gave out=gave up;gave in;gave off;gave over to> smoking / after the doctor / warned him / about his lungs. | “Give up” means stop a habit.
They could not / <put up to=put up with;put off with;put on to;put in with> / the noise / of the factory. | “Put up with” means bear.
The match begins / <on=at;in;of;into> six o’clock / in the evening / on Sunday. | “At” goes with clock time, “on” with days, “in” with months and years.
I was born / <on=in;at;by;for> 1998 / in a small town / near Kanpur. | Years and months take “in”.`,
  'e-structure': `
Hardly had he / sat down / <than=when;then;that;until> the phone / began to ring. | “Hardly” and “scarcely” pair with “when”.
No sooner / did the bell ring / <when=than;then;as;but> the children / ran out. | “No sooner” pairs with “than”.
Although he was tired, / <but he=he;so he;and he;or he> / kept on working / till midnight. | “Although” already joins the two parts. Do not add “but”.
He is not only / a good singer / <and also=but also;and;so also;or also> / a fine painter. | “Not only” pairs with “but also”.
I look forward / to <meet=meeting;met;be met;have met> you / at the conference / next month. | “Look forward to” takes the -ing form.
She avoids / <to eat=eating;eat;to eating;ate> sweets / because the doctor / has told her to. | Avoid, enjoy, finish and mind take the -ing form.
<Being a rainy day=It being a rainy day;Being rainy day;It is a rainy day;It was a rainy day>, / we stayed / at home / and played chess. | “Being” alone would point to “we”. The day needs its own subject, “it”.
He likes / reading, painting / and <to swim=swimming;swim;swam;for swimming> / in the lake. | Items in a list take the same form.
Unless you <do not work=work;will work;would work;not work> hard, / you will not / pass / this test. | “Unless” already means “if not”.
You are / coming to / the party, / <isn’t it=aren’t you;are you;don’t you;won’t it>? | A question tag repeats the helping verb and the subject, with the opposite sign.
He asked me / <that why=why;that;why that;what> I was late / for the morning / class again. | A question word joins the parts by itself. Do not add “that”.
My mother made me / <to finish=finish;finishing;finished;to finishing> / my homework / before dinner. | “Make” and “let” take the verb without “to”.
The reason / for his absence / is <because=that;due;so;since> / he is ill. | “The reason is” takes “that”.
She would rather / <to walk=walk;walking;to walking;walks> than / wait an hour / for the bus. | “Would rather” takes the verb without “to”.
Neither my father / <or=nor;and;but;either> my mother / was at home / when you called. | “Neither” pairs with “nor”.
He is so weak / <as=that;than;then;because> he cannot / walk / without a stick. | “So” pairs with “that”.
Let us / go for / a walk, / <will we=shall we;do we;don’t we;are we>? | The tag for “let us” is “shall we”.
I saw him / <to cross=crossing;crossed;to crossing;crosses> the road / with his dog / this morning. | See, hear and watch take the -ing form or the plain verb.`,
};

/** Direct speech | right | four wrong | rule */
export const NARRATION = `
He said, “I am busy today.” | He said that he was busy that day. | He said that I was busy that day. ~ He said that he is busy today. ~ He told that he was busy that day. ~ He said that he had been busy today. | am → was, today → that day, I → he.
She said to me, “I have finished my work.” | She told me that she had finished her work. | She told me that she has finished her work. ~ She told me that I had finished my work. ~ She said me that she had finished her work. ~ She told to me that she finished her work. | “Said to” becomes “told”. “Have finished” becomes “had finished”.
The teacher said, “The sun rises in the east.” | The teacher said that the sun rises in the east. | The teacher said that the sun rose in the east. ~ The teacher said that the sun had risen in the east. ~ The teacher told that the sun is rising in the east. ~ The teacher asked if the sun rises in the east. | A fact that is always true does not change its tense.
Ravi said, “Where are you going?” | Ravi asked me where I was going. | Ravi asked me where was I going. ~ Ravi asked me that where I was going. ~ Ravi asked me where I am going. ~ Ravi told me where I was going. | After a question word the order is subject, then verb.
She said to him, “Do you like mangoes?” | She asked him if he liked mangoes. | She asked him that he liked mangoes. ~ She asked him if did he like mangoes. ~ She asked him if he likes mangoes. ~ She told him if he liked mangoes. | A yes-or-no question takes “if” or “whether”.
The doctor said to the patient, “Stop smoking.” | The doctor advised the patient to stop smoking. | The doctor advised the patient stop smoking. ~ The doctor said the patient that stop smoking. ~ The doctor advised the patient to stopping smoking. ~ The doctor asked the patient if he stopped smoking. | A command becomes “to” + verb after advised, ordered or told.
Mother said to me, “Do not play in the sun.” | Mother told me not to play in the sun. | Mother told me to not played in the sun. ~ Mother told me that do not play in the sun. ~ Mother told me did not play in the sun. ~ Mother asked me if I did not play in the sun. | “Do not” becomes “not to”.
He said, “I will call you tomorrow.” | He said that he would call me the next day. | He said that he will call me the next day. ~ He said that he would call me tomorrow. ~ He said that I would call him the next day. ~ He told that he would call you the next day. | will → would, tomorrow → the next day.
“What a beautiful garden it is!” she said. | She exclaimed that it was a very beautiful garden. | She exclaimed that what a beautiful garden it was. ~ She exclaimed that it is a very beautiful garden. ~ She asked if it was a beautiful garden. ~ She told what a beautiful garden is it. | An exclamation becomes “exclaimed that” with a plain sentence.
The boys said, “Hurrah! We have won the match.” | The boys exclaimed with joy that they had won the match. | The boys exclaimed with joy that they have won the match. ~ The boys exclaimed hurrah that we had won the match. ~ The boys said with joy that we have won the match. ~ The boys exclaimed with sorrow that they had won the match. | “Hurrah” becomes “exclaimed with joy”.
She said, “I bought this bag yesterday.” | She said that she had bought that bag the previous day. | She said that she bought this bag the previous day. ~ She said that she had bought that bag yesterday. ~ She said that I had bought that bag the previous day. ~ She said that she has bought that bag the previous day. | bought → had bought, this → that, yesterday → the previous day.
He said to me, “Please lend me your pen.” | He requested me to lend him my pen. | He requested me to lend me my pen. ~ He requested me that lend him my pen. ~ He requested to me to lend him your pen. ~ He requested me lending him my pen. | “Please” becomes “requested”. My and your change with the speaker.
The officer said to the men, “March forward.” | The officer ordered the men to march forward. | The officer ordered the men march forward. ~ The officer ordered to the men to march forward. ~ The officer ordered that the men marched forward. ~ The officer requested the men that march forward. | A command becomes “ordered” + person + “to” + verb.
She said, “I can solve this sum.” | She said that she could solve that sum. | She said that she can solve that sum. ~ She said that she could solve this sum. ~ She said that I could solve that sum. ~ She told that she could solve that sum. | can → could, this → that.
He said, “I must leave now.” | He said that he had to leave then. | He said that he has to leave then. ~ He said that he had to leave now. ~ He said that I had to leave then. ~ He told that he must leave now. | must → had to, now → then.
Asha said to Mohan, “Have you seen my book?” | Asha asked Mohan if he had seen her book. | Asha asked Mohan if he has seen her book. ~ Asha asked Mohan had he seen her book. ~ Asha asked Mohan if you had seen my book. ~ Asha asked Mohan that he had seen her book. | A yes-or-no question takes “if”. “Have seen” becomes “had seen”.
The old man said, “May you live long, my son!” | The old man blessed his son that he might live long. | The old man blessed his son that he may live long. ~ The old man told his son that you might live long. ~ The old man asked his son if he might live long. ~ The old man blessed his son that you might live long. | A good wish becomes “blessed” or “wished”, and “may” becomes “might”.
He says, “I like tea.” | He says that he likes tea. | He says that he liked tea. ~ He said that he likes tea. ~ He says that I like tea. ~ He told that he liked tea. | When the first verb is in the present, the tense inside does not change.
Reena said, “I was reading a novel.” | Reena said that she had been reading a novel. | Reena said that she has been reading a novel. ~ Reena said that she is reading a novel. ~ Reena said that I had been reading a novel. ~ Reena told that she had been read a novel. | “Was reading” becomes “had been reading”.
The guide said to us, “How did you come here?” | The guide asked us how we had come there. | The guide asked us how had we come there. ~ The guide asked us how we have come there. ~ The guide asked us that how we had come there. ~ The guide asked us how you had come here. | “Did come” becomes “had come”. here → there.
He said, “Let us go for a walk.” | He suggested that they should go for a walk. | He suggested that they shall go for a walk. ~ He suggested to they go for a walk. ~ He said that let them go for a walk. ~ He asked if they went for a walk. | A proposal with “let us” becomes “suggested that … should”.
“Alas! I have lost my purse,” said the woman. | The woman exclaimed with sorrow that she had lost her purse. | The woman exclaimed with sorrow that she has lost her purse. ~ The woman exclaimed with joy that she had lost her purse. ~ The woman exclaimed alas that I had lost my purse. ~ The woman said that alas she lost my purse. | “Alas” becomes “exclaimed with sorrow”.`;

/** Voice changes that follow their own rule */
export const VOICE = `
Close the door. | Let the door be closed. | The door is closed by you. ~ The door should closed. ~ Let the door closed. ~ Let be the door closed. | A command becomes “let” + object + “be” + third form.
Who wrote this letter? | By whom was this letter written? | By who was this letter written? ~ Who was this letter written? ~ By whom this letter was written? ~ By whom is this letter written? | “Who” becomes “by whom”, and the helping verb stays before the subject.
Do you speak Hindi? | Is Hindi spoken by you? | Do Hindi spoken by you? ~ Was Hindi spoken by you? ~ Is Hindi speaking by you? ~ Has Hindi spoken by you? | “Do … speak” is present simple, so the passive starts with “is”.
Please help the poor. | You are requested to help the poor. | You are ordered to help the poor. ~ You requested to help the poor. ~ The poor are helped by you. ~ You are requesting to help the poor. | “Please” becomes “you are requested to”.
Do not waste water. | Let water not be wasted. | Water is not wasted by you. ~ Let water be not waste. ~ Water has not been wasted. ~ Let not waste water. | A negative command becomes “let” + object + “not be” + third form.
Someone has stolen my bicycle. | My bicycle has been stolen. | My bicycle was stolen. ~ My bicycle had been stolen. ~ My bicycle has stolen. ~ My bicycle is being stolen. | “Has stolen” becomes “has been stolen”. “By someone” is left out.
People say that he is honest. | It is said that he is honest. | It was said that he is honest. ~ It says that he is honest. ~ He is saying to be honest. ~ It has been said by him that he is honest. | “People say that” becomes “it is said that”.
She gave me a gift. | I was given a gift by her. | I am given a gift by her. ~ I gave a gift to her. ~ I was gave a gift by her. ~ I had been given a gift by her. | With two objects the person can become the subject.
When did they build this bridge? | When was this bridge built by them? | When this bridge was built by them? ~ When is this bridge built by them? ~ When did this bridge built by them? ~ When had this bridge been built by them? | The question word stays first, then “was”.
You must follow the rules. | The rules must be followed by you. | The rules must followed by you. ~ The rules must have followed by you. ~ The rules were to follow by you. ~ The rules had to be followed by you. | Must, can, should and may take “be” + third form.
His conduct surprised me. | I was surprised at his conduct. | I am surprised at his conduct. ~ I was surprising at his conduct. ~ I had surprised his conduct. ~ I have been surprised at his conduct. | Surprise and shock take “at” in the passive.
The bucket contains milk. | Milk is contained in the bucket. | Milk is contained by the bucket. ~ Milk was contained in the bucket. ~ Milk contains in the bucket. ~ Milk is containing in the bucket. | “Contain” takes “in” in the passive.
We elected him chairman. | He was elected chairman by us. | Chairman was elected by us. ~ He is elected chairman by us. ~ He had elected chairman by us. ~ He has been elected chairman by us. | The person becomes the subject. “Chairman” stays where it is.
What are you writing? | What is being written by you? | What is written by you? ~ What was being written by you? ~ What are being written by you? ~ What has been written by you? | “Are writing” becomes “is being written”.`;

/** doer (sentence start) | many? | base, -s form, past, third form, -ing | object | many? */
export const VERBS = `
The gardener | | water, waters, watered, watered, watering | the plants | +
My mother | | cook, cooks, cooked, cooked, cooking | the food |
The workers | + | paint, paint, painted, painted, painting | the wall |
The clerk | | type, types, typed, typed, typing | the letters | +
The students | + | write, write, wrote, written, writing | the answers | +
The farmer | | grow, grows, grew, grown, growing | rice |
The police | + | catch, catch, caught, caught, catching | the thief |
The teacher | | teach, teaches, taught, taught, teaching | the lesson |
The boys | + | break, break, broke, broken, breaking | the windows | +
The company | | make, makes, made, made, making | these phones | +
The engineer | | draw, draws, drew, drawn, drawing | the plan |
The children | + | sing, sing, sang, sung, singing | the song |`;
