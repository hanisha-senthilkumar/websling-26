import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function StorybookCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const inFormInput = Boolean(target?.closest('input, textarea, select'));
      if (inFormInput) {
        setVisible(false);
        setHoveringInteractive(false);
        return;
      }

      const isInteractive = Boolean(
        target?.closest('a, button, [role="button"], .event-card-ref')
      );
      setHoveringInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reduceMotion, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      className={`storybook-cursor-ring${hoveringInteractive ? ' is-active' : ''}`}
      style={{
        x: smoothX,
        y: smoothY,
        opacity: visible ? 1 : 0
      }}
      aria-hidden="true"
    >
      <span className="storybook-cursor-dot" />
    </motion.div>
  );
}
