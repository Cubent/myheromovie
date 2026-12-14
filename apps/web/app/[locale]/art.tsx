// Original placeholder cartoons, drawn as SVG. Swap them for real film stills when you have some.

export type Look = { skin: string; hair: string; suit: string; cape: string; style: 'short' | 'puffs' | 'bob' };

export const MIA: Look = { skin: '#f6c7a1', hair: '#6b3b1f', suit: '#4b2fd6', cape: '#ff5a5f', style: 'bob' };
export const LEO: Look = { skin: '#a86b45', hair: '#241712', suit: '#0f9d8a', cape: '#ffc531', style: 'short' };
export const ZOE: Look = { skin: '#d99a6c', hair: '#2b1a12', suit: '#ff5a5f', cape: '#4b2fd6', style: 'puffs' };

export type Scene = 'city' | 'space' | 'ocean' | 'castle' | 'christmas' | 'dino' | 'pirate' | 'jungle';

const INK = '#1b1440';

// A kid hero, about 120 x 190, standing on (0, 0).
function Kid({ look, x, y, s = 1, r = 0 }: { look: Look; x: number; y: number; s?: number; r?: number }) {
  const { skin, hair, suit, cape, style } = look;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-24 -96 Q-78 -62 -66 -6 Q-30 -24 2 -14 Q34 -28 62 -18 Q62 -68 24 -96 Z" fill={cape} />
      <path d="M-14 -40 L-18 -6 M14 -40 L18 -6" stroke={suit} strokeWidth="17" strokeLinecap="round" />
      <path d="M-18 -8 h-10 M18 -8 h10" stroke="#ffd93d" strokeWidth="14" strokeLinecap="round" />
      <path d="M-24 -88 L-46 -56 M24 -88 L50 -118" stroke={suit} strokeWidth="15" strokeLinecap="round" />
      <circle cx="-48" cy="-53" r="9" fill={skin} />
      <circle cx="52" cy="-122" r="9" fill={skin} />
      <rect x="-28" y="-100" width="56" height="66" rx="24" fill={suit} />
      <path d="M0 -84 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1 z" fill="#ffd93d" />
      {style === 'puffs' && (
        <g fill={hair}>
          <circle cx="-38" cy="-166" r="20" />
          <circle cx="38" cy="-166" r="20" />
        </g>
      )}
      {style === 'bob' && <path d="M-44 -108 Q-52 -184 0 -184 Q52 -184 44 -108 Z" fill={hair} />}
      <circle cx="0" cy="-136" r="38" fill={skin} />
      {style === 'short' && <path d="M-38 -138 Q-42 -180 0 -178 Q42 -180 38 -138 Q22 -160 -4 -158 Q-26 -156 -38 -138 Z" fill={hair} />}
      {style !== 'short' && <path d="M-38 -140 Q-36 -176 0 -175 Q36 -176 38 -140 Q14 -150 6 -164 Q-8 -144 -38 -140 Z" fill={hair} />}
      <g fill={INK}>
        <circle cx="-13" cy="-134" r="4.5" />
        <circle cx="13" cy="-134" r="4.5" />
      </g>
      <g fill="#ff7a7a" opacity=".45">
        <circle cx="-23" cy="-122" r="6" />
        <circle cx="23" cy="-122" r="6" />
      </g>
      <path d="M-11 -120 Q0 -107 11 -120" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

const stars = [[40, 40], [110, 90], [180, 34], [300, 62], [356, 28], [260, 118], [66, 170], [344, 176], [208, 82]];

function Background({ scene }: { scene: Scene }) {
  if (scene === 'space')
    return (
      <>
        <rect width="400" height="400" fill="#1b1440" />
        {stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#fff" />)}
        <circle cx="318" cy="104" r="42" fill="#ff8a5b" />
        <ellipse cx="318" cy="104" rx="70" ry="14" fill="none" stroke="#ffd93d" strokeWidth="7" transform="rotate(-18 318 104)" />
        <path d="M-20 350 Q200 270 420 350 V420 H-20 Z" fill="#8f7bff" />
        <g fill="#7a64f0"><ellipse cx="80" cy="360" rx="26" ry="9" /><ellipse cx="320" cy="372" rx="34" ry="11" /></g>
      </>
    );
  if (scene === 'ocean')
    return (
      <>
        <rect width="400" height="400" fill="#1aa7c9" />
        <path d="M0 0 H400 V70 Q340 100 270 74 Q200 48 130 74 Q60 100 0 70 Z" fill="#7fd9ec" />
        {stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y + 70} r="7" fill="none" stroke="#d8f6fc" strokeWidth="3" />)}
        <g fill="#ff8a5b"><path d="M54 140 q34 -30 68 0 q-34 30 -68 0 z M54 140 l-24 -18 v36 z" /></g>
        <g fill="#ffd93d"><path d="M340 210 q-28 -24 -56 0 q28 24 56 0 z M340 210 l20 -15 v30 z" /></g>
        <path d="M0 342 Q100 318 200 346 T400 336 V400 H0 Z" fill="#ffe1a8" />
        <path d="M34 400 q-10 -50 10 -92 M60 400 q16 -40 0 -74 M366 400 q14 -54 -6 -96" fill="none" stroke="#0f9d8a" strokeWidth="11" strokeLinecap="round" />
      </>
    );
  if (scene === 'castle')
    return (
      <>
        <rect width="400" height="400" fill="#ffd9a8" />
        <circle cx="70" cy="76" r="36" fill="#ffc531" />
        <g fill="#c96f8c">
          <path d="M232 320 V150 h26 v20 h18 v-20 h26 v20 h18 v-20 h26 v170 z M344 320 V112 h40 v208 z" />
          <path d="M336 112 l28 -48 28 48 z" fill="#4b2fd6" />
        </g>
        <path d="M278 320 v-40 q18 -26 36 0 v40 z" fill="#1b1440" />
        <path d="M-20 340 Q120 250 250 316 Q340 356 420 300 V420 H-20 Z" fill="#3fbf6f" />
      </>
    );
  if (scene === 'christmas')
    return (
      <>
        <rect width="400" height="400" fill="#1f3a6e" />
        {stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#fff" />)}
        <circle cx="322" cy="80" r="34" fill="#fff1b8" />
        <path d="M66 130 l46 70 h-24 l40 62 h-24 l38 58 H-10 l38 -58 H4 l40 -62 H20 Z" fill="#1f8a5b" />
        <g fill="#ffd93d"><circle cx="52" cy="230" r="7" /><circle cx="86" cy="190" r="7" /><circle cx="70" cy="286" r="7" /></g>
        <g fill="#ff5a5f"><path d="M318 290 h58 v54 h-58 z" /><path d="M340 280 h14 v64 h-14 z" fill="#ffd93d" /></g>
        <path d="M-20 346 Q90 306 200 342 Q310 376 420 326 V420 H-20 Z" fill="#fff" />
      </>
    );
  if (scene === 'dino')
    return (
      <>
        <rect width="400" height="400" fill="#ffc98f" />
        <path d="M250 330 L320 170 L348 170 L420 330 Z" fill="#a8603f" />
        <path d="M320 170 q14 26 28 0 z" fill="#ff5a5f" />
        <g fill="#fff" opacity=".8"><circle cx="336" cy="132" r="20" /><circle cx="362" cy="108" r="26" /></g>
        <path d="M28 330 q-4 -90 36 -128 q-10 -60 30 -66 q40 -2 34 30 h-28 q0 20 -6 34 q40 30 34 130 z" fill="#3fa96b" />
        <circle cx="100" cy="156" r="5" fill="#1b1440" />
        <path d="M-20 334 Q140 300 240 340 Q340 366 420 322 V420 H-20 Z" fill="#7cbf4a" />
      </>
    );
  if (scene === 'pirate')
    return (
      <>
        <rect width="400" height="400" fill="#8fd4ff" />
        <circle cx="66" cy="72" r="34" fill="#ffd93d" />
        <path d="M292 270 V92" stroke="#6b3b1f" strokeWidth="9" />
        <path d="M296 100 q84 40 4 112 z" fill="#fff" />
        <path d="M288 112 q-60 34 -4 90 z" fill="#f2effd" />
        <path d="M292 92 l44 14 -44 16 z" fill="#1b1440" />
        <path d="M208 250 h172 q-14 52 -58 58 h-60 q-42 -8 -54 -58 z" fill="#8a4f2a" />
        <path d="M0 292 q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 V400 H0 Z" fill="#1aa7c9" />
        <path d="M-20 358 Q120 318 260 354 Q340 376 420 352 V420 H-20 Z" fill="#ffe1a8" />
      </>
    );
  if (scene === 'jungle')
    return (
      <>
        <rect width="400" height="400" fill="#bfe8a0" />
        <path d="M56 400 q18 -200 -6 -320 M352 400 q-16 -180 8 -330" fill="none" stroke="#8a5a2f" strokeWidth="24" />
        <g fill="#2f9e5b"><circle cx="30" cy="56" r="70" /><circle cx="108" cy="30" r="52" /><circle cx="372" cy="50" r="76" /><circle cx="290" cy="24" r="48" /></g>
        <path d="M150 0 q-20 70 6 130 M250 0 q22 60 -2 108" fill="none" stroke="#1f7a46" strokeWidth="7" />
        <circle cx="322" cy="196" r="24" fill="#c67b3c" /><circle cx="322" cy="200" r="15" fill="#f6d3a8" />
        <g fill="#1b1440"><circle cx="315" cy="196" r="3" /><circle cx="329" cy="196" r="3" /></g>
        <path d="M-20 346 Q110 312 220 348 Q330 376 420 330 V420 H-20 Z" fill="#1f8a5b" />
      </>
    );
  return (
    <>
      <rect width="400" height="400" fill="#8fd4ff" />
      <g fill="#fff"><ellipse cx="86" cy="76" rx="50" ry="22" /><ellipse cx="118" cy="62" rx="34" ry="26" /><ellipse cx="322" cy="130" rx="46" ry="19" /></g>
      <g fill="#5c6fd6"><path d="M0 400 V250 h62 v150 z M70 400 V200 h56 v200 z M286 400 V226 h60 v174 z M352 400 V180 h48 v220 z" /></g>
      <g fill="#3d4ba8"><path d="M30 400 V300 h70 v100 z M140 400 V312 h64 v88 z M236 400 V286 h66 v114 z" /></g>
      <g fill="#ffd93d">
        {[84, 108].flatMap((x) => [216, 244, 272].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="11" height="14" />))}
        {[300, 326].flatMap((x) => [244, 272].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="11" height="14" />))}
      </g>
    </>
  );
}

const PLACE: Record<Scene, { y: number; s: number; r: number }> = {
  city: { y: 318, s: 1.3, r: 14 },
  space: { y: 334, s: 1.25, r: -6 },
  ocean: { y: 330, s: 1.2, r: 18 },
  castle: { y: 366, s: 1.2, r: 0 },
  christmas: { y: 362, s: 1.2, r: 0 },
  dino: { y: 364, s: 1.15, r: 0 },
  pirate: { y: 372, s: 1.15, r: 0 },
  jungle: { y: 364, s: 1.2, r: -4 },
};

export function SceneArt({ scene, looks, label, className }: { scene: Scene; looks: Look[]; label: string; className?: string }) {
  const { y, s, r } = PLACE[scene];
  return (
    // Two layers: the background crops to fill the frame, the heroes always stay whole.
    <svg role="img" aria-label={label} className={className ? `scene ${className}` : 'scene'}>
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
        <Background scene={scene} />
      </svg>
      <svg viewBox="0 40 400 360" preserveAspectRatio="xMidYMax meet">
        {looks.map((look, i) => (
          <Kid key={i} look={look} x={200 + (i - (looks.length - 1) / 2) * (looks.length > 2 ? 122 : 144)} y={y} s={looks.length > 2 ? s * 0.74 : s} r={r} />
        ))}
      </svg>
    </svg>
  );
}

// Stands in for the family's own snapshot on the little tilted print.
export function PhotoStub({ look }: { look: Look }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill="#e9e5f7" />
      <path d="M14 100 Q16 68 50 68 Q84 68 86 100 Z" fill={look.suit} opacity=".75" />
      <circle cx="50" cy="44" r="23" fill={look.skin} />
      <path d="M26 42 Q24 14 50 16 Q78 14 74 42 Q60 30 50 30 Q34 30 26 42 Z" fill={look.hair} />
      <g fill={INK}><circle cx="42" cy="45" r="2.5" /><circle cx="58" cy="45" r="2.5" /></g>
      <path d="M43 54 Q50 60 57 54" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
