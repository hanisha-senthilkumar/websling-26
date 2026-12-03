export default function SpiderLogo({ size = 76, variant = 'hero' }) {
  const isDark = variant === 'dark';
  const ringStroke = isDark ? '#ffffff' : '#09090d';
  const spiderFill = isDark ? '#ffffff' : '#09090d';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="WebSling 2026 Spider Logo"
    >
      <defs>
        <radialGradient id={`wsGlow-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff1e42" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ff1e42" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="60" r="54" fill={`url(#wsGlow-${variant})`} />

      {/* Hexagonal Cyber Web Outer Frame */}
      <polygon
        points="60,8 105,34 105,86 60,112 15,86 15,34"
        stroke={ringStroke}
        strokeWidth="3"
        fill={isDark ? '#0b0b10' : '#ffffff'}
      />
      <polygon
        points="60,18 96,39 96,81 60,102 24,81 24,39"
        stroke="#e11d48"
        strokeWidth="1.6"
        strokeDasharray="6 4"
      />

      {/* Web Radial Spokes */}
      <line x1="60" y1="8" x2="60" y2="112" stroke="#e11d48" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="15" y1="34" x2="105" y2="86" stroke="#e11d48" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="105" y1="34" x2="15" y2="86" stroke="#e11d48" strokeOpacity="0.45" strokeWidth="1.2" />

      {/* Code Brackets flanking the spider */}
      <path d="M35 49 L25 60 L35 71" stroke="#e11d48" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M85 49 L95 60 L85 71" stroke="#e11d48" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Spider Legs */}
      <g stroke={spiderFill} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M54 53 L41 38 L33 44" />
        <path d="M52 59 L37 54 L29 63" />
        <path d="M53 65 L39 72 L34 83" />
        <path d="M56 71 L47 86 L44 95" />

        <path d="M66 53 L79 38 L87 44" />
        <path d="M68 59 L83 54 L91 63" />
        <path d="M67 65 L81 72 L86 83" />
        <path d="M64 71 L73 86 L76 95" />
      </g>

      {/* Spider Abdomen & Thorax */}
      <ellipse cx="60" cy="68" rx="9.5" ry="12.5" fill={spiderFill} />
      <circle cx="60" cy="51" r="6.5" fill={spiderFill} />

      {/* Red Cyber Hourglass & Eyes */}
      <polygon points="60,61 64,68 60,75 56,68" fill="#ff1e42" />
      <circle cx="57.6" cy="49.5" r="1.4" fill="#ff1e42" />
      <circle cx="62.4" cy="49.5" r="1.4" fill="#ff1e42" />
    </svg>
  );
}
