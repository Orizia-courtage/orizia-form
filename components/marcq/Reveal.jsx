'use client';

import { motion, useReducedMotion } from 'motion/react';

// Apparition douce au défilement (désactivée si l'utilisateur limite les animations).
export default function Reveal({ children, delay = 0, y = 24, as = 'div', className, style }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) return <Tag className={className} style={style}>{children}</Tag>;
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
