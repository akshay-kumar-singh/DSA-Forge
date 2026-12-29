import React from 'react';

/*
 * The two drawings on the home page, from the user's own job-search site:
 * a city for Private (here in the gold of the private side) and the domed
 * building with the flag for Govt (in the green of the govt side).
 */

const ART = 'absolute inset-x-0 bottom-0 size-full md:max-h-[min(48dvh,32vw)]';

/** x, y, width of the pale towers at the back */
const FAR: [number, number, number][] = [[-10, 210, 74], [70, 146, 62], [196, 184, 70], [292, 110, 60], [430, 160, 80], [540, 128, 56], [600, 200, 60]];

export function CityDrawing() {
  return (
    <svg viewBox="0 0 640 372" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={ART}>
      <defs>
        <pattern id="city-far" width="16" height="14" patternUnits="userSpaceOnUse"><rect x="4" y="4.5" width="8" height="5" rx="1" fill="#e6cd80" /></pattern>
        <pattern id="city-mid" width="18" height="20" patternUnits="userSpaceOnUse"><rect x="4.5" y="5.5" width="9" height="9" rx="1" fill="#f8e9bf" /></pattern>
        <pattern id="city-near" width="20.5" height="19" patternUnits="userSpaceOnUse"><rect x="3.75" y="5" width="13" height="9" rx="1" fill="#8a6a12" /></pattern>
      </defs>
      <g>
        {FAR.map(([x, y, w]) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height={360 - y} fill="#d6b34f" />
            <rect x={x + 8} y={y + 12} width={w - 16} height={348 - y} fill="url(#city-far)" />
          </g>
        ))}
      </g>
      <path d="M322 110V72" stroke="#d6b34f" strokeWidth="5" />
      <g>
        <rect x="20" y="228" width="90" height="132" fill="#b88f2c" />
        <rect x="28" y="240" width="74" height="120" fill="url(#city-mid)" />
        <path d="M150 360V176l108-40v224z" fill="#b88f2c" />
        <rect x="159" y="184" width="90" height="176" fill="url(#city-mid)" />
        <rect x="486" y="214" width="108" height="146" fill="#b88f2c" />
        <rect x="494" y="226" width="92" height="134" fill="url(#city-mid)" />
      </g>
      <g>
        <rect x="340" y="104" width="124" height="256" fill="#fffaf0" />
        <path d="M426 104h38v256h-38z" fill="#f3e6c6" />
        <rect x="350" y="118" width="103" height="206" fill="url(#city-near)" />
        <path d="M386 360v-24h32v24z" fill="#33270a" />
        <rect x="250" y="286" width="90" height="74" fill="#fbf1d8" />
        <rect x="260" y="298" width="72" height="22" fill="#8a6a12" />
        <path d="M282 360v-28h26v28z" fill="#33270a" />
      </g>
      <g fill="#33270a">
        <circle cx="132" cy="332" r="17" /><rect x="130" y="340" width="4" height="22" />
        <circle cx="486" cy="336" r="14" /><rect x="484" y="344" width="4" height="18" />
        <circle cx="612" cy="330" r="19" /><rect x="610" y="342" width="4" height="20" />
      </g>
      <rect x="-200" y="360" width="1040" height="12" fill="#241b06" />
    </svg>
  );
}

const PILLARS = Array.from({ length: 15 }, (_, i) => 118 + i * 28);

export function DomeDrawing() {
  return (
    <svg viewBox="0 0 640 372" preserveAspectRatio="xMidYMax meet" aria-hidden="true" overflow="visible" className={ART}>
      <g fill="#0f7a53">
        <circle cx="20" cy="296" r="58" /><circle cx="84" cy="322" r="42" /><circle cx="560" cy="318" r="46" /><circle cx="622" cy="292" r="62" />
      </g>
      <path d="M320 74V6" stroke="#eef7f2" strokeWidth="4" strokeLinecap="round" />
      <path d="M322 8h44v10h-44z" fill="#ff9933" />
      <path d="M322 18h44v10h-44z" fill="#fff" />
      <path d="M322 28h44v10h-44z" fill="#138808" />
      <circle cx="344" cy="23" r="3.6" fill="none" stroke="#1a3a8f" strokeWidth="1.3" />
      <path d="M250 142c0-92 140-92 140 0z" fill="#eef7f2" />
      <path d="M326 73.5c40 3 64 28 64 68.5h-40c2-34-6-56-24-68.5z" fill="#bfe0d0" />
      <rect x="240" y="142" width="160" height="10" fill="#bfe0d0" />
      <rect x="252" y="152" width="136" height="38" fill="#eef7f2" />
      <g fill="#0b6b48">
        {[264, 286, 308, 330, 352].map(x => <path key={x} d={`M${x} 190v-20a7 7 0 0 1 14 0v20z`} />)}
      </g>
      {[142, 498].map(cx => (
        <g key={cx}>
          <path d={`M${cx - 24} 188c0-34 48-34 48 0z`} fill="#bfe0d0" />
          <path d={`M${cx + 4} 163.5c12 3 20 11 20 24.5h-20z`} fill="#93c7ae" />
          <rect x={cx - 28} y="188" width="56" height="8" fill="#eef7f2" />
          <rect x={cx - 22} y="196" width="44" height="18" fill="#bfe0d0" />
          <path d={`M${cx} 164v-12`} stroke="#eef7f2" strokeWidth="3" />
        </g>
      ))}
      <rect x="90" y="214" width="460" height="16" fill="#eef7f2" />
      <rect x="226" y="190" width="188" height="24" fill="#d8ece2" />
      <rect x="104" y="230" width="432" height="98" fill="#4f9f7f" />
      <rect x="104" y="230" width="432" height="10" fill="#3b8a6a" />
      <g fill="#eef7f2">
        {PILLARS.map(x => <path key={x} d={`M${x} 230h18v5h-3v88h3v5h-18v-5h3v-88h-3z`} />)}
      </g>
      <path d="M302 328v-54a18 18 0 0 1 36 0v54z" fill="#08432d" />
      <rect x="84" y="328" width="472" height="11" fill="#eef7f2" />
      <rect x="66" y="339" width="508" height="11" fill="#d8ece2" />
      <rect x="48" y="350" width="544" height="11" fill="#bfe0d0" />
      <rect x="-1500" y="360" width="3640" height="12" fill="#06382a" />
    </svg>
  );
}

/** The two-colour mark in the top bar: gold and green, one tick. */
export function HomeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path fill="#e2c264" d="M8 2h8v28H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z" />
      <path fill="#0b6b48" d="M16 2h8a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6h-8z" />
      <path fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" d="m9.5 16.5 4.5 4.5 8.5-9.5" />
    </svg>
  );
}
