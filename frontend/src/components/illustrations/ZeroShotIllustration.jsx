export default function ZeroShotIllustration() {
  return (
    <svg
      viewBox="0 0 220 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="event-illustration-inner"
      role="img"
      aria-label="Zero Shot AI Brain, Prompt Engineering and Dashboard Illustration"
    >
      {/* Top Prompt Pill */}
      <rect x="10" y="10" width="122" height="24" rx="7" fill="#09090d" stroke="#dc143c" strokeWidth="1.6" />
      <text x="19" y="26" fill="#ff1e42" fontFamily="monospace" fontSize="11" fontWeight="800">
        &gt;_
      </text>
      <text x="38" y="26" fill="#ffffff" fontFamily="monospace" fontSize="10" fontWeight="600">
        prompt: UI
      </text>

      {/* AI Brain on Left */}
      <g transform="translate(8, 48)">
        <path
          d="M42 12 C26 12, 16 24, 16 39 C9 43, 8 56, 15 64 C11 75, 20 87, 32 88 C38 94, 48 96, 56 90 C66 94, 79 88, 82 76 C90 70, 91 56, 84 48 C89 36, 81 20, 67 18 C61 12, 50 10, 42 12 Z"
          fill="#09090d"
          stroke="#dc143c"
          strokeWidth="2.4"
        />
        <line x1="49" y1="16" x2="49" y2="88" stroke="#dc143c" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M27 38 H39 L44 45" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M23 58 H36 L42 52" stroke="#ff1e42" strokeWidth="2" strokeLinecap="round" />
        <path d="M71 38 H59 L54 45" stroke="#ff1e42" strokeWidth="2" strokeLinecap="round" />
        <path d="M75 58 H62 L56 52" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="27" cy="38" r="2.8" fill="#ff1e42" />
        <circle cx="71" cy="38" r="2.8" fill="#ffffff" />
      </g>

      {/* Neural Links to Dashboard */}
      <g stroke="#dc143c" strokeWidth="1.8" strokeDasharray="3 3">
        <path d="M96 76 L122 66" />
        <path d="M98 98 L122 98" />
        <path d="M96 120 L122 132" />
      </g>
      <circle cx="109" cy="71" r="3.5" fill="#dc143c" />
      <circle cx="110" cy="98" r="4" fill="#09090d" stroke="#dc143c" strokeWidth="1.5" />
      <circle cx="109" cy="126" r="3.5" fill="#dc143c" />

      {/* Mini AI Dashboard Card on Right */}
      <g transform="translate(122, 42)">
        <rect x="0" y="0" width="88" height="114" rx="10" fill="#ffffff" stroke="#09090d" strokeWidth="2.4" />
        <path d="M0 10 C0 4.48 4.48 0 10 0 H78 C83.52 0 88 4.48 88 10 V20 H0 V10 Z" fill="#09090d" />
        <circle cx="11" cy="10" r="2.8" fill="#ff1e42" />
        <circle cx="20" cy="10" r="2.8" fill="#ffffff" />
        <rect x="52" y="7" width="26" height="6" rx="3" fill="#dc143c" />

        {/* KPI tiles */}
        <rect x="8" y="28" width="33" height="22" rx="4" fill="#fee2e2" stroke="#dc143c" strokeWidth="1.2" />
        <rect x="47" y="28" width="33" height="22" rx="4" fill="#09090d" />

        {/* Chart bars */}
        <rect x="8" y="58" width="72" height="36" rx="5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
        <rect x="15" y="74" width="9" height="15" rx="1.5" fill="#09090d" />
        <rect x="28" y="67" width="9" height="22" rx="1.5" fill="#dc143c" />
        <rect x="41" y="71" width="9" height="18" rx="1.5" fill="#09090d" />
        <rect x="54" y="63" width="9" height="26" rx="1.5" fill="#ff1e42" />
        <rect x="67" y="69" width="8" height="20" rx="1.5" fill="#09090d" />

        <rect x="8" y="99" width="72" height="8" rx="4" fill="#09090d" />
      </g>

      {/* Code Brackets Badge */}
      <rect x="20" y="152" width="72" height="22" rx="6" fill="#ffffff" stroke="#09090d" strokeWidth="1.8" />
      <text x="31" y="167" fill="#dc143c" fontFamily="monospace" fontSize="11" fontWeight="800">
        &#123; AI &#125;
      </text>
    </svg>
  );
}
