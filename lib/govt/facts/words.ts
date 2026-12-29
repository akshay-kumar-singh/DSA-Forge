// Table cells begin with a capital. Inside a question an ordinary word must not,
// so the first letter is lowered when the word is in this list.

const COMMON = new Set(`
  calderas stalactites barchans volcanoes glaciers waves telecom weightlifting modem router switch gibberellin cytokinin abscisic bounced cancelled post-dated tropical sea ox-bow giving moving
  acceleration acetic adjournment adrenal adrenaline air albedo alluvial alpine aluminium ammeter amphibian an annihilation ant anthracite apiculture
  arachnid architecture arid arsenic artificial ascorbic astigmatism attribute auxin bacterium badminton baking balance banana bank banks baseball
  basketball bat battery bauxite bearer beriberi bifocal bile binary biological biomagnification bird black bleaching block blossom blue boar body bow
  brass brassware bronze browser bulb bull butane cache cadmium calciferol calcium call camphor cancer candle capacitance capillary carbon carrot
  carrying cash cashew cauliflower caustic cell censure cerebellum cerebrum certificate charter chemistry chess chloroplast chromatography cinema
  cinnabar citric cloud cobalt coffee collateral combination commensalism commercial commutation competition concave conch control convection convex
  cookie coolant copper core cotton cream cricket crocodile crossed curd current cyclical cylindrical decimal decomposer decomposition deer defence
  deflation delimitation dengue depreciation deuterium devaluation development diamond digital direct disguised disinflation dispersion displacement
  downloading dumping dynamite dynamo echinoderm echo economics ecotone education eggs electric electron elephant epithelium ethylene eutrophication
  evaporation exit expansion female fifth filariasis finding firewall first fish fixed flower flute food football force foreign forest formic fourth
  fractional frequency frictional frog fuel fungus fuse galena galvanometer glass gneiss gold golden golf granite grass grasshopper green growth
  guillotine haematite haemoglobin haircut heartbeat heavy hexadecimal hockey hormone horticulture hot hub hydrochloric hyperinflation hyperlink
  hypothalamus income indigo indirect inflation initial input insider insulin insurance integrated interference iodine ionosphere iron journalism jute
  kabaddi keylogger keystone kho-kho kidney knitted lactic latent laterite lead leather lemon leverage ligament lignite limestone lion lipase literature
  loan loans local long loudness luminous magnetic malaria mammal mangrove marble mathematics meat medicine medulla meristem mesosphere methane
  mica microphone microprocessors migratory milk mitochondria moderator moist momentum mushroom music mutual mutualism net neutron niche nickel night
  nitrogen nuclear nucleus octal oestrogen oil oilseeds onion optical orchid oxalic ozone pancreas parasitism pardon peace peaty pellagra penguin
  pension people pepsin per permanent pernicious phishing phloem photochemical physics pineal pisciculture pitch pitchblende pituitary plague platelets
  plotter polo potato potatoes potential power predation presbyopia pressure primary producer progressive prorogation proton protozoan provision
  quartzite query quicklime quota radiation radio ransomware rat rectifier recurring red reflation refraction regional regressive remission repeater
  reprieve reptile resistance respite retinol revenue reverse rheostat riboflavin rice rickets ringworm rolling root rosewood rotation round router
  running salivary salt sand sandstone scanner scattering science scurvy search seasonal second secondary securitisation seed self sericulture shale
  share shift short silver skewflation slate sleeping slow small snake sodium soft solar solder spam special spider sports spyware stagflation stainless
  stale starfish starred steam steering stem stomach stratosphere structural sublimation succession sulphur surface swimming table tamarind tariff
  tartaric tax tea telephone television tendon tennis tertiary testes testosterone thermosphere thiamine thinking third thyroid thyroxine tidal tiger
  tocopherol toll tomato total trade traders transfer transformer transistors troposphere tuberculosis turning underground unstarred uploading uranium
  vacuum vermiculture vinegar virus viscosity viticulture volcanic volleyball voltmeter water wetlands wheat white wind work worm wrestling xylem young
  zinc
`.trim().split(/\s+/));

/** "Night blindness" → "night blindness", but "Night Watch", "Asia" and "DNA" stay. */
export function midSentence(cell: string): string {
  const [first, ...rest] = cell.split(' ');
  return COMMON.has(first.toLowerCase()) && !/^[A-Z]{2}/.test(first) && !rest.some(w => /^\(?[A-Z]/.test(w)) ? cell[0].toLowerCase() + cell.slice(1) : cell;
}

/** Puts a cell into a question. After a colon or an opening quote it keeps its capital. */
export const fill = (question: string, cell: string): string =>
  question
    .replace(/\ba (?=\{x\})/, /^[AEIO]/.test(cell) ? 'an ' : 'a ')
    .replace('{x}', () => (/(^|[:“]\s*)\{x\}/.test(question) ? cell : midSentence(cell)));
