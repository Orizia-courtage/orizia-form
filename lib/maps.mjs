import { COMPANY } from './company.mjs';

// Liens « itinéraire » vers l'adresse du cabinet.
// Ordinateur : Google Maps. iPhone / iPad : Plans (Apple Maps). Android : l'application de cartes par défaut (geo:).
const { latitude: LAT, longitude: LON } = COMPANY.geo;
const LABEL = 'Orizia Courtage';
const ADDRESS = COMPANY.addressInline;

// Fiche d'établissement Google d'Orizia Courtage (identifiant « cid » permanent de la fiche).
export const GOOGLE_BUSINESS_PROFILE = 'https://www.google.com/maps?cid=13249083445412049974';

export const MAP_LINKS = {
  google: GOOGLE_BUSINESS_PROFILE,
  apple: `https://maps.apple.com/?q=${encodeURIComponent(LABEL)}&address=${encodeURIComponent(ADDRESS)}&ll=${LAT},${LON}`,
  android: `geo:${LAT},${LON}?q=${encodeURIComponent(`${ADDRESS} (${LABEL})`)}`,
};

/** Lien adapté à l'appareil ; côté serveur (pas de navigator), Google Maps. */
export function mapLinkFor(nav) {
  if (!nav) return MAP_LINKS.google;
  const ua = nav.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
  if (isIOS) return MAP_LINKS.apple;
  if (/Android/i.test(ua)) return MAP_LINKS.android;
  return MAP_LINKS.google;
}
