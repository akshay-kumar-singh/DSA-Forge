// Short notes for maths. See read.ts for the format.
export const MATHS = `
# m-numbers
- **Kinds:** natural 1, 2, 3 …; whole 0, 1, 2 …; integers …, −1, 0, 1 …; rational = can be written p/q; irrational = cannot (√2, π).
- 1 is neither prime nor composite. 2 is the only even prime. There are **25 primes below 100**.
- **Divisible by 3 or 9:** the digit sum is. **By 4:** the last two digits are. **By 8:** the last three digits are.
- **By 11:** sum of digits in odd places − sum in even places is 0 or a multiple of 11.
- **By 7 and 13:** six equal digits in a row (such as 555555) divide by 3, 7, 11, 13 and 37.
- Sum of first n numbers = n(n + 1)/2. Sum of first n odd numbers = n². Sum of first n even numbers = n(n + 1).
- Sum of squares = n(n + 1)(2n + 1)/6. Sum of cubes = [n(n + 1)/2]².
- 0.777… = 7/9. 0.1666… = (16 − 1)/90 = 1/6. One 9 for each repeating digit, one 0 for each digit that does not repeat.
A A missing digit that makes a number divisible by 11, 72 or 88, a repeating decimal as a fraction, or the sum of a run of numbers.
Q Find the digit x if 57x4 is divisible by 9.
= The digit sum is 5 + 7 + x + 4 = 16 + x.
= The next multiple of 9 after 16 is 18.
= So x = **2**.
# m-remainders
- Unit digits of powers repeat **every 4 steps**. Divide the power by 4 and use the remainder (use 4 when it is 0).
- 0, 1, 5 and 6 keep their unit digit for every power.
- The remainder of a product = the product of the remainders. A negative remainder such as −1 saves work.
- (a − 1) on division by a leaves −1. So (a − 1) to an even power leaves 1, and to an odd power leaves a − 1.
- If N = aᵖ × bᵠ × cʳ (a, b, c prime), the **number of factors** = (p + 1)(q + 1)(r + 1).
- **Zeros at the end of n!** = n/5 + n/25 + n/125 …, whole parts only.
- aⁿ − bⁿ is always divisible by a − b. When n is even it is divisible by a + b too.
A Unit digit of a big power, remainder of a product, factors of a number, and zeros in a factorial. CSAT asks harder ones.
Q What is the remainder when 7¹⁰⁰ is divided by 8?
= 7 leaves −1 when divided by 8.
= So 7¹⁰⁰ leaves (−1)¹⁰⁰.
= The power is even, so the remainder is **1**.
# m-hcf-lcm
- **HCF:** common primes with the smallest powers. **LCM:** all primes with the largest powers.
- For two numbers: HCF × LCM = product of the numbers.
- HCF of fractions = HCF of tops ÷ LCM of bottoms. LCM of fractions = LCM of tops ÷ HCF of bottoms.
- **Largest** size, tape or tile that measures all: use HCF. **Next time together** (bells, lights, runners): use LCM.
- Same remainder r with a, b and c: the number is LCM × k + r.
- Divisor − remainder is the same each time: the number is LCM × k − that gap.
- The greatest number that divides a, b and c with the same remainder = HCF of their differences.
A Bells that ring together, the largest tile for a floor, and the least number that leaves a given remainder.
Q Find the least number that leaves remainder 3 when divided by 8, 12 and 15.
= LCM of 8, 12 and 15 = 120.
= Add the remainder: 120 + 3 = **123**.
# m-simplify
- Order: **B**rackets, **O**f, **D**ivision, **M**ultiplication, **A**ddition, **S**ubtraction. Division and multiplication go left to right.
- Learn squares up to 30, cubes up to 15, and tables up to 20.
- **Fractions as per cent:** 1/3 = 33⅓%, 1/6 = 16⅔%, 1/7 = 14 2/7%, 1/8 = 12½%, 1/9 = 11 1/9%, 1/11 = 9 1/11%.
- a² − b² = (a + b)(a − b). So 53² − 47² = 100 × 6 = 600.
- x% of y = y% of x. So 16% of 25 = 25% of 16 = 4.
- For **approximate** questions, round each number to the nearest easy value first, then work.
- A square never ends in 2, 3, 7 or 8, nor in an odd number of zeros.
A Bank Prelims gives 5 to 10 of these, and they are the fastest marks in the paper. SSC mixes them with fractions.
Q What is 18% of 350 + 12½% of 480?
= 18% of 350 = 18 × 3.5 = 63.
= 12½% = 1/8, so 480 ÷ 8 = 60.
= Total = **123**.
# m-surds
- aᵐ × aⁿ = aᵐ⁺ⁿ. aᵐ ÷ aⁿ = aᵐ⁻ⁿ. (aᵐ)ⁿ = aᵐⁿ. a⁰ = 1. a⁻ⁿ = 1/aⁿ.
- The nth root of a = a to the power 1/n.
- **To clear a root below:** 1/(√a + √b) = (√a − √b)/(a − b).
- **To compare surds:** make the root the same with the LCM of the orders. √2 and ∛3 become ⁶√8 and ⁶√9.
- √(a + b + 2√(ab)) = √a + √b. So √(7 + 2√10) = √5 + √2.
- √(x + √(x + √(x + …))): find two numbers in a row whose product is x. The answer is the larger. With minus signs it is the smaller.
- √(x√(x√(x …))) without end = x.
A Simplifying a power, picking the largest surd, and a root inside a root.
Q Find √(12 + √(12 + √(12 + …))).
= 12 = 3 × 4, two numbers in a row.
= The sign is plus, so take the larger: **4**.
# m-percent
- x% of y = xy/100. “x is what per cent of y” = x/y × 100.
- Per cent change = change ÷ **old** value × 100.
- **Two changes** of a% and b%: a + b + ab/100. A fall is negative.
- Up x% then down x% is always a **loss of x²/100 %**.
- Price up by x%, spending the same: use less by 100x/(100 + x) %. Price up 25%, use 20% less.
- A is x% more than B: B is 100x/(100 + x) % less than A.
- **Population** after n years = P(1 + r/100)ⁿ.
- **Elections:** winner’s % − loser’s % = the winning margin as a % of valid votes.
A Votes, marks needed to pass, price against use, and population growth. The same idea returns in profit, interest and DI.
Q A candidate got 30% marks and failed by 15. Another got 40% and had 35 more than the pass mark. Find the full marks.
= The gap in per cent is 40 − 30 = 10%.
= The gap in marks is 15 + 35 = 50.
= 10% = 50, so the full marks are **500**.
# m-ratio
- a : b = 2 : 3 and b : c = 4 : 5. Make b the same: 8 : 12 and 12 : 15, so a : b : c = 8 : 12 : 15.
- Ratio a : b of a total T: the shares are aT/(a + b) and bT/(a + b).
- **Mean proportional** of a and b = √(ab). **Third** of a, b = b²/a. **Fourth** of a, b, c = bc/a.
- If a/b = c/d, then (a + b)/(a − b) = (c + d)/(c − d).
- **Coins:** number × value gives the money. Turn the number ratio into a value ratio first.
- **Income and spending:** income − spending = saving. Write incomes as 5x, 4x and spending as 3y, 2y, and solve.
A Dividing money, coins in a bag, and incomes with savings.
Q ₹5,200 is divided among A, B and C in the ratio 2 : 3 : 8. How much more does C get than A?
= Total parts = 13. One part = 5200 ÷ 13 = 400.
= C − A = 8 − 2 = 6 parts = **₹2,400**.
# m-ages
- **Partnership:** profit is shared in the ratio of capital × time.
- A **working partner** gets a salary or a share first. The rest is divided by capital × time.
- **Ages:** the difference between two ages never changes.
- Write the ages now as 3x and 4x. Go back or ahead by adding or taking away the same years from each.
- Ratio then and ratio now: make the difference of the two parts equal, and the extra parts give the years.
A Shares of partners who join late, and ages some years ago or later.
Q The ages of A and B are in the ratio 4 : 5. After 6 years the ratio will be 5 : 6. How old is A now?
= The difference is 1 part in both ratios, so the parts can be compared.
= A goes from 4 parts to 5 parts in 6 years. One part = 6.
= A is 4 × 6 = **24** years old.
# m-average
- Average = total ÷ number. So **total = average × number**: work with totals.
- Each number up by k: the average goes up by k. The same holds for × and ÷.
- **New member:** his value = new average × new number − old total. Quick way: new average + old number × rise.
- **Someone replaced:** new person = old person + number × rise.
- **Wrong entry:** new average = old average + (right − wrong)/number.
- Average of numbers in an even gap = (first + last)/2.
- Average speed is not the average of speeds. Use total distance ÷ total time.
A A person joins or leaves, a number copied wrongly, and a batsman’s last innings.
Q The average age of 24 students is 14. With the teacher it becomes 15. How old is the teacher?
= Each of the 24 students gains 1 year: 24 × 1 = 24.
= The teacher’s age = 15 + 24 = **39**.
# m-profit
- Profit % and loss % are on the **cost price**. Discount % is on the **marked price**.
- SP = CP × (100 + profit %)/100. SP = MP × (100 − discount %)/100.
- So MP/CP = (100 + profit %)/(100 − discount %).
- **Two discounts** a% and b% = a + b − ab/100 as one discount.
- **Buy x get y free:** discount = y/(x + y) × 100.
- **Dishonest dealer** who sells at cost price with a short weight: profit % = (true − given)/given × 100.
- CP of x things = SP of y things: profit % = (x − y)/y × 100.
- Two things sold at the same price, one at x% profit and one at x% loss: always a loss of x²/100 %.
A Marked price with discount and profit together is the usual one. Short weights and “buy 4 get 1” come next.
Q A trader marks goods 40% above cost and gives 25% off. Find his profit per cent.
= Let the cost be 100. Marked price = 140.
= Selling price = 75% of 140 = 105.
= Profit = **5%**.
# m-si
- **SI = P × R × T/100.** Amount = P + SI.
- The interest is the same every year. So amount after 5 years − amount after 3 years = interest for 2 years.
- Money becomes **n times** in T years: R × T = 100(n − 1).
- If it doubles in 8 years, it triples in 16 years.
- Different rates for different years: add (rate × years) and use the sum.
- Rate up by x% for T years: extra interest = P × x × T/100.
A Money that doubles, amounts after two different times, and a sum lent in parts at different rates.
Q A sum becomes ₹6,200 in 2 years and ₹6,800 in 4 years at simple interest. Find the sum.
= Interest for 2 years = 6800 − 6200 = 600.
= Sum = 6200 − 600 = **₹5,600**.
# m-ci
- **Amount = P(1 + R/100)ᵀ.** Half-yearly: use R/2 and 2T. Quarterly: R/4 and 4T.
- For 2 years the CI rate is R + R + R²/100. At 10% it is 21%. At 20% it is 44%.
- For 3 years: 10% gives 33.1%, 20% gives 72.8%, 5% gives 15.7625%.
- **CI − SI for 2 years = P(R/100)².**
- **CI − SI for 3 years = P(R/100)² × (3 + R/100).**
- Amount in one year ÷ amount in the year before = 1 + R/100.
- If money becomes n times in T years, it becomes n² times in 2T years.
- **Value that falls:** P(1 − R/100)ᵀ.
A The difference between CI and SI for 2 years is asked most. Half-yearly interest and equal instalments follow.
Q The difference between CI and SI on a sum for 2 years at 8% is ₹32. Find the sum.
= P × (8/100)² = 32.
= P × 0.0064 = 32.
= P = **₹5,000**.
# m-mixture
- **Alligation:** cheap : dear = (dear − mean) : (mean − cheap).
- It works for prices, per cents, speeds, profits and averages, whenever two groups are mixed.
- **Taking out and replacing** n times: pure left = total × (1 − taken/total)ⁿ.
- When water is added, the milk stays the same. Use the milk to find the new total.
- Profit by mixing free water and selling at cost price = water/milk × 100.
A Two kinds of rice mixed to get a price, and milk replaced by water two or three times.
Q In what ratio must rice at ₹40 a kg be mixed with rice at ₹55 a kg to get a mixture at ₹45 a kg?
= Dear − mean = 55 − 45 = 10.
= Mean − cheap = 45 − 40 = 5.
= Ratio of cheap to dear = 10 : 5 = **2 : 1**.
# m-work
- **LCM method:** take the work as the LCM of the days. Work ÷ days = units a day for each person.
- A in x days and B in y days: together xy/(x + y) days.
- Efficiency and time are inverse. Twice as fast means half the time.
- **M₁D₁H₁/W₁ = M₂D₂H₂/W₂** for men, days, hours and work.
- Someone leaves n days before the end: add the work he would have done in n days, then divide by the full rate.
- **Alternate days:** find the work of one round, then finish the last bit by hand.
- Wages are shared in the ratio of the work done.
A Two or three people with one who leaves early, men and women with different efficiency, and alternate days.
Q A can do a work in 12 days and B in 18 days. They work together for 4 days and A leaves. How long will B take for the rest?
= Work = LCM of 12 and 18 = 36 units. A does 3 a day, B does 2.
= In 4 days: 5 × 4 = 20. Left = 16.
= B needs 16 ÷ 2 = **8 days**.
# m-pipes
- It is time and work with signs. A filling pipe is **plus**, an emptying pipe or a leak is **minus**.
- Take the tank as the LCM of the times.
- Full in x hours, but y hours with a leak: the leak empties it in xy/(y − x) hours.
- Pipe closed early: find what the other pipe does in the whole time. The rest was done by the closed pipe.
- “Half full already” means only half the units are left.
A A leak that slows the filling, and a pipe that is closed some time before the end.
Q A pipe fills a tank in 6 hours. With a leak it takes 8 hours. In how many hours can the leak empty the full tank?
= Tank = 24 units. Pipe = +4 an hour. Pipe with leak = +3.
= The leak = −1 an hour.
= Time = 24 ÷ 1 = **24 hours**.
# m-speed
- Distance = speed × time. **km/h × 5/18 = m/s.** m/s × 18/5 = km/h.
- **Average speed** for two equal distances = 2xy/(x + y).
- For equal distances, speeds in the ratio a : b take times in the ratio b : a.
- **Early and late:** distance = (product of speeds ÷ difference) × difference in time (in hours).
- Towards each other: add the speeds. Same direction: subtract them.
- After they meet, A takes a hours and B takes b hours to finish: speed of A : speed of B = √b : √a.
- Stops per hour = (speed without stops − speed with stops)/speed without stops × 60 minutes.
A Late and early by some minutes, average speed for a round trip, and where two people meet.
Q Walking at 5 km/h a boy is 10 minutes late. At 6 km/h he is 5 minutes early. How far is the school?
= Product ÷ difference = 5 × 6 ÷ 1 = 30.
= Time gap = 15 minutes = 1/4 hour.
= Distance = 30 × 1/4 = **7.5 km**.
# m-trains
- **Pole or man:** distance = length of the train. **Platform or bridge:** train + platform.
- **Two trains:** sum of lengths ÷ relative speed. Opposite: add the speeds. Same way: subtract.
- A man on a moving train sees only the length of the other train.
- **Boat:** down = b + s, up = b − s. So b = (down + up)/2 and s = (down − up)/2.
- **Race:** “A beats B by 20 m in 100 m” means B runs 80 m while A runs 100 m.
- **Circular track, first meeting anywhere:** length ÷ relative speed. **At the start point:** LCM of the lap times.
A Length of a train or platform, speed of the stream, and a race with a head start.
Q A 150 m train crosses a 250 m platform in 20 seconds. Find its speed in km/h.
= Distance = 150 + 250 = 400 m.
= Speed = 400 ÷ 20 = 20 m/s.
= 20 × 18/5 = **72 km/h**.
# m-algebra
- (a + b)² = a² + 2ab + b². (a − b)² = (a + b)² − 4ab. a² − b² = (a + b)(a − b).
- a³ + b³ = (a + b)³ − 3ab(a + b). a³ − b³ = (a − b)³ + 3ab(a − b).
- x + 1/x = k gives x² + 1/x² = k² − 2 and x³ + 1/x³ = k³ − 3k.
- x − 1/x = k gives x² + 1/x² = k² + 2 and x³ − 1/x³ = k³ + 3k.
- a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca). If a + b + c = 0, then a³ + b³ + c³ = 3abc.
- x + 1/x = 1 gives x³ = −1. x + 1/x = −1 gives x³ = 1.
- The least value of x + 1/x is 2, for x above 0.
- **Value putting:** choose easy numbers that fit the condition and test the options.
A x + 1/x questions come in almost every SSC paper. So do sums with a + b + c = 0.
Q If x + 1/x = 5, find x³ + 1/x³.
= x³ + 1/x³ = k³ − 3k.
= 125 − 15 = **110**.
# m-equations
- Two equations a₁x + b₁y = c₁ and a₂x + b₂y = c₂: **one answer** if a₁/a₂ ≠ b₁/b₂. **No answer** if a₁/a₂ = b₁/b₂ ≠ c₁/c₂. **Endless answers** if all three are equal.
- ax² + bx + c = 0: x = [−b ± √(b² − 4ac)]/2a. Sum of roots = −b/a. Product = c/a.
- b² − 4ac above 0: two real roots. Equal to 0: equal roots. Below 0: no real roots.
- **Bank style:** find both roots of x and of y, then compare each x with each y. If the signs clash, there is no relation.
- Signs of roots: +b, +c gives − −. −b, +c gives + +. If c is negative, the roots have different signs.
A Bank Prelims asks a set of five x and y comparisons. SSC asks sum and product of roots.
Q I. x² − 7x + 12 = 0. II. y² − 3y + 2 = 0. Compare x and y.
= x = 3 or 4.
= y = 1 or 2.
= Every x is greater than every y, so **x > y**.
# m-triangles
- Parallel lines: corresponding angles are equal, alternate angles are equal, inner angles on one side add to 180°.
- The angles of a triangle add to 180°. An **outside angle** = the sum of the two far inside angles.
- The sum of any two sides is greater than the third. The difference is less than it.
- **Triplets:** 3-4-5, 5-12-13, 8-15-17, 7-24-25, 9-40-41, 20-21-29, and their multiples.
- c² < a² + b²: acute. c² = a² + b²: right. c² > a² + b²: obtuse (c is the longest side).
- 30-60-90 sides are 1 : √3 : 2. 45-45-90 sides are 1 : 1 : √2.
- The angle between the inside bisectors of B and C = 90° + A/2. Between the outside ones = 90° − A/2.
A A missing angle, which sides can make a triangle, and the angle between bisectors.
Q In triangle ABC, angle A = 70°. The inside bisectors of B and C meet at I. Find angle BIC.
= Angle BIC = 90° + A/2.
= 90° + 35° = **125°**.
# m-centres
- **Congruent:** same shape and size (SSS, SAS, ASA, RHS). **Similar:** same shape (AA, SSS, SAS).
- Similar triangles: areas are in the ratio of the **squares** of the sides.
- **Centroid** (medians): divides each median 2 : 1. **Incentre** (angle bisectors): same distance from all sides.
- **Circumcentre** (side bisectors): same distance from all corners. **Orthocentre:** where the heights meet.
- Angle BIC = 90° + A/2. At the circumcentre BOC = 2A. At the orthocentre BHC = 180° − A.
- In a right triangle the circumcentre is the middle of the longest side, and the orthocentre is the right-angle corner.
- **Angle bisector:** it divides the far side in the ratio of the two near sides.
- **Apollonius:** AB² + AC² = 2(AD² + BD²), where AD is a median.
- Equal-sided triangle of side a: height = √3a/2, inner radius = a/(2√3), outer radius = a/√3.
A The angle at a centre, the ratio of areas, and a side cut by a bisector or a parallel line.
Q DE is parallel to BC in triangle ABC, and AD : DB = 2 : 3. Find area ADE : area ABC.
= AD : AB = 2 : 5.
= Areas go by squares: **4 : 25**.
# m-circles
- The angle at the centre is **twice** the angle at the edge on the same arc.
- The angle in a half circle is 90°. Angles in the same segment are equal.
- **Cyclic quadrilateral:** opposite angles add to 180°.
- A line from the centre at 90° to a chord cuts it in half. So (half chord)² + d² = r².
- A tangent makes 90° with the radius. Two tangents from one point are equal.
- Chords cutting inside: PA × PB = PC × PD. Tangent and secant: PT² = PA × PB.
- Angle between a tangent and a chord = the angle in the other segment.
- **Common tangents:** outer length = √(d² − (R − r)²). Cross length = √(d² − (R + r)²).
A The length of a chord or tangent, and angles in a cyclic quadrilateral.
Q A chord of 24 cm is 5 cm from the centre. Find the radius.
= Half the chord = 12 cm.
= r² = 12² + 5² = 169.
= r = **13 cm**.
# m-polygons
- Inside angles of an n-sided figure add to (n − 2) × 180°. Outside angles always add to **360°**.
- Regular polygon: each outside angle = 360°/n. Each inside angle = 180° − 360°/n.
- **Diagonals** = n(n − 3)/2.
- **Parallelogram:** opposite sides and angles are equal, and the diagonals cut each other in half.
- **Rhombus:** all sides equal, diagonals cross at 90°. d₁² + d₂² = 4a².
- **Rectangle:** diagonals are equal. **Square:** equal and at 90°.
- **Trapezium:** the line joining the middles of the slant sides = half the sum of the parallel sides.
A The number of sides from an angle, the number of diagonals, and the side of a rhombus from its diagonals.
Q Each inside angle of a regular polygon is 156°. How many sides has it?
= Outside angle = 180° − 156° = 24°.
= Sides = 360 ÷ 24 = **15**.
# m-coordinate
- Distance = √[(x₂ − x₁)² + (y₂ − y₁)²]. Middle point = average of the x’s and of the y’s.
- Point dividing m : n = ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
- Slope = (y₂ − y₁)/(x₂ − x₁). For ax + by + c = 0 the slope is −a/b.
- Parallel lines have equal slopes. For lines at 90°, slope × slope = −1.
- **Area of a triangle** = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|. If it is 0, the points lie on one line.
- Centroid = average of the three x’s and three y’s.
- ax + by = c cuts the x-axis at c/a and the y-axis at c/b. Area with the axes = c²/(2ab).
- Distance from (x₁, y₁) to ax + by + c = 0 is |ax₁ + by₁ + c|/√(a² + b²).
A SSC Tier II asks the area made by a line and the axes, slopes, and points on one line.
Q Find the area of the triangle made by 3x + 4y = 24 and the axes.
= It cuts the x-axis at 8 and the y-axis at 6.
= Area = ½ × 8 × 6 = **24** square units.
# m-area
- Triangle = ½ × base × height. **Heron:** √[s(s − a)(s − b)(s − c)], s = half the perimeter.
- Equal-sided triangle = √3a²/4. Parallelogram = base × height. Rhombus = ½d₁d₂. Trapezium = ½(a + b)h.
- Circle: area πr², edge 2πr. Sector: θ/360 of each. Ring: π(R² − r²).
- **Path outside** a rectangle, width w: 2w(l + b + 2w). **Inside:** 2w(l + b − 2w). Two crossing paths: w(l + b − w).
- Inner radius = area/s. Outer radius = abc/(4 × area).
- Side up by x%: area changes by 2x + x²/100 %. For a rectangle use a + b + ab/100.
- A wheel covers its edge 2πr in one turn.
A Paths around a field, a wire bent into another shape, and per cent change in area.
Q A square field has a side of 40 m. A path 2 m wide runs inside along the edge. Find the area of the path.
= Inner side = 40 − 4 = 36 m.
= Area = 40² − 36² = 76 × 4 = **304 m²**.
# m-volume
- **Cube:** a³, surface 6a², diagonal √3a. **Cuboid:** lbh, 2(lb + bh + hl), diagonal √(l² + b² + h²).
- **Cylinder:** πr²h, curved 2πrh, total 2πr(r + h).
- **Cone:** ⅓πr²h, slant l = √(r² + h²), curved πrl, total πr(r + l).
- **Sphere:** 4/3πr³, surface 4πr². **Hemisphere:** ⅔πr³, curved 2πr², total 3πr².
- **Frustum:** ⅓πh(R² + r² + Rr).
- **Prism:** base area × height. **Pyramid:** ⅓ × base area × height.
- **Melting and recasting:** the volume stays the same. Number of small balls = big volume ÷ small volume.
- 1 litre = 1,000 cm³. 1 m³ = 1,000 litres.
A Solids melted and made again, the rise of water in a tank, and cost of painting a surface.
Q A solid sphere of radius 6 cm is melted into balls of radius 2 cm. How many balls are made?
= Volumes go by the cube of the radius: (6 ÷ 2)³.
= 3³ = **27**.
# m-trig
- sin = opposite/longest side, cos = near/longest, tan = opposite/near. cosec, sec and cot are their inverses.
- **sin** 0°, 30°, 45°, 60°, 90° = 0, 1/2, 1/√2, √3/2, 1. **cos** is the same list backwards. **tan** = 0, 1/√3, 1, √3, not defined.
- sin²θ + cos²θ = 1. 1 + tan²θ = sec²θ. 1 + cot²θ = cosec²θ.
- sec θ + tan θ = k means sec θ − tan θ = 1/k.
- sin(90° − θ) = cos θ, tan(90° − θ) = cot θ. So tan 1° × tan 2° × … × tan 89° = 1.
- a sin θ + b cos θ lies between −√(a² + b²) and +√(a² + b²).
- 180° = π radians. So 1° = π/180.
- For identities, put θ = 45° or 30° and test the options.
A SSC asks 2 to 3 in Tier I: an identity, a value with standard angles, or the greatest value.
Q If sec θ + tan θ = 3, find sec θ.
= sec θ − tan θ = 1/3.
= Add them: 2 sec θ = 10/3.
= sec θ = **5/3**.
# m-heights
- Draw the picture first. Look **up** to a top: angle of elevation. Look **down**: angle of depression. They are equal for the same line.
- tan θ = height ÷ distance. Use 30°, 45° and 60° sides: 1 : √3 : 2 and 1 : 1 : √2.
- At **45°** the height and the distance are equal.
- Angles 30° and 60° from two points on one line: the gap between the points = height × (√3 − 1/√3) = 2h/√3.
- Two points at distances a and b with angles that **add to 90°**: height = √(ab).
- Shadow = height × cot θ. A lower sun gives a longer shadow.
A A tower seen from two points, the height of a second building, and shadows.
Q The angle of elevation of a tower’s top from a point 30 m from its foot is 60°. Find the height.
= tan 60° = h/30.
= h = 30√3 = about **51.96 m**.
# m-statistics
- **Mean** = total ÷ number. **Median** = the middle value after putting them in order. **Mode** = the value that comes most often.
- Even number of values: the median is the average of the middle two.
- **Mode = 3 × median − 2 × mean** (for data that is not too lopsided).
- **Variance** = average of the squares of the distances from the mean. **SD** = √variance.
- Quick form: variance = (average of squares) − (square of the average).
- Add the same number to all: the mean moves, the **SD does not change**. Multiply all by k: both are multiplied by k (SD by |k|).
- Joint mean of two groups = (n₁x₁ + n₂x₂)/(n₁ + n₂).
- Range = largest − smallest.
A SSC asks median, mode or SD of a short list, and the rule that joins mean, median and mode.
Q Find the SD of 2, 4, 6, 8, 10.
= Mean = 6. Distances: −4, −2, 0, 2, 4.
= Squares: 16, 4, 0, 4, 16. Average = 40 ÷ 5 = 8.
= SD = √8 = **2√2**.
# m-di
- Read the title, the units and the notes **before** the questions.
- **Pie chart:** 1% = 3.6°. Per cent = degrees ÷ 3.6.
- Work with ratios and rounded numbers. Work out exact values only when the options are close.
- “Per cent of B” divides by B. “Per cent more than B” also divides by B.
- For per cent change divide by the older value.
- **Histogram:** bars touch and show classes. A frequency polygon joins the middle points of their tops.
- In a set of five questions, do the ratio and difference ones first.
A One chart with 3 to 5 questions: averages, ratios and per cent change. Bank papers give 2 to 3 such sets.
Q In a pie chart of a ₹36,000 budget, food takes 100°. How much is spent on food?
= 360° = 36,000, so 1° = 100.
= Food = 100 × 100 = **₹10,000**.
# m-series
- Check the **differences** first. If they are not equal, take the differences of the differences.
- If the numbers grow fast, try × : ×2, ×2 + 1, ×1, ×2, ×3 …
- Slow growth that speeds up: squares or cubes added. Look for n² + 1, n³ − n and the like.
- Up and down in turns: two series mixed, or × then ÷.
- Prime numbers, or a sum of the last two terms (Fibonacci), are also used.
- **Wrong number:** find the rule from the terms that agree. The odd one breaks two steps, before it and after it.
A Bank Prelims asks a set of five, either the missing or the wrong number.
Q 7, 15, 31, 63, ?
= Each term = the last one × 2 + 1.
= 63 × 2 + 1 = **127**.
# m-sufficiency
- Do not solve fully. Ask only: **can it be solved?**
- Test statement I alone. Then forget it and test statement II alone. Only then join them.
- A “yes or no” question is answered even when the answer is “no”.
- Two unknowns usually need two different equations. The same equation written twice is only one.
- x² = 9 gives two values, so it is not enough unless x is said to be positive.
- **Quantity I and II:** find each one, or cancel what is the same on both sides.
A Bank Mains and CSAT. The options are always the same five, so learn their order.
Q What is the area of a square? I. Its perimeter is 36 cm. II. Its diagonal is 9√2 cm.
= I alone gives the side 9 cm. Enough.
= II alone gives the side 9 cm. Enough.
= So **either statement alone** is enough.
# m-counting
- **And** means multiply. **Or** means add.
- Arranging: nPr = n!/(n − r)!. Choosing: nCr = n!/[r!(n − r)!]. nCr = nC(n − r).
- **Order matters** (seats, numbers, words): P. **It does not** (teams, handshakes): C.
- Letters that repeat: divide by the factorial of each repeat. BANANA = 6!/(3! × 2!) = 60.
- **Always together:** tie them as one, then multiply by their own arrangements.
- **Never together:** place the others first and use the gaps, or total − together (for two).
- **Round a table:** (n − 1)!. For a necklace: (n − 1)!/2.
- Handshakes among n people = n(n − 1)/2.
- “At least one” = all ways − ways with none.
A Letters of a word with vowels together, teams with at least one woman, and numbers made from digits.
Q In how many ways can the letters of LEADER be arranged?
= 6 letters, and E comes twice.
= 6!/2! = 720 ÷ 2 = **360**.
# m-probability
- Probability = good results ÷ all results. It lies between 0 and 1.
- P(not A) = 1 − P(A). **At least one = 1 − none.**
- A and B, not linked: multiply. A or B: P(A) + P(B) − P(both).
- **Coins:** n coins give 2ⁿ results. **Two dice:** 36 results.
- Sum of two dice: 7 is the most likely (6 ways). 2 and 12 have 1 way each.
- **Cards:** 52 in all, 26 red, 13 of each suit, 12 face cards, 4 aces.
- **Balls without putting back:** use nCr above and below.
- Odds in favour a : b mean the probability a/(a + b).
A Two balls from a bag, the sum of two dice, and a problem solved by at least one person.
Q A bag has 5 red and 3 blue balls. Two are drawn together. What is the chance that both are red?
= Good ways = 5C2 = 10. All ways = 8C2 = 28.
= 10/28 = **5/14**.
# m-progressions
- **AP:** nth term = a + (n − 1)d. Sum = n/2 × [2a + (n − 1)d] = n/2 × (first + last).
- Number of terms = (last − first)/d + 1.
- **GP:** nth term = arⁿ⁻¹. Sum = a(rⁿ − 1)/(r − 1).
- **GP without end**, r between −1 and 1: sum = a/(1 − r).
- Three terms in AP: take a − d, a, a + d. In GP: take a/r, a, ar.
- AP mean = (a + b)/2. GP mean = √(ab). HP mean = 2ab/(a + b). AM ≥ GM ≥ HM.
- nth term = (sum of n terms) − (sum of n − 1 terms).
A How many multiples lie in a range, the sum of an AP, and a GP that never ends.
Q How many multiples of 7 lie between 100 and 300, and what is their sum?
= First 105, last 294. Number = (294 − 105)/7 + 1 = 28.
= Sum = 28/2 × (105 + 294) = 14 × 399 = **5,586**.
`;
