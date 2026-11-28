'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import AddressLink from '@/components/AddressLink';
import Icon from '@/components/Icon';
import { COMPANY } from '@/lib/company.mjs';
import './StaticMap.css';

// Plan du quartier du cabinet : une image hébergée sur le site (aucun service tiers chargé, donc ni cookie
// ni bannière). Fond de carte © contributeurs OpenStreetMap (ODbL), teinté aux couleurs du site.
// Le repère est placé sur le 23 boulevard Clemenceau (48 % / 50 % de l'image).
const PIN = { left: '48%', top: '50%' };

export default function StaticMap({ height = 420 }) {
  const reduce = useReducedMotion();

  return (
    <figure className="oz-map" style={{ '--map-h': `${height}px` }}>
      <AddressLink className="oz-map-frame" ariaLabel={`Ouvrir l’itinéraire vers ${COMPANY.addressInline}`}>
        <Image
          src="/images/carte-cabinet-marcq.webp"
          alt={`Plan du quartier du Pont de Marcq : le cabinet Orizia Courtage se trouve ${COMPANY.addressInline}`}
          fill
          sizes="(max-width: 900px) 100vw, 900px"
          style={{ objectFit: 'cover', objectPosition: '48% 50%' }}
        />

        <span className="oz-map-pin" style={PIN} aria-hidden="true">
          {!reduce && [0, 1].map((i) => (
            <motion.span
              key={i}
              className="oz-map-pulse"
              initial={{ scale: 0.4, opacity: 0.55 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 0.9 + i * 1.2, ease: 'easeOut' }}
            />
          ))}
          <motion.span
            className="oz-map-marker"
            initial={reduce ? false : { y: -60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.2 }}
          >
            <svg viewBox="0 0 32 42" width="38" height="50">
              <path d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 42 16 42s16-14.5 16-26.3C32 7 24.8 0 16 0Z" fill="#1b1d1a" />
              <circle cx="16" cy="15.5" r="6.5" fill="#b3ddcb" />
            </svg>
          </motion.span>
        </span>

        <motion.span
          className="oz-map-card"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          <strong>Orizia Courtage</strong>
          <span>{COMPANY.address.street}<br />{COMPANY.address.postalCode} {COMPANY.address.city}</span>
          <span className="oz-map-cta"><Icon name="map-pin" /> Itinéraire</span>
        </motion.span>
      </AddressLink>
      <figcaption className="oz-map-credit">
        Fond de carte © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">contributeurs OpenStreetMap</a>
      </figcaption>
    </figure>
  );
}
