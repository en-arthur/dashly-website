'use client';

import { MotionConfig, motion } from 'framer-motion';

export const EASE_OUT = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
};

/**
 * Wraps the application in MotionConfig so OS reduced-motion preferences are respected.
 */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Subtle fade-and-rise reveal when scrolled into view.
 */
export function FadeUp({ children, delay = 0, duration = 0.5, y = 18, className, style, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Container that staggers child StaggerItem elements when scrolled into view.
 */
export function StaggerList({
  children,
  stagger = 0.08,
  delayChildren = 0.05,
  className,
  role,
  'aria-label': ariaLabel,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      role={role}
      aria-label={ariaLabel}
    >
      {children}
    </motion.div>
  );
}

/**
 * Child item paired with StaggerList.
 */
export function StaggerItem({ children, className, role, y = 16, hoverY = 0 }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE_OUT },
        },
      }}
      whileHover={hoverY ? { y: hoverY, transition: { duration: 0.2, ease: EASE_OUT } } : undefined}
      className={className}
      role={role}
    >
      {children}
    </motion.div>
  );
}
