// Ilustrações em SVG usadas enquanto as fotografias reais não são
// adicionadas em /public/images. Leves, nítidas e na paleta da marca.

const Defs = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFF6E2" />
      <stop offset="1" stopColor="#FBE3AE" />
    </linearGradient>
    <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#CF9653" />
      <stop offset="1" stopColor="#98632F" />
    </linearGradient>
    <linearGradient id={`${id}-plate`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#F1E4CC" />
    </linearGradient>
    <radialGradient id={`${id}-ball`} cx="0.38" cy="0.32" r="0.75">
      <stop offset="0" stopColor="#FBE3A0" />
      <stop offset="0.55" stopColor="#E9B566" />
      <stop offset="1" stopColor="#B97836" />
    </radialGradient>
    <linearGradient id={`${id}-bread`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#E7AE62" />
      <stop offset="1" stopColor="#A5672E" />
    </linearGradient>
    <linearGradient id={`${id}-cup`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#EADCC2" />
    </linearGradient>
    <radialGradient id={`${id}-coffee`} cx="0.45" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#B07A47" />
      <stop offset="0.5" stopColor="#6E4527" />
      <stop offset="1" stopColor="#4A2D18" />
    </radialGradient>
    <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
      <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
    </radialGradient>
    <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" />
    </filter>
  </defs>
)

const Ball = ({ x, y, r, id }) => (
  <g>
    <ellipse cx={x + r * 0.1} cy={y + r * 0.82} rx={r * 0.95} ry={r * 0.28} fill="#6b4425" opacity="0.22" />
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-ball)`} />
    <ellipse cx={x - r * 0.32} cy={y - r * 0.38} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity="0.45" />
    <circle cx={x + r * 0.3} cy={y + r * 0.1} r={r * 0.06} fill="#9c6129" opacity="0.5" />
    <circle cx={x - r * 0.1} cy={y + r * 0.35} r={r * 0.05} fill="#9c6129" opacity="0.45" />
  </g>
)

const Cup = ({ x, y, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="58" rx="96" ry="30" fill="#6b4425" opacity="0.18" />
    <ellipse cx="0" cy="48" rx="92" ry="28" fill={`url(#${id}-plate)`} />
    <ellipse cx="0" cy="44" rx="60" ry="16" fill="#E7D7BA" />
    <path d="M58 -18 C96 -22 100 30 58 30" fill="none" stroke="#E4D3B5" strokeWidth="14" strokeLinecap="round" />
    <path d="M-62 -40 L62 -40 L52 30 C48 46 -48 46 -52 30 Z" fill={`url(#${id}-cup)`} />
    <ellipse cx="0" cy="-40" rx="62" ry="18" fill="#F7EEDD" />
    <ellipse cx="0" cy="-38" rx="54" ry="14" fill={`url(#${id}-coffee)`} />
    <ellipse cx="-14" cy="-41" rx="18" ry="4" fill="#E9C58F" opacity="0.6" />
    <path d="M-20 -70 C-34 -92 -6 -104 -20 -128" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
    <path d="M14 -66 C0 -88 28 -100 14 -124" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
  </g>
)

const Loaf = ({ x, y, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="6" cy="46" rx="118" ry="20" fill="#6b4425" opacity="0.2" />
    <path d="M-112 30 C-120 -40 -40 -66 0 -66 C40 -66 120 -40 112 30 C100 52 -100 52 -112 30 Z" fill={`url(#${id}-bread)`} />
    <path d="M-60 -38 C-48 -20 -44 -4 -46 12 M-14 -50 C-2 -30 2 -12 0 8 M34 -46 C46 -28 50 -10 48 8" stroke="#F7D69A" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.85" />
    <path d="M-80 -30 C-60 -52 -30 -58 -6 -58" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.3" />
  </g>
)

const Croissant = ({ x, y, s = 1, r = 0, id }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx="0" cy="30" rx="88" ry="14" fill="#6b4425" opacity="0.2" />
    <path d="M-86 18 C-80 -10 -50 -14 -40 -4 C-30 -40 30 -40 40 -4 C50 -14 80 -10 86 18 C60 10 50 20 40 22 C20 30 -20 30 -40 22 C-50 20 -60 10 -86 18 Z" fill={`url(#${id}-bread)`} />
    <path d="M-40 -4 C-30 8 -28 18 -30 26 M0 -30 C6 -8 6 10 0 28 M40 -4 C30 8 28 18 30 26" stroke="#F4CC8A" strokeWidth="5" strokeLinecap="round" fill="none" />
  </g>
)

const Berliner = ({ x, y, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="6" cy="58" rx="112" ry="22" fill="#6b4425" opacity="0.22" />
    <path d="M-104 30 C-108 -50 108 -50 104 30 C96 62 -96 62 -104 30 Z" fill={`url(#${id}-bread)`} />
    <path d="M-104 30 C-80 44 80 44 104 30 C100 44 92 52 80 56 C40 66 -40 66 -80 56 C-92 52 -100 44 -104 30 Z" fill="#F7E2B8" />
    <path d="M-70 -18 C-40 -40 20 -44 56 -26" stroke="#FCE7B9" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M96 4 C112 0 122 12 114 22 C108 30 96 24 96 4 Z" fill="#C6453B" />
    {[[-60, -20], [-30, -32], [0, -36], [30, -30], [60, -18], [-44, -4], [-12, -14], [20, -10], [48, -2], [-74, 6], [76, 8], [0, 6]].map(([px, py], i) => (
      <circle key={i} cx={px} cy={py} r="3.2" fill="#fff" opacity="0.9" />
    ))}
  </g>
)

const scenes = {
  breakfast: (id) => (
    <>
      <rect width="600" height="600" fill={`url(#${id}-wall)`} />
      <ellipse cx="470" cy="90" rx="220" ry="160" fill={`url(#${id}-glow)`} />
      <path d="M0 300 L600 270 L600 600 L0 600 Z" fill={`url(#${id}-wood)`} />
      <path d="M0 360 L600 335 M0 440 L600 420 M0 525 L600 510" stroke="#7d4f24" strokeWidth="2" opacity="0.25" />
      <rect x="40" y="470" width="220" height="150" rx="16" transform="rotate(-8 150 545)" fill="#FFE8A8" />
      <path d="M52 492 L250 462 M58 520 L256 490" stroke="#F6D77A" strokeWidth="6" transform="rotate(-8 150 545)" />
      <Loaf id={id} x={330} y={300} s={0.95} />
      <ellipse cx="220" cy="470" rx="160" ry="56" fill="#6b4425" opacity="0.18" />
      <ellipse cx="216" cy="458" rx="156" ry="56" fill={`url(#${id}-plate)`} />
      <ellipse cx="216" cy="452" rx="118" ry="40" fill="#F4E8D3" />
      <Ball id={id} x={160} y={436} r={30} />
      <Ball id={id} x={222} y={428} r={32} />
      <Ball id={id} x={282} y={440} r={29} />
      <Ball id={id} x={190} y={470} r={31} />
      <Ball id={id} x={254} y={474} r={30} />
      <Cup id={id} x={470} y={410} s={0.95} />
      <Croissant id={id} x={470} y={545} s={0.85} r={-6} />
    </>
  ),
  paodequeijo: (id) => (
    <>
      <rect width="600" height="600" fill="#FFF3D6" />
      <ellipse cx="300" cy="120" rx="320" ry="180" fill={`url(#${id}-glow)`} />
      <ellipse cx="300" cy="420" rx="260" ry="110" fill="#6b4425" opacity="0.16" />
      <ellipse cx="300" cy="400" rx="256" ry="110" fill={`url(#${id}-plate)`} />
      <ellipse cx="300" cy="392" rx="206" ry="84" fill="#F4E8D3" />
      {[[200, 360, 44], [292, 344, 46], [384, 360, 44], [160, 420, 42], [250, 420, 46], [344, 422, 46], [430, 418, 42], [300, 470, 40]].map(([x, y, r], i) => (
        <Ball key={i} id={id} x={x} y={y} r={r} />
      ))}
    </>
  ),
  berliner: (id) => (
    <>
      <rect width="600" height="600" fill="#FFF0F0" />
      <rect width="600" height="600" fill="#FFF3D6" opacity="0.7" />
      <ellipse cx="160" cy="110" rx="260" ry="170" fill={`url(#${id}-glow)`} />
      <ellipse cx="300" cy="440" rx="250" ry="96" fill="#6b4425" opacity="0.15" />
      <ellipse cx="300" cy="424" rx="246" ry="96" fill={`url(#${id}-plate)`} />
      <Berliner id={id} x={220} y={360} s={1.05} />
      <Berliner id={id} x={390} y={410} s={0.95} />
      {[[120, 470], [470, 330], [500, 470], [90, 380], [520, 400]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#fff" />
      ))}
    </>
  ),
  bakery: (id) => (
    <>
      <rect width="600" height="600" fill={`url(#${id}-wall)`} />
      <ellipse cx="120" cy="80" rx="260" ry="170" fill={`url(#${id}-glow)`} />
      <path d="M0 330 L600 300 L600 600 L0 600 Z" fill={`url(#${id}-wood)`} />
      <rect x="70" y="350" width="460" height="170" rx="26" fill="#B9793A" />
      <rect x="70" y="342" width="460" height="160" rx="26" fill="#D9A262" />
      <circle cx="520" cy="420" r="10" fill="#B9793A" />
      <g transform="rotate(-14 300 330)">
        <rect x="90" y="300" width="380" height="54" rx="27" fill={`url(#${id}-bread)`} />
        <path d="M140 312 l26 30 M200 310 l26 32 M260 310 l26 32 M320 310 l26 32 M380 312 l24 30" stroke="#F7D69A" strokeWidth="7" strokeLinecap="round" />
      </g>
      <Loaf id={id} x={210} y={420} s={0.9} />
      <Croissant id={id} x={410} y={440} s={0.9} r={8} />
      <Ball id={id} x={350} y={500} r={26} />
      <Ball id={id} x={400} y={510} r={24} />
    </>
  ),
  interior: (id) => (
    <>
      <rect width="600" height="600" fill="#FFF8EC" />
      <rect x="0" y="0" width="600" height="360" fill={`url(#${id}-wall)`} />
      <rect x="380" y="60" width="170" height="210" rx="14" fill="#fff" opacity="0.75" />
      <path d="M465 60 V270 M380 165 H550" stroke="#F1DDB2" strokeWidth="8" />
      <rect x="60" y="70" width="230" height="150" rx="14" fill="#5A4130" />
      <path d="M90 110 H230 M90 140 H260 M90 170 H200" stroke="#FFE8A8" strokeWidth="7" strokeLinecap="round" opacity="0.8" />
      {[130, 300, 470].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="40" stroke="#98632F" strokeWidth="3" />
          <path d={`M${x - 34} 70 Q${x} 26 ${x + 34} 70 Z`} fill="#F6D77A" />
          <ellipse cx={x} cy="80" rx="60" ry="22" fill="#FFE8A8" opacity="0.5" />
        </g>
      ))}
      <rect x="0" y="360" width="600" height="240" fill="#98632F" />
      <rect x="0" y="350" width="600" height="26" fill="#C58B45" />
      <rect x="60" y="250" width="320" height="110" rx="10" fill="#fff" opacity="0.55" />
      <Loaf id={id} x={130} y={318} s={0.42} />
      <Croissant id={id} x={230} y={326} s={0.5} />
      <Ball id={id} x={310} y={330} r={16} />
      <Ball id={id} x={345} y={334} r={15} />
      <path d="M500 350 C470 300 520 260 500 220 C540 250 560 300 530 350 Z" fill="#8DAA6B" />
      <rect x="486" y="330" width="56" height="40" rx="8" fill="#FFF8EC" />
      <rect x="90" y="420" width="420" height="10" rx="5" fill="#C58B45" opacity="0.5" />
      <rect x="90" y="480" width="420" height="10" rx="5" fill="#C58B45" opacity="0.35" />
    </>
  ),
}

export default function Illustration({ art = 'breakfast', className = '', title }) {
  const id = `il-${art}`
  const scene = scenes[art] ?? scenes.breakfast
  return (
    <svg
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <Defs id={id} />
      {scene(id)}
    </svg>
  )
}
