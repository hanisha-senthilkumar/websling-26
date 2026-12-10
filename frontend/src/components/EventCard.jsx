import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import ZeroShotIllustration from './illustrations/ZeroShotIllustration';
import SpectelepathyIllustration from './illustrations/SpectelepathyIllustration';
import AutoOpsIllustration from './illustrations/AutoOpsIllustration';

const ILLUSTRATIONS = {
  'zero-shot': ZeroShotIllustration,
  spectelepathy: SpectelepathyIllustration,
  autoops: AutoOpsIllustration
};

export default function EventCard({ event, index, onRegister, registeredTeamName }) {
  const reduceMotion = useReducedMotion();
  const Illustration = ILLUSTRATIONS[event.slug] || ZeroShotIllustration;
  const isBlackVariant = event.variant === 'black' || index === 1;
  const isZeroShot = event.slug === 'zero-shot';
  const delayClass = `anim-card-float-delay-${(index % 3) + 1}`;

  return (
    <motion.div
      className={`event-card-wrapper ${reduceMotion ? '' : `anim-card-float ${delayClass}`}`}
      initial={reduceMotion ? false : { opacity: 0, y: 46, x: index === 0 ? -18 : index === 2 ? 18 : 0 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : index * 0.14,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <article
        className={`event-card-ref ${
          isBlackVariant ? 'event-card-ref--black' : 'event-card-ref--red'
        }`}
      >
        {/* Geometric Corner Ribbons matching reference image */}
        <span
          className={`card-ribbon-bl ${isBlackVariant ? 'card-ribbon-bl--black' : 'card-ribbon-bl--red'}`}
          aria-hidden="true"
        />
        <span
          className={`card-ribbon-tr ${isBlackVariant ? 'card-ribbon-tr--black' : 'card-ribbon-tr--red'}`}
          aria-hidden="true"
        />

        {/* Subtle Inner Spider-Web Corner Watermark */}
        <svg className="event-card-web-bg" viewBox="0 0 160 160" fill="none" aria-hidden="true">
          <g stroke={isBlackVariant ? '#09090d' : '#dc143c'} strokeWidth="1.2">
            <circle cx="160" cy="0" r="34" />
            <circle cx="160" cy="0" r="68" />
            <circle cx="160" cy="0" r="102" />
            <circle cx="160" cy="0" r="136" />
            <line x1="160" y1="0" x2="22" y2="20" />
            <line x1="160" y1="0" x2="45" y2="85" />
            <line x1="160" y1="0" x2="96" y2="138" />
          </g>
        </svg>

        <div className="event-card-ref-inner">
          {/* Top Event Number Pill */}
          <div className="event-card-top">
            <span
              className={`event-ref-pill ${
                isBlackVariant ? 'event-ref-pill--black' : 'event-ref-pill--red'
              }`}
            >
              {event.code}
            </span>
            {registeredTeamName && (
              <span className="event-registered-badge" title={`Registered squad: ${registeredTeamName}`}>
                ✓ {registeredTeamName}
              </span>
            )}
          </div>

          {/* Split Title Left + Custom Logo/Illustration Right (like reference image) */}
          <div className="event-ref-hero-row">
            <h3 className="event-ref-title">
              <span className={`event-ref-title-first${isZeroShot ? ' event-ref-title-first--zero' : ''}`}>
                {event.titleFirst || event.title}
              </span>
              {event.titleSecond && (
                <span className={`event-ref-title-second${isZeroShot ? ' event-ref-title-second--zero' : ''}`}>
                  {event.titleSecond}
                </span>
              )}
            </h3>

            <div className="event-ref-logo-box">
              <Illustration />
            </div>
          </div>

          {/* Centered Event Description */}
          <p className="event-ref-desc">{event.description}</p>
        </div>

        {/* Bottom Divider + Date + Register Pill Button */}
        <div className="event-ref-footer">
          <span className="event-ref-date">
            <Calendar size={15} />
            <span>{event.dateLabel || event.timing}</span>
          </span>

          <motion.button
            type="button"
            className={`event-ref-btn ${
              isBlackVariant ? 'event-ref-btn--black' : 'event-ref-btn--red'
            }`}
            onClick={() => onRegister(event)}
            whileHover={reduceMotion ? undefined : { scale: 1.04 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          >
            <span>{registeredTeamName ? 'Register Another' : 'Register'}</span>
            <ArrowRight size={15} />
          </motion.button>
        </div>
      </article>
    </motion.div>
  );
}
