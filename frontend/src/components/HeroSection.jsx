import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

function TopRightWebSvg() {
  return (
    <svg
      className="hero-corner-web-tr anim-web-drift"
      viewBox="0 0 360 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="#0f172a" strokeOpacity="0.22" strokeWidth="1.4">
        <line x1="360" y1="0" x2="30" y2="28" />
        <line x1="360" y1="0" x2="65" y2="120" />
        <line x1="360" y1="0" x2="135" y2="205" />
        <line x1="360" y1="0" x2="225" y2="275" />
        <line x1="360" y1="0" x2="325" y2="310" />

        <path d="M270 8 Q282 42 268 48 Q296 76 286 84 Q320 104 316 114 Q346 118 350 124" />
        <path d="M196 14 Q216 70 194 78 Q242 124 226 136 Q282 170 274 184 Q326 198 338 206" />
        <path d="M114 20 Q144 98 118 110 Q184 176 164 192 Q242 238 232 256 Q306 278 326 292" />
        <path
          d="M42 26 Q82 126 65 120 Q146 212 135 205 Q225 275 225 275 Q306 300 325 310"
          stroke="#e11d48"
          strokeOpacity="0.28"
        />
      </g>
    </svg>
  );
}

function HangingSpiderSvg({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="#b91c1c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path className="anim-leg-a" d="M27 30 L13 18 L6 24" />
        <path className="anim-leg-b" d="M26 36 L10 34 L4 42" />
        <path className="anim-leg-a" d="M26 42 L11 50 L6 60" />
        <path className="anim-leg-b" d="M28 48 L18 61 L15 69" />

        <path className="anim-leg-b" d="M37 30 L51 18 L58 24" />
        <path className="anim-leg-a" d="M38 36 L54 34 L60 42" />
        <path className="anim-leg-b" d="M38 42 L53 50 L58 60" />
        <path className="anim-leg-a" d="M36 48 L46 61 L49 69" />
      </g>
      <ellipse cx="32" cy="28" rx="8.5" ry="11" fill="#dc143c" stroke="#09090d" strokeWidth="1.5" />
      <circle cx="32" cy="44" r="5.5" fill="#09090d" stroke="#dc143c" strokeWidth="1.2" />
      <circle cx="30" cy="45.5" r="1.3" fill="#ffffff" />
      <circle cx="34" cy="45.5" r="1.3" fill="#ffffff" />
    </svg>
  );
}

function LightCitySkyline() {
  return (
    <svg
      className="hero-skyline-light-svg"
      viewBox="0 0 1440 190"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 190 V135 H56 V108 H108 V142 H164 V88 H218 V128 H274 V95 H336 V146 H392 V76 H448 V130 H508 V105 H568 V142 H624 V82 H680 V128 H736 V100 H794 V140 H852 V92 H912 V132 H976 V84 H1036 V126 H1098 V60 H1148 V122 H1206 V102 H1244 V42 H1262 V18 H1270 V42 H1292 V104 H1346 V136 H1398 V108 H1440 V190 Z"
        fill="#cbd5e1"
        fillOpacity="0.46"
      />
    </svg>
  );
}

function HeroWaveRibbons() {
  return (
    <svg
      className="hero-wave-ribbons"
      viewBox="0 0 1440 210"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left Red & Black sweeping curves */}
      <path
        d="M0 78 C220 74, 410 156, 700 185 L0 210 Z"
        fill="#dc143c"
      />
      <path
        d="M0 112 C210 110, 420 170, 680 198 L0 210 Z"
        fill="#09090d"
      />

      {/* Right Red & Black sweeping curves */}
      <path
        d="M1440 36 C1220 96, 1020 162, 740 192 L1440 210 Z"
        fill="#dc143c"
      />
      <path
        d="M1440 76 C1220 128, 1020 176, 760 202 L1440 210 Z"
        fill="#09090d"
      />

      {/* Bottom warm paper blend arch behind cards */}
      <path
        d="M0 178 Q720 122 1440 178 L1440 210 L0 210 Z"
        fill="#fbf8f3"
      />
    </svg>
  );
}

function TypewriterWord({ word, wordIndex, reduceMotion, className }) {
  const startDelay = [1.15, 1.74, 2.43][wordIndex];

  return (
    <span className={`hero-tagline-word ${className}`} aria-hidden="true">
      {Array.from(word).map((character, characterIndex) => (
        <motion.span
          className="hero-tagline-character"
          key={`${character}-${characterIndex}`}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.18, delay: startDelay + characterIndex * 0.045 }}
        >
          {character}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const skylineY = useTransform(scrollY, [0, 480], [0, 36]);
  const contentY = useTransform(scrollY, [0, 480], [0, 52]);

  const handleScrollToEvents = () => {
    const target = document.getElementById('events');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero-section" id="hero">
      {/* Top-Left Diagonal Black/Red Swoosh & Spider-Hero Close-up */}
      <motion.div
        className="hero-left-swoosh-wrap"
        initial={{ x: -90, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg className="hero-left-swoosh-bg" viewBox="0 0 420 380" fill="none" aria-hidden="true">
          <path d="M0 0 H390 C285 38, 196 142, 152 292 L0 365 Z" fill="#dc143c" />
          <path d="M0 0 H355 C255 34, 174 134, 132 282 L0 348 Z" fill="#08080b" />
        </svg>
      </motion.div>

      {/* Top-Right Animated Spider Web */}
      <TopRightWebSvg />

      {/* Hanging Animated Spider on Right */}
      <div className="hero-hanging-spider-wrap" aria-hidden="true">
        <div className="hero-web-thread anim-thread-stretch" />
        <div className="anim-hanging-spider">
          <HangingSpiderSvg size={48} />
        </div>
      </div>

      {/* Centered Hero Branding */}
      <motion.div
        className="hero-content"
        style={{ y: reduceMotion ? 0 : contentY }}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="hero-presenter"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          <span className="hero-presenter-line" />
          <span className="hero-presenter-pill">
            <span className="presenter-star">✦</span> CSE-B presents
          </span>
          <span className="hero-presenter-line" />
        </motion.div>

        {/* Main WebSling 2026 Lockup with Sweeping Orbital Arc & Hanging Red Spider */}
        <motion.div
          className="hero-wordmark-wrap"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -2, 0] }}
          transition={reduceMotion ? { duration: 0 } : {
            opacity: { duration: 0.55, delay: 0.1 },
            scale: { duration: 0.65, delay: 0.1, ease: 'easeOut' },
            y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
          }}
        >
          {/* Hanging Spider right above the S */}
          <motion.div
            className="hero-wordmark-spider anim-hanging-spider"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            aria-hidden="true"
          >
            <div className="wordmark-spider-thread" />
            <HangingSpiderSvg size={32} />
          </motion.div>

          {/* Sweeping Red & Black Orbital Swoosh */}
          <motion.svg
            className="hero-orbital-swoosh"
            viewBox="0 0 760 200"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            aria-hidden="true"
          >
            <path
              d="M42 126 C18 168, 170 184, 380 144 C595 102, 742 38, 696 18 C662 4, 540 24, 412 58"
              stroke="#dc143c"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M452 48 C565 18, 672 4, 704 20 C730 34, 678 68, 594 98"
              stroke="#09090d"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </motion.svg>

          <h1 className="hero-title">
            <motion.span
              className="hero-title-web"
              initial={reduceMotion ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeOut', delay: 0.12 }}
            >
              Web
            </motion.span>
            <motion.span
              className="hero-title-sling"
              initial={reduceMotion ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeOut', delay: 0.18 }}
            >
              Sling
            </motion.span>
          </h1>

          <motion.div
            className="hero-year-sub"
            initial={reduceMotion ? false : { y: 20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: 0.88 }}
          >
            2026
          </motion.div>
        </motion.div>

        <div className="hero-tagline-plain" role="text" aria-label="Code, Create, Compete">
          <TypewriterWord word="Code" wordIndex={0} reduceMotion={reduceMotion} className="hero-tagline-word--code" />
          <motion.span
            className="hero-tagline-dot"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: 1.55 }}
          />
          <TypewriterWord word="Create" wordIndex={1} reduceMotion={reduceMotion} className="hero-tagline-word--create" />
          <motion.span
            className="hero-tagline-dot"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: 2.24 }}
          />
          <TypewriterWord word="Compete" wordIndex={2} reduceMotion={reduceMotion} className="hero-tagline-word--compete" />
          <span className="hero-tagline-cursor" aria-hidden="true" />
        </div>

        <motion.button
          type="button"
          className="hero-circle-arrow"
          onClick={handleScrollToEvents}
          aria-label="Scroll to events"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: 2.9 }}
          whileHover={reduceMotion ? undefined : { scale: 1.1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        >
          <ArrowDown size={20} className="hero-scroll-arrow" />
        </motion.button>
      </motion.div>

      {/* Light City Skyline Behind Bottom Waves */}
      <motion.div className="hero-skyline-wrap" style={{ y: reduceMotion ? 0 : skylineY }}>
        <LightCitySkyline />
      </motion.div>

      {/* Dynamic Sweeping Black & Red Wave Ribbons */}
      <HeroWaveRibbons />
    </section>
  );
}
