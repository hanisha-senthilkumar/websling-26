import { motion, useScroll, useTransform } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '8%', top: '18%', size: 5, color: '#e11d48', dur: '7s', delay: '0s' },
  { id: 2, left: '22%', top: '68%', size: 4, color: '#ffffff', dur: '9s', delay: '1.2s' },
  { id: 3, left: '36%', top: '28%', size: 6, color: '#ff1e42', dur: '11s', delay: '0.5s' },
  { id: 4, left: '49%', top: '82%', size: 4, color: '#e11d48', dur: '8s', delay: '2.1s' },
  { id: 5, left: '63%', top: '16%', size: 5, color: '#ffffff', dur: '10s', delay: '0.8s' },
  { id: 6, left: '74%', top: '54%', size: 7, color: '#e11d48', dur: '12s', delay: '1.7s' },
  { id: 7, left: '88%', top: '32%', size: 4, color: '#ff1e42', dur: '7.5s', delay: '2.6s' },
  { id: 8, left: '92%', top: '76%', size: 5, color: '#ffffff', dur: '9.5s', delay: '0.4s' },
  { id: 9, left: '15%', top: '44%', size: 3, color: '#ff1e42', dur: '6.8s', delay: '1.9s' },
  { id: 10, left: '56%', top: '41%', size: 4, color: '#ffffff', dur: '8.6s', delay: '3.1s' }
];

function CrawlingSpider({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left Legs */}
      <g stroke="#09090d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="anim-leg-a" d="M28 28 L16 16 L8 20" />
        <path className="anim-leg-b" d="M27 32 L12 29 L6 35" />
        <path className="anim-leg-a" d="M27 36 L14 43 L8 52" />
        <path className="anim-leg-b" d="M29 40 L20 53 L17 60" />
      </g>
      {/* Right Legs */}
      <g stroke="#09090d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="anim-leg-b" d="M36 28 L48 16 L56 20" />
        <path className="anim-leg-a" d="M37 32 L52 29 L58 35" />
        <path className="anim-leg-b" d="M37 36 L50 43 L56 52" />
        <path className="anim-leg-a" d="M35 40 L44 53 L47 60" />
      </g>
      {/* Body */}
      <ellipse cx="32" cy="39" rx="7.5" ry="10" fill="#09090d" stroke="#e11d48" strokeWidth="1.5" />
      <circle cx="32" cy="25" r="5.2" fill="#09090d" stroke="#e11d48" strokeWidth="1.2" />
      {/* Glowing Red Cyber Eyes & Core */}
      <circle cx="30" cy="23.5" r="1.3" fill="#ff1e42" />
      <circle cx="34" cy="23.5" r="1.3" fill="#ff1e42" />
      <polygon points="32,33 34.5,39 32,44 29.5,39" fill="#ff1e42" />
    </svg>
  );
}

export default function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const latticeY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);

  return (
    <>
      <div className="animated-bg-root" aria-hidden="true">
        <motion.div className="animated-bg-orb animated-bg-orb--top" style={{ y: orbY }} />
        <motion.div className="animated-bg-orb animated-bg-orb--mid" style={{ y: latticeY }} />
        <div className="animated-bg-orb animated-bg-orb--bot" />

        {/* Moving SVG Spider-Web Lattice */}
        <motion.svg
          className="animated-bg-lattice anim-web-drift"
          style={{ y: latticeY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <g stroke="#e11d48" strokeOpacity="0.28" strokeWidth="1">
            {/* Web Hub 1 */}
            <circle cx="240" cy="220" r="80" />
            <circle cx="240" cy="220" r="160" />
            <circle cx="240" cy="220" r="240" />
            <line x1="0" y1="220" x2="480" y2="220" />
            <line x1="240" y1="0" x2="240" y2="460" />
            <line x1="40" y1="20" x2="440" y2="420" />
            <line x1="440" y1="20" x2="40" y2="420" />

            {/* Web Hub 2 */}
            <circle cx="1180" cy="640" r="90" />
            <circle cx="1180" cy="640" r="180" />
            <circle cx="1180" cy="640" r="270" />
            <line x1="900" y1="640" x2="1440" y2="640" />
            <line x1="1180" y1="360" x2="1180" y2="900" />
            <line x1="960" y1="420" x2="1400" y2="860" />
            <line x1="1400" y1="420" x2="960" y2="860" />
          </g>
        </motion.svg>

        {/* Floating Tech Particles */}
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="floating-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 12px ${p.color}`,
              '--dur': p.dur,
              '--delay': p.delay
            }}
          />
        ))}
      </div>

      {/* Crawling Spider traversing the screen */}
      <div className="crawling-spider-layer" aria-hidden="true">
        <div className="crawling-spider-unit anim-crawling-spider">
          <CrawlingSpider size={42} />
        </div>
      </div>
    </>
  );
}
