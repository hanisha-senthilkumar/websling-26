export default function SpectelepathyIllustration() {
  return (
    <svg
      viewBox="0 0 220 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="event-illustration-inner"
      role="img"
      aria-label="Spectelepathy Team Developers and Laptop Website Interface Illustration"
    >
      {/* Telepathy / Collaboration Arcs */}
      <path d="M36 62 Q110 10 184 62" stroke="#dc143c" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M46 142 Q110 176 174 142" stroke="#09090d" strokeWidth="1.8" strokeDasharray="4 4" />

      {/* Top Code Sync Hub */}
      <rect x="84" y="10" width="52" height="22" rx="11" fill="#09090d" stroke="#dc143c" strokeWidth="1.6" />
      <text x="97" y="25" fill="#ff1e42" fontFamily="monospace" fontSize="11" fontWeight="800">
        &lt;/&gt;
      </text>

      {/* Center Laptop with Website UI (echoing reference image card 2!) */}
      <g transform="translate(46, 52)">
        <rect x="8" y="0" width="112" height="74" rx="7" fill="#09090d" stroke="#dc143c" strokeWidth="2.4" />
        <rect x="14" y="6" width="100" height="62" rx="3.5" fill="#14141d" />
        {/* Large </> inside laptop */}
        <text x="41" y="45" fill="#dc143c" fontFamily="monospace" fontSize="24" fontWeight="900">
          &lt;/&gt;
        </text>
        {/* Laptop Base */}
        <path d="M0 76 H128 L120 86 H8 L0 76 Z" fill="#09090d" />
        <rect x="48" y="79" width="32" height="3.5" rx="2" fill="#dc143c" />
      </g>

      {/* Developer 1 (Left) */}
      <g transform="translate(6, 72)">
        <circle cx="20" cy="18" r="11" fill="#09090d" stroke="#dc143c" strokeWidth="2" />
        <circle cx="17" cy="17" r="1.5" fill="#ffffff" />
        <circle cx="23" cy="17" r="1.5" fill="#ffffff" />
        <path d="M5 48 C5 34, 35 34, 35 48 Z" fill="#09090d" />
        <rect x="10" y="38" width="20" height="4" rx="2" fill="#dc143c" />
      </g>

      {/* Developer 2 (Right) */}
      <g transform="translate(174, 72)">
        <circle cx="20" cy="18" r="11" fill="#09090d" stroke="#dc143c" strokeWidth="2" />
        <circle cx="17" cy="17" r="1.5" fill="#ffffff" />
        <circle cx="23" cy="17" r="1.5" fill="#ffffff" />
        <path d="M5 48 C5 34, 35 34, 35 48 Z" fill="#09090d" />
        <rect x="10" y="38" width="20" height="4" rx="2" fill="#dc143c" />
      </g>

      {/* Bottom Team Sync Badge */}
      <rect x="52" y="150" width="116" height="24" rx="8" fill="#ffffff" stroke="#09090d" strokeWidth="2" />
      <circle cx="69" cy="162" r="4.5" fill="#09090d" />
      <circle cx="84" cy="162" r="4.5" fill="#dc143c" />
      <line x1="73" y1="162" x2="80" y2="162" stroke="#09090d" strokeWidth="1.8" />
      <text x="95" y="166" fill="#09090d" fontFamily="monospace" fontSize="10" fontWeight="800">
        TEAM SYNC
      </text>
    </svg>
  );
}
