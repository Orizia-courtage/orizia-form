'use client';

import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Icon from '@/components/Icon';

// FAQ dépliable. Les réponses restent dans le HTML (lisibles par les moteurs), seule leur hauteur est animée.
export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <div className="oz-faq">
      {items.map(({ q, r }, i) => {
        const isOpen = open === i;
        const panelId = `${base}-p${i}`;
        return (
          <div key={q} className={`oz-faq-item${isOpen ? ' is-open' : ''}`}>
            <button type="button" className="oz-faq-q" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{q}</span>
              <motion.span className="oz-faq-icon" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
                <Icon name="plus" />
              </motion.span>
            </button>
            <motion.div
              id={panelId}
              role="region"
              className="oz-faq-a"
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <p>{r}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
