'use client';

import { motion, useReducedMotion } from 'motion/react';
import geo from '@/data/hauts-de-france.json';

// Carte des Hauts-de-France (contours des départements : france-geojson, données IGN, Licence Ouverte),
// simplifiée et projetée en SVG par un script ponctuel. Le cabinet (Marcq-en-Barœul) rayonne vers les villes.
const VILLES = ['Lille', 'Dunkerque', 'Calais', 'Boulogne-sur-Mer', 'Arras', 'Valenciennes', 'Amiens', 'Saint-Quentin', 'Laon', 'Compiègne', 'Beauvais'];
const LABEL_LEFT = new Set(['Calais', 'Boulogne-sur-Mer', 'Dunkerque', 'Amiens', 'Beauvais']);

export default function ZoneMap() {
  const reduce = useReducedMotion();
  const [mx, my] = geo.villes['Marcq-en-Barœul'];
  const anim = (props) => (reduce ? {} : props);

  return (
    <svg viewBox={`-70 0 ${geo.w + 80} ${geo.h}`} className="oz-zone-svg" role="img" aria-label="Carte des Hauts-de-France : déplacements depuis Marcq-en-Barœul dans le Nord, le Pas-de-Calais, la Somme, l’Oise et l’Aisne">
      <defs>
        <radialGradient id="oz-zone-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6bb69b" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#6bb69b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {geo.departements.map((d, i) => (
        <motion.path
          key={d.code}
          d={d.d}
          className="oz-zone-dep"
          {...anim({
            initial: { opacity: 0, scale: 0.96 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true, amount: 0.3 },
            transition: { duration: 0.6, delay: i * 0.12 },
          })}
          style={{ transformOrigin: `${d.c[0]}px ${d.c[1]}px` }}
        />
      ))}

      {geo.departements.map((d) => (
        <text key={`l-${d.code}`} x={d.c[0]} y={d.c[1]} className="oz-zone-dep-label" textAnchor="middle">
          {d.nom}
        </text>
      ))}

      {VILLES.filter((v) => v !== 'Lille').map((v, i) => {
        const [x, y] = geo.villes[v];
        return (
          <motion.line
            key={`r-${v}`}
            x1={mx} y1={my} x2={x} y2={y}
            className="oz-zone-route"
            {...anim({
              initial: { pathLength: 0, opacity: 0 },
              whileInView: { pathLength: 1, opacity: 1 },
              viewport: { once: true, amount: 0.3 },
              transition: { duration: 0.9, delay: 0.7 + i * 0.08, ease: 'easeOut' },
            })}
          />
        );
      })}

      {VILLES.map((v, i) => {
        const [x, y] = geo.villes[v];
        const left = LABEL_LEFT.has(v);
        return (
          <motion.g
            key={`v-${v}`}
            {...anim({
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true, amount: 0.3 },
              transition: { duration: 0.4, delay: 1.2 + i * 0.06 },
            })}
          >
            <circle cx={x} cy={y} r="4" className="oz-zone-city" />
            {v !== 'Lille' && (
              <text x={x + (left ? -8 : 8)} y={y + 4} textAnchor={left ? 'end' : 'start'} className="oz-zone-city-label">{v}</text>
            )}
          </motion.g>
        );
      })}

      <circle cx={mx} cy={my} r="46" fill="url(#oz-zone-glow)" />
      {!reduce && [0, 1, 2].map((i) => (
        <motion.circle
          key={`p-${i}`}
          cx={mx} cy={my} r="10"
          className="oz-zone-pulse"
          initial={{ scale: 0.5, opacity: 0.7 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 3, repeat: Infinity, delay: i, ease: 'easeOut' }}
          style={{ transformOrigin: `${mx}px ${my}px` }}
        />
      ))}
      <circle cx={mx} cy={my} r="8" className="oz-zone-home" />
      <text x={mx + 14} y={my - 10} className="oz-zone-home-label">Marcq-en-Barœul</text>
    </svg>
  );
}
