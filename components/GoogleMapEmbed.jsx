'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';
import { COMPANY } from '@/lib/company.mjs';

// Carte Google de l'adresse du cabinet.
// Chargée seulement au clic : Google Maps dépose des cookies et reçoit l'adresse IP du visiteur,
// ce qui demande son accord (recommandations CNIL sur les contenus tiers intégrés).
const QUERY = encodeURIComponent(`Orizia Courtage, ${COMPANY.addressInline}`);
const EMBED_URL = `https://www.google.com/maps?q=${QUERY}&output=embed&hl=fr`;
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${QUERY}`;

export default function GoogleMapEmbed({ height = 360 }) {
  const [shown, setShown] = useState(false);

  return (
    <div>
      <div style={{ position: 'relative', width: '100%', height, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(45,106,95,0.15)', background: 'var(--orizia-light, #eef5f1)' }}>
        {shown ? (
          <iframe
            title={`Carte : ${COMPANY.addressInline}`}
            src={EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
            <span style={{ fontSize: '2rem', color: '#3e7f68' }}><Icon name="map-pin" /></span>
            <strong>{COMPANY.addressInline}</strong>
            <button type="button" className="fin-btn-primary" onClick={() => setShown(true)}>
              <Icon name="map-pin" /> Afficher la carte Google
            </button>
            <span style={{ fontSize: '0.75rem', opacity: 0.7, maxWidth: 420 }}>
              En affichant la carte, vous acceptez que Google Maps dépose des cookies et reçoive votre adresse IP.
            </span>
          </div>
        )}
      </div>
      <p style={{ marginTop: 10, fontSize: '0.85rem' }}>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#3e7f68', fontWeight: 700 }}>
          Ouvrir l’itinéraire dans Google Maps <Icon name="arrow-right" />
        </a>
      </p>
    </div>
  );
}
