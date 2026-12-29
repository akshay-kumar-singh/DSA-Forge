// Statement questions, written by hand: conclusion, assumption, argument,
// course of action, cause and effect, and the critical-thinking block.

import { NAMES, type Ctx, type Draft, type Gen } from './draft';

type Kind = 'conclusion' | 'assumption' | 'argument' | 'action' | 'cause';
/** 0 only I · 1 only II · 2 both · 3 neither */
type Item = [Kind, string, string, string, 0 | 1 | 2 | 3, string];

const ASK: Record<Exclude<Kind, 'cause'>, [string, string[]]> = {
  conclusion: ['Which conclusion follows from the statement?', ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows', 'Either I or II follows']],
  assumption: ['Which assumption is taken for granted in the statement?', ['Only I', 'Only II', 'Both I and II', 'Neither I nor II', 'Either I or II']],
  argument: ['Which argument is strong?', ['Only I is strong', 'Only II is strong', 'Both I and II are strong', 'Neither I nor II is strong', 'Either I or II is strong']],
  action: ['Which course of action should be taken?', ['Only I', 'Only II', 'Both I and II', 'Neither I nor II', 'Either I or II']],
};
const CAUSE = ['I is the cause and II is its effect', 'II is the cause and I is its effect', 'Both are effects of one common cause', 'The two are not related', 'Both are effects of causes that are not related'];

const ITEMS: Item[] = [
  ['conclusion', 'All the shops in the market stay closed on Mondays. Today is Monday.', 'The shops in the market are closed today.', 'The market has very few buyers on Mondays.', 0, 'I follows directly. The statement gives no reason for the closing, so II is a guess.'],
  ['conclusion', 'Regular exercise keeps the heart healthy. Many office workers do not exercise.', 'All office workers have weak hearts.', 'Many office workers miss one thing that keeps the heart healthy.', 1, 'I says “all” and makes a claim the statement does not. II only restates the two facts together.'],
  ['conclusion', 'The new bridge has cut the travel time between the two towns from two hours to forty minutes.', 'Travel between the towns is faster than before.', 'The bridge was the costliest in the state.', 0, 'I is stated in other words. Cost is never mentioned.'],
  ['conclusion', 'Only students with 75% attendance can sit the exam. Ravi was allowed to sit the exam.', 'Ravi had at least 75% attendance.', 'Every student with 75% attendance sat the exam.', 0, '“Only” means attendance was needed, so I is certain. Being allowed is not the same as sitting the exam, so II is not.'],
  ['conclusion', 'Rainfall this year was 20% below normal, yet the harvest was the best in ten years.', 'Low rainfall always improves the harvest.', 'The harvest does not depend on rainfall alone.', 1, 'One year cannot prove “always”. But a good harvest in a dry year shows that something else also matters.'],
  ['conclusion', 'The company gives a bonus to every worker who completes ten years. Meena got the bonus.', 'Meena has completed ten years in the company.', 'The company may give the bonus for other reasons too.', 3, 'The statement does not say that only such workers get the bonus, so I is not certain. II is a guess as well.'],
  ['conclusion', 'Morning newspapers sell less every year, while more people read news on their phones.', 'The way people read news is changing.', 'Newspapers will stop within five years.', 0, 'I sums up both facts. II predicts a date that nothing supports.'],
  ['conclusion', 'No candidate below 21 was selected. Arif was selected.', 'Arif is not below 21.', 'All candidates above 21 were selected.', 0, 'I follows from “no candidate below 21”. Being 21 or more was needed but not said to be enough.'],
  ['conclusion', 'Of the 500 people who took the medicine, 480 recovered within a week.', 'The medicine cures everyone.', 'Most of the people who took the medicine recovered within a week.', 1, '480 of 500 is most, not everyone.'],
  ['conclusion', 'Water boils at a lower temperature on high mountains. Rice therefore takes longer to cook there.', 'Rice cooks more slowly in boiling water that is less hot.', 'People on high mountains do not eat rice.', 0, 'I is the link between the two sentences. II has nothing to do with them.'],
  ['conclusion', 'The library lends books to members only. Sara is not a member.', 'Sara cannot borrow a book from this library.', 'Sara does not like reading.', 0, 'I follows from “only”. Not being a member says nothing about her taste.'],

  ['assumption', '“Use our app to book your ticket and save time.” An advertisement.', 'People want to save time.', 'Everyone who travels has a smartphone.', 0, 'The advertisement works only if people value time. It does not need everyone to own a phone.'],
  ['assumption', '“Please switch off your phones before the film begins.” A notice in a cinema hall.', 'Some people in the hall carry phones.', 'Ringing phones disturb the others.', 2, 'The notice makes no sense unless people carry phones and the sound disturbs.'],
  ['assumption', 'The school decided to start classes at 7 am in summer to avoid the heat.', 'It is cooler in the early morning.', 'Students like to wake up early.', 0, 'The plan depends on cooler mornings. What students like is not considered.'],
  ['assumption', '“Buy our water filter and keep your family healthy.” An advertisement.', 'Unclean water can make people ill.', 'No other company makes water filters.', 0, 'The link between the filter and health rests on I. Nothing is said about others.'],
  ['assumption', 'The government cut the tax on electric cars so that more people buy them.', 'Price affects what people buy.', 'Electric cars never need repair.', 0, 'A tax cut can raise sales only if price matters.'],
  ['assumption', 'A teacher told the class: “Solve last year’s papers before the exam.”', 'Last year’s papers help in preparing for the exam.', 'The same questions will be asked again.', 0, 'The advice needs only that the papers are useful, not that they repeat.'],
  ['assumption', '“Beware of dogs.” A board on a gate.', 'People who come to the gate can read the board.', 'The dogs may harm strangers.', 2, 'Without both, the board would be of no use.'],
  ['assumption', 'The bus company added ten buses to the route because the buses were too crowded.', 'More buses will reduce the crowd.', 'Passengers on this route will be fewer next year.', 0, 'The step is taken in the belief that I is true. II would make it needless.'],
  ['assumption', '“Send your application by speed post only.” An advertisement for a job.', 'Applications by speed post will reach the office.', 'People who apply can afford speed post.', 2, 'The company expects both: that the post arrives and that people can use it.'],
  ['assumption', 'Ramesh took an umbrella when he saw dark clouds.', 'It may rain.', 'His office is far away.', 0, 'Dark clouds made him expect rain. The distance plays no part.'],

  ['argument', 'Should every school teach swimming?', 'Yes. It is a skill that can save lives.', 'No. Some students may not like it.', 0, 'Saving lives is a weighty reason. Dislike by some is a small one, true of any subject.'],
  ['argument', 'Should plastic bags be banned?', 'Yes. They stay in the soil for hundreds of years and block drains.', 'No. People have always used them.', 0, 'I gives real harm. “Always done” is never a strong argument.'],
  ['argument', 'Should voting be made compulsory in India?', 'Yes. A government chosen by more voters speaks for more people.', 'No. The right to vote also includes the choice not to vote.', 2, 'Each deals with the heart of the matter: representation on one side and liberty on the other.'],
  ['argument', 'Should exams be held only online?', 'No. Many places still have no steady electricity or internet.', 'Yes. Other countries do it.', 0, 'I names a real obstacle. Copying others is not a reason by itself.'],
  ['argument', 'Should the working week be cut to four days?', 'Yes. Everybody loves holidays.', 'No. The moon has no effect on work.', 3, 'I is only about liking. II has no link with the question.'],
  ['argument', 'Should large dams be built?', 'Yes. They give water for fields and electricity.', 'No. They can force thousands of families to leave their homes.', 2, 'Both are direct and important effects of large dams.'],
  ['argument', 'Should there be a ban on advertisements in children’s programmes?', 'Yes. Young children cannot easily tell an advertisement from the programme.', 'No. Advertisements have nice songs.', 0, 'I is about real harm to children. II is trivial.'],
  ['argument', 'Should all court cases be heard on holidays too?', 'Yes. Then lawyers will be tired.', 'No. Judges and lawyers need time to read and prepare cases.', 1, 'I does not even support its side. II gives a practical reason.'],

  ['action', 'Many people in a village have fallen ill after drinking water from the same well.', 'The well should be closed until its water is tested.', 'The sick should be treated at once.', 2, 'One step stops the cause and the other helps the sick. Both are practical.'],
  ['action', 'Traffic jams near the school are common at closing time.', 'The school should be shut down.', 'Traffic police should be posted there at closing time.', 1, 'Closing a school is out of proportion. Police at the right time solve the problem.'],
  ['action', 'A large number of students failed in mathematics this year.', 'Mathematics should be removed from the syllabus.', 'Extra classes should be held for weak students.', 1, 'Removing the subject avoids the problem. Extra classes deal with it.'],
  ['action', 'The river is likely to cross the danger mark in two days.', 'People in low areas should be told and moved to safe places.', 'Food and medicines should be stored for the affected people.', 2, 'Both prepare for a danger that is near.'],
  ['action', 'Several people were cheated by calls that asked for their bank passwords.', 'All telephone banking should be stopped for ever.', 'Banks should warn customers never to share passwords.', 1, 'Stopping the service punishes everyone. A warning goes to the root.'],
  ['action', 'The number of leopards entering the town has gone up because their forest is shrinking.', 'All leopards should be killed.', 'The forest should be protected and planted again.', 1, 'Killing is extreme and against the law. II removes the cause.'],
  ['action', 'One mistake was found in the answer key of an exam.', 'The whole exam should be cancelled.', 'The answer key should be corrected and marks counted again.', 1, 'One error can be corrected. Cancelling the exam is too much.'],
  ['action', 'Many road accidents happen on a dark stretch of the highway.', 'Street lights should be put up on that stretch.', 'Warning signs should be placed before it.', 2, 'Both are cheap, direct and possible.'],
  ['action', 'Power cuts are frequent in summer because of high demand.', 'People should be asked to save power at peak hours.', 'The supply of power should be increased.', 2, 'One lowers the demand and the other raises the supply.'],
  ['action', 'A passenger complained that the food on one train was stale.', 'Food should not be served on any train.', 'The complaint should be looked into and the caterer checked.', 1, 'One complaint calls for an inquiry, not a ban everywhere.'],

  ['cause', '', 'It rained heavily in the hills for three days.', 'The river in the plains rose above the danger mark.', 0, 'Water from the hills reaches the plains later, so the rain came first.'],
  ['cause', '', 'The price of onions doubled in the city.', 'The onion crop was destroyed by unseasonal rain.', 1, 'A smaller supply pushes the price up, so II came first.'],
  ['cause', '', 'Schools in the town were closed for two days.', 'Trains to the town were cancelled for two days.', 2, 'Neither closes the other. Something like a storm or a flood explains both.'],
  ['cause', '', 'The bank raised the rate on deposits.', 'The city museum opened a new gallery.', 3, 'There is no link between the two.'],
  ['cause', '', 'The government cut the tax on cooking gas.', 'The price of a gas cylinder fell.', 0, 'A lower tax brings the price down.'],
  ['cause', '', 'Attendance in the office was very low on Monday.', 'Bus and taxi drivers were on strike on Monday.', 1, 'People could not reach the office because of the strike.'],
  ['cause', '', 'Sales of umbrellas went up this month.', 'Many low-lying streets were under water this month.', 2, 'Heavy rain explains both.'],
  ['cause', '', 'A new factory opened near the town.', 'Many new houses are being built and rented near the town.', 0, 'Workers of the factory need homes, so the demand for houses rose.'],
];

const statement = (kind: Kind): Gen => c => {
  const [, s, i, ii, a, why] = c.r.pick(ITEMS.filter(x => x[0] === kind));
  const [q, opts] = kind === 'cause' ? ['How are these two events related?', CAUSE] : ASK[kind];
  return { text: q, lines: [...(s ? [`Statement: ${s}`] : []), `I. ${i}`, `II. ${ii}`], right: opts[a], wrong: [], fixed: opts.slice(0, c.options), why };
};

interface Judge { q: string; a: string; wrong: string[]; why: string }
const JUDGE: Judge[] = [
  { q: 'A town put up speed cameras, and accidents fell by 30% in a year. Officials say the cameras caused the fall. Which fact weakens this claim most?', a: 'In the same year a new bypass took most trucks away from the town.', wrong: ['The cameras were made in another state.', 'Some drivers do not like the cameras.', 'Speeding fines are paid online.', 'The cameras work at night too.'], why: 'Another change in the same year could explain the fall. That is the usual way to weaken a cause.' },
  { q: 'A company says its workers do more when they work from home. Which fact strengthens this most?', a: 'The same workers finished 15% more tasks at home than in the office over six months.', wrong: ['Many workers like to work from home.', 'The office rent has gone up.', 'Other companies allow it too.', 'Workers save time on travel, but use it to rest.'], why: 'It compares the same people in both places and measures the output directly.' },
  { q: '“Students who eat breakfast score higher, so breakfast raises marks.” What does this argument take for granted?', a: 'Nothing else, such as family income, explains both the breakfast and the marks.', wrong: ['All students like breakfast.', 'Schools should serve breakfast free.', 'Marks are the only sign of learning.', 'Students who skip breakfast always fail.'], why: 'To go from “together” to “because”, a common cause must be ruled out.' },
  { q: 'A doctor says walking 30 minutes a day lowers blood pressure. Which finding supports the doctor most?', a: 'Two similar groups were followed for a year, and pressure fell only in the group that walked.', wrong: ['Walking is free.', 'Many patients say they feel fresh after a walk.', 'Some people with high pressure also walk.', 'Doctors walk a lot in hospitals.'], why: 'Similar groups with one difference make the best test.' },
  { q: 'A newspaper asked its own readers and found that 90% read newspapers daily. It says most people in the state do so. What is the flaw?', a: 'The people asked are not like the rest of the state.', wrong: ['The number 90 is too large to be true.', 'People should read more books.', 'The survey did not ask about television.', 'The paper is printed every day.'], why: 'Readers of a newspaper are bound to read newspapers. The sample is one-sided.' },
  { q: 'A state wants to raise the number of girls in college by giving them free bicycles. Which fact makes the plan more likely to work?', a: 'Most girls who left studies said the college was too far to reach.', wrong: ['Bicycles can be made cheaply in the state.', 'Boys also want bicycles.', 'The number of colleges has not changed.', 'Many girls like cycling as a sport.'], why: 'The plan works only if distance is the real obstacle.' },
  { q: 'Rohan says: “I got a cold after eating ice cream. So ice cream causes colds.” Which mistake is this?', a: 'He takes one thing that came before another to be its cause.', wrong: ['He repeats the question as the answer.', 'He attacks a person in place of the point.', 'He gives only two choices when there are more.', 'He trusts an expert too much.'], why: 'Coming earlier is not the same as causing.' },
  { q: 'A shop claims: “Prices cut by 20%, so everyone is saving money.” Which fact hurts the claim most?', a: 'The shop had raised its prices by 30% a week before.', wrong: ['Other shops sell the same goods.', 'The shop opens at ten.', 'Some buyers pay by card.', 'The offer ends on Sunday.'], why: '1.30 × 0.80 = 1.04. After both changes the price is 4% higher than at first.' },

  { q: 'A colleague in your team has missed two deadlines and looks upset. What is the best first step?', a: 'Speak to the colleague alone and ask if something is wrong', wrong: ['Complain to the manager at once', 'Point out the delay in front of the team', 'Do the colleague’s work without a word', 'Ignore it until the next deadline'], why: 'Find the reason first, in private. It respects the person and helps the work.' },
  { q: 'Your senior criticises your report in front of others. Some points are right. What shows the most emotional maturity?', a: 'Stay calm, note the points and correct the report', wrong: ['Argue back at once to defend yourself', 'Leave the room to show that you are hurt', 'Tell others later that the senior is unfair', 'Stop writing reports'], why: 'It separates the useful points from the way they were said.' },
  { q: 'Which of these is empathy?', a: 'Understanding how another person feels from that person’s side', wrong: ['Feeling sorry for someone from a distance', 'Agreeing with everything a person says', 'Solving a person’s problem quickly', 'Hiding your own feelings'], why: 'Feeling sorry is sympathy. Empathy is seeing it from the inside.' },
  { q: 'You find a purse with money and an identity card in a train. What should you do?', a: 'Hand it to the railway police with the identity card', wrong: ['Keep it until someone asks', 'Leave it on the seat', 'Give the money to a beggar', 'Take only the identity card'], why: 'It is the surest way for the owner to get everything back.' },
  { q: 'Two members of your group disagree loudly over the plan. As the leader, what do you do first?', a: 'Let each one explain the point while the other listens', wrong: ['Pick the plan of the older member', 'Drop both plans and use your own', 'Ask one of them to leave the group', 'End the meeting without a decision'], why: 'A fair hearing cools the quarrel and brings out the better idea.' },
  { q: 'Being aware of your own feelings and their effect on others is called', a: 'Self-awareness', wrong: ['Self-control', 'Motivation', 'Social skill', 'Sympathy'], why: 'It is the first of the five parts in Goleman’s model: self-awareness, self-regulation, motivation, empathy and social skills.' },
];

/** Which copy is exactly the same? The wrong ones differ in one small place. */
const matching = (c: Ctx): Draft => {
  const { r } = c;
  const digits = (k: number) => Array.from({ length: k }, () => r.int(1, 9)).join('');
  const kind = r.int(0, 2);
  const right = kind === 0
    ? `${r.pick(NAMES)} ${r.pick(['Verma', 'Khan', 'Das', 'Joseph', 'Mishra', 'Rao'])}, House No. ${digits(3)}/${r.pick(['A', 'B', 'C', 'D'])}, ${r.pick(['Shivaji Nagar', 'Gandhi Chowk', 'Lake Road', 'Civil Lines', 'Station Road'])}, ${r.pick(['Patna', 'Pune', 'Kochi', 'Indore', 'Guwahati'])} – ${digits(6)}`
    : kind === 1 ? `${r.pick(['BR', 'DL', 'UP', 'MH', 'KA', 'WB'])}${digits(2)}/${digits(4)}/${r.pick(['XK', 'QZ', 'RT', 'MN', 'PV'])}/${digits(5)}`
      : `${String(r.int(1, 28)).padStart(2, '0')}/${String(r.int(1, 12)).padStart(2, '0')}/${r.int(1990, 2008)}, ${r.pick(['Patna', 'Ranchi', 'Kolkata', 'Bhopal'])}, Roll No. ${digits(8)}`;
  const wrong = new Set<string>();
  const spots = [...right].map((ch, i) => (/[0-9]/.test(ch) ? i : -1)).filter(i => i >= 0);
  while (wrong.size < 5) {
    const x = [...right], i = r.pick(spots), next = spots[spots.indexOf(i) + 1];
    if (r.chance(0.5) && next === i + 1 && x[i] !== x[next]) [x[i], x[next]] = [x[next], x[i]]; else x[i] = String((Number(x[i]) + r.int(1, 8)) % 9 + 1);
    if (x.join('') !== right) wrong.add(x.join(''));
  }
  return { text: `Which option is exactly the same as this?\n**${right}**`, right, wrong: [...wrong], why: 'Compare in blocks of two or three characters, not the whole line at once. Every wrong option differs in the digits.' };
};
const judge = (part: Judge[]): Gen => c => { const x = c.r.pick(part); return { text: x.q, right: x.a, wrong: c.r.shuffle(x.wrong), why: x.why }; };

export const STATEMENTS: Record<string, Gen[]> = {
  'r-statements': [statement('conclusion'), statement('assumption'), statement('argument'), statement('action'), statement('cause')],
  'r-critical': [judge(JUDGE.slice(0, 8)), judge(JUDGE.slice(8)), matching],
};
