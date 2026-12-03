export default function SpiderHeroMask() {
  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hero-spider-mask-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="maskRedGrad" cx="62%" cy="42%" r="68%">
          <stop offset="0%" stopColor="#ff2442" />
          <stop offset="48%" stopColor="#c8102e" />
          <stop offset="85%" stopColor="#6e0717" />
          <stop offset="100%" stopColor="#140408" />
        </radialGradient>
        <linearGradient id="maskShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#050507" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#050507" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {/* Head / Neck Silhouette peeking from left */}
      <path
        d="M-10 38 C78 24, 158 58, 198 122 C226 168, 224 226, 186 266 C158 296, 118 310, 74 328 L-10 340 Z"
        fill="url(#maskRedGrad)"
      />
      <path
        d="M-10 38 C78 24, 158 58, 198 122 C226 168, 224 226, 186 266 C158 296, 118 310, 74 328 L-10 340 Z"
        fill="url(#maskShade)"
      />

      {/* Suit Facial Webbing Lines */}
      <g stroke="#09090d" strokeOpacity="0.72" strokeWidth="2.2" fill="none">
        {/* Radial lines from nose bridge */}
        <path d="M168 182 Q125 112 72 42" />
        <path d="M168 182 Q104 136 22 92" />
        <path d="M168 182 Q92 176 4 176" />
        <path d="M168 182 Q100 222 18 260" />
        <path d="M168 182 Q122 256 76 318" />
        <path d="M168 182 Q188 120 176 92" />
        <path d="M168 182 Q204 180 214 198" />

        {/* Concentric web arcs */}
        <path d="M126 124 Q102 152 104 182 Q104 214 128 240" />
        <path d="M90 88 Q58 134 58 180 Q60 228 94 274" />
        <path d="M52 54 Q16 116 18 178 Q20 242 58 304" />
      </g>

      {/* Original angular visor lenses on the red webbed mask */}
      <g stroke="#07070a" strokeWidth="5" strokeLinejoin="round">
        <path d="M67 143 Q92 124 123 136 L140 153 Q125 172 91 169 Q75 165 65 153Z" fill="#07070a" />
        <path d="M130 144 Q153 128 181 139 L199 155 Q181 172 151 168 Q138 164 128 154Z" fill="#07070a" />
      </g>
      <g fill="#f7f7fa" stroke="#dc143c" strokeWidth="1.6">
        <path d="M76 145 Q96 132 118 140 L130 153 Q116 164 93 161 Q82 159 74 152Z" />
        <path d="M139 146 Q157 136 178 143 L190 155 Q176 164 155 161 Q145 159 137 153Z" />
      </g>
      <g stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1">
        <path d="M83 146 117 156M94 139 104 161M148 147 180 157M159 140 167 162" />
      </g>

      {/* Subtle Shoulder / Collar Black-Red Tech Seam */}
      <path
        d="M-6 292 C52 284, 114 294, 160 326 L-6 340 Z"
        fill="#07070a"
        fillOpacity="0.92"
      />
    </svg>
  );
}
