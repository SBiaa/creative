// Divisória com borda "rasgada" entre as seções da página /revenda.
// Cada uma usa um traçado (A, B ou C) e um "fantasma" translúcido atrás.

const PATHS = {
  A: "M0,28 C120,20 200,46 300,40 L420,52 C520,62 600,44 720,58 C820,70 900,62 1000,74 L1120,70 C1220,80 1320,92 1440,86",
  B: "M0,60 L140,48 C260,40 340,70 470,64 L600,52 C720,44 800,72 940,66 L1080,56 C1200,48 1320,70 1440,58",
  C: "M0,88 C110,94 220,74 330,78 L450,66 C560,58 640,70 760,56 C860,46 960,52 1060,40 L1180,44 C1280,34 1360,26 1440,30",
};

const STROKES = [
  { w: 7, dash: "140 14 60 26 220 10 40 34", op: 0.9, dy: -6 },
  { w: 4, dash: "70 30 180 18 30 44 120 22", op: 0.7, dy: -13 },
  { w: 3, dash: "40 50 110 24 200 36", op: 0.5, dy: -20 },
  { w: 2, dash: "20 60 90 40 160 70", op: 0.35, dy: -27 },
];

export function Rasgo({
  id,
  line,
  ghost,
  seed,
  color,
  background = "transparent",
}: {
  id: string;
  line: keyof typeof PATHS;
  ghost: keyof typeof PATHS;
  seed: number;
  /** Cor da seção de baixo. */
  color: string;
  /** Cor da seção de cima. */
  background?: string;
}) {
  const main = PATHS[line];
  const rough = `rv-rough-${id}`;
  const dry = `rv-dry-${id}`;
  return (
    <div className="rv-divider" aria-hidden="true" style={{ background }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <defs>
          <filter id={rough} x="-2%" y="-40%" width="104%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.22" numOctaves={3} seed={seed} result="n1" />
            <feDisplacementMap in="SourceGraphic" in2="n1" scale={16} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="0.06 1.4" numOctaves={2} seed={seed + 1} result="n2" />
            <feDisplacementMap in="d" in2="n2" scale={6} xChannelSelector="G" yChannelSelector="R" />
          </filter>
          <filter id={dry} x="-2%" y="-60%" width="104%" height="220%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.6" numOctaves={2} seed={seed + 2} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={10} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="0.7 0.05" numOctaves={1} seed={seed + 3} result="g" />
            <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 1.5" result="mask" />
            <feComposite in="d" in2="mask" operator="in" />
          </filter>
        </defs>
        <g filter={`url(#${dry})`}>
          {STROKES.map((s) => (
            <path
              key={s.dy}
              d={main}
              fill="none"
              stroke={color}
              strokeWidth={s.w}
              strokeLinecap="round"
              strokeDasharray={s.dash}
              opacity={s.op}
              transform={`translate(0,${s.dy})`}
              style={{ transition: "stroke .4s ease" }}
            />
          ))}
        </g>
        <g filter={`url(#${rough})`}>
          <path
            d={`${PATHS[ghost]} L1440,150 L0,150 Z`}
            fill={color}
            opacity={0.28}
            transform="translate(0,-14)"
            style={{ transition: "fill .4s ease" }}
          />
          <path d={`${main} L1440,150 L0,150 Z`} fill={color} style={{ transition: "fill .4s ease" }} />
        </g>
      </svg>
    </div>
  );
}
