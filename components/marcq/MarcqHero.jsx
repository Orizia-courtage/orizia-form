'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import AddressLink from '@/components/AddressLink';
import ContactPopup from '@/components/ContactPopup';
import Icon from '@/components/Icon';
import { COMPANY } from '@/lib/company.mjs';

const ease = [0.22, 0.61, 0.36, 1];

const TRUST = [
  { icon: 'shield-check', text: `ORIAS n° ${COMPANY.oriasNumber}` },
  { icon: 'landmark', text: '40+ banques comparées' },
  { icon: 'badge-check', text: '20 ans d’expérience' },
  { icon: 'circle-check', text: 'Premier rendez-vous sans engagement' },
];

export default function MarcqHero({ localLine }) {
  const reduce = useReducedMotion();
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: reduce ? 0 : 0.1 } },
  };
  const item = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
  const float = (delay, dist = 8) => (reduce ? {} : {
    animate: { y: [0, -dist, 0] },
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay },
  });

  return (
    <section className="oz-mh">
      {!reduce && (
        <div className="oz-mh-blobs" aria-hidden="true">
          <motion.span className="oz-mh-blob oz-mh-blob--a" animate={{ x: [0, 40, -10, 0], y: [0, -30, 20, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.span className="oz-mh-blob oz-mh-blob--b" animate={{ x: [0, -30, 20, 0], y: [0, 25, -15, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
      )}

      <div className="oz-mh-inner">
        <nav aria-label="Fil d’Ariane" className="oz-mh-crumb">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Courtier à Marcq-en-Barœul</span>
        </nav>

        <div className="oz-mh-grid">
          <motion.div className="oz-mh-text" variants={container} initial="hidden" animate="show">
            <motion.span variants={item} className="fin-badge"><Icon name="map-pin" /> Marcq-en-Barœul · 59700</motion.span>
            <motion.h1 variants={item} className="oz-mh-title">
              Votre courtier{' '}<br />à <em>Marcq-en-Barœul</em>
            </motion.h1>
            <motion.p variants={item} className="oz-mh-lead">{localLine}</motion.p>
            <motion.p variants={item} className="oz-mh-desc">
              Je suis Cindy Urbansky, fondatrice d’Orizia Courtage. Installée à Marcq-en-Barœul depuis plus de 10 ans,
              je vous accompagne pour votre crédit, vos assurances et vos placements, avec une seule interlocutrice
              du premier échange à la signature.
            </motion.p>

            <motion.div variants={item} className="oz-mh-contact">
              <AddressLink className="oz-mh-contact-item">
                <Icon name="map-pin" />
                <span><strong>{COMPANY.address.street}</strong><small>{COMPANY.address.postalCode} {COMPANY.address.city} · Itinéraire</small></span>
              </AddressLink>
              <a href={`tel:${COMPANY.phoneE164}`} className="oz-mh-contact-item">
                <Icon name="phone" />
                <span><strong>{COMPANY.phone}</strong><small>Lun–Ven, 9h–18h</small></span>
              </a>
            </motion.div>

            <motion.div variants={item} className="oz-mh-actions">
              <motion.span whileHover={reduce ? undefined : { y: -2 }} whileTap={reduce ? undefined : { scale: 0.97 }} style={{ display: 'inline-flex' }}>
                <Link href="/contact#calendrier" className="fin-btn-primary"><Icon name="calendar-days" /> Prendre rendez-vous</Link>
              </motion.span>
              <ContactPopup label="M'écrire" icon="mail" className="fin-btn-secondary" />
            </motion.div>

            <motion.ul variants={item} className="oz-mh-trust" aria-label="En bref">
              {TRUST.map((t) => (
                <li key={t.text}><Icon name={t.icon} /> {t.text}</li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            className="oz-mh-visual"
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
          >
            <div className="oz-mh-photo">
              <Image
                src="/images/photo-cindy-gp.webp"
                alt="Cindy Urbansky, courtière indépendante à Marcq-en-Barœul"
                fill
                priority
                quality={90}
                sizes="(max-width: 900px) 80vw, 420px"
                style={{ objectFit: 'cover', objectPosition: '50% 20%' }}
              />
            </div>
            <motion.div className="oz-mh-float oz-mh-float--top" {...float(0)}>
              <span className="oz-mh-float-icon"><Icon name="map-pin" /></span>
              <span><strong>Au cabinet</strong><small>Pont de Marcq</small></span>
            </motion.div>
            <motion.div className="oz-mh-float oz-mh-float--mid" {...float(1.2, 10)}>
              <span className="oz-mh-float-icon"><Icon name="car" /></span>
              <span><strong>Chez vous</strong><small>Hauts-de-France</small></span>
            </motion.div>
            <motion.div className="oz-mh-float oz-mh-float--bottom" {...float(2.4)}>
              <span className="oz-mh-float-icon"><Icon name="laptop" /></span>
              <span><strong>En visio</strong><small>Partout en France</small></span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
