'use client';

import { useSyncExternalStore } from 'react';
import { MAP_LINKS, mapLinkFor } from '@/lib/maps.mjs';

const noop = () => () => {};

// Adresse cliquable : Google Maps sur ordinateur, Plans sur iPhone, l'appli de cartes par défaut sur Android.
export default function AddressLink({ children, className, style, ariaLabel, ...rest }) {
  // Lien Google Maps au rendu serveur, puis celui de l'appareil une fois dans le navigateur.
  const href = useSyncExternalStore(noop, () => mapLinkFor(navigator), () => MAP_LINKS.google);
  const external = href.startsWith('https://www.google');
  return (
    <a
      href={href}
      className={className}
      style={style}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
