export default function AutoOpsIllustration() {
  return (
    <svg
      viewBox="0 0 220 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="event-illustration-inner"
      role="img"
      aria-label="AutoOps Half-White Half-Red Machine Learning Brain, Decision Tree and Algorithm Nodes"
    >
      {/* Neural / Decision Tree Branch Outputs on Right */}
      <g stroke="#09090d" strokeWidth="2.4" strokeLinecap="round">
        <path d="M138 66 L176 46" />
        <path d="M144 92 L184 92" />
        <path d="M138 118 L176 138" />
        <path d="M176 46 L196 34" stroke="#e11d48" />
        <path d="M176 138 L196 150" stroke="#e11d48" />
      </g>
      <circle cx="176" cy="46" r="6" fill="#09090d" />
      <circle cx="196" cy="34" r="5" fill="#e11d48" />
      <circle cx="184" cy="92" r="6.5" fill="#e11d48" stroke="#09090d" strokeWidth="2" />
      <circle cx="176" cy="138" r="6" fill="#09090d" />
      <circle cx="196" cy="150" r="5" fill="#e11d48" />

      {/* Left Half-White Brain (Algorithmic Logic) */}
      <path
        d="M90 22 C72 20, 56 31, 53 47 C41 51, 35 66, 42 79 C32 90, 34 111, 47 119 C46 136, 61 151, 78 148 C83 151, 88 151, 90 150 Z"
        fill="#ffffff"
        stroke="#09090d"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* White Brain Folds */}
      <g stroke="#09090d" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M74 40 C62 46, 61 60, 72 64" />
        <path d="M56 76 C66 76, 72 86, 62 94" />
        <path d="M76 102 C64 108, 63 124, 76 128" />
        <path d="M55 112 C52 124, 62 134, 72 134" />
      </g>

      {/* Right Half-Red Brain (ML Compute & Spider Tech Core) */}
      <path
        d="M90 22 C108 20, 124 31, 127 47 C139 51, 145 66, 138 79 C148 90, 146 111, 133 119 C134 136, 119 151, 102 148 C97 151, 92 151, 90 150 Z"
        fill="#dc143c"
        stroke="#09090d"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Red Brain Circuit Nodes */}
      <g stroke="#09090d" strokeWidth="2.2" strokeLinecap="round">
        <path d="M104 44 H116 L122 52" />
        <path d="M106 86 H124" />
        <path d="M104 124 H118 L124 116" />
      </g>
      <circle cx="104" cy="44" r="3.5" fill="#ffffff" stroke="#09090d" strokeWidth="1.5" />
      <circle cx="124" cy="86" r="4" fill="#ffffff" stroke="#09090d" strokeWidth="1.5" />
      <circle cx="104" cy="124" r="3.5" fill="#ffffff" stroke="#09090d" strokeWidth="1.5" />

      {/* Center Split Line & Automation Tag */}
      <line x1="90" y1="22" x2="90" y2="152" stroke="#09090d" strokeWidth="3" />
      <rect x="34" y="156" width="114" height="22" rx="6" fill="#09090d" />
      <text x="45" y="171" fill="#ffffff" fontFamily="monospace" fontSize="10.5" fontWeight="700">
        algo.train()
      </text>
    </svg>
  );
}
