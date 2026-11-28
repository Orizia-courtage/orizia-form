import Link from 'next/link';
import Icon from '@/components/Icon';
import CtaPresence from '@/components/CtaPresence';
import CreditWarning from '@/components/CreditWarning';
import StaticMap from '@/components/StaticMap';
import AddressLink from '@/components/AddressLink';
import MarcqHero from '@/components/marcq/MarcqHero';
import ZoneMap from '@/components/marcq/ZoneMap';
import Reveal from '@/components/marcq/Reveal';
import FaqAccordion from '@/components/marcq/FaqAccordion';
import { ROBOTS } from '@/lib/indexing.mjs';
import { shareMetadata } from '@/lib/share.mjs';
import { COMPANY, CREDIT_STATUS } from '@/lib/company.mjs';
import { MAP_LINKS } from '@/lib/maps.mjs';
import './marcq.css';

const PATH = '/courtier-marcq-en-baroeul';
const URL = `${COMPANY.url}${PATH}`;
const ORG_ID = `${COMPANY.url}/#organization`;
const LOCAL_LINE = 'Basée à Marcq-en-Barœul, rendez-vous en visio, au cabinet ou chez vous partout dans les Hauts-de-France.';

export const metadata = {
  ...shareMetadata('courtier-marcq-en-baroeul'),
  alternates: { canonical: URL },
  robots: ROBOTS,
};

const VILLES = ['Marcq-en-Barœul', 'Lille', 'La Madeleine', 'Mouvaux', 'Wasquehal', 'Bondues', 'Croix', 'Lambersart', 'Roubaix', 'Tourcoing', "Villeneuve-d'Ascq"];
const DEPARTEMENTS = ['Nord', 'Pas-de-Calais', 'Somme', 'Oise', 'Aisne'];

const FORMULES = [
  { icon: 'building-2', titre: 'Au cabinet', sous: 'Marcq-en-Barœul', desc: `Je vous reçois ${COMPANY.addressInline}, sur rendez-vous, pour faire le point de vive voix.` },
  { icon: 'car', titre: 'Chez vous', sous: 'Partout dans les Hauts-de-France', desc: 'Je me déplace à votre domicile dans le Nord, le Pas-de-Calais, la Somme, l’Oise et l’Aisne.' },
  { icon: 'laptop', titre: 'En visio ou par téléphone', sous: 'Partout en France', desc: 'Sans vous déplacer : le lien de visioconférence vous est envoyé par e-mail.' },
];

const ETAPES = [
  { icon: 'message-circle', titre: 'On fait connaissance', desc: 'Un premier échange sans engagement pour comprendre votre projet et votre situation.' },
  { icon: 'file-text', titre: 'J’étudie votre dossier', desc: 'Je compare les offres des banques et des assureurs, et je vous présente les plus adaptées.' },
  { icon: 'pen-line', titre: 'Je vous accompagne jusqu’à la signature', desc: 'Je négocie pour vous et je reste votre interlocutrice jusqu’au bout.' },
];

const SERVICES = [
  { icon: 'landmark', title: 'Financer', href: '/financer', text: 'Crédit immobilier, regroupement de crédits, prêt personnel, rachat de soulte : je compare les offres de plus de 40 banques pour votre projet.' },
  { icon: 'shield-check', title: 'Assurer', href: '/assurer', text: 'Assurance emprunteur, habitation, auto et moto : je mets les assureurs en concurrence et je m’occupe des démarches de changement de contrat.' },
  { icon: 'chart-column', title: 'Investir', href: '/investir', text: 'Assurance vie, PER, SCPI, crowdfunding : je construis avec vous une stratégie adaptée à vos objectifs et à votre profil.' },
];

const FAQ = [
  {
    q: 'Où se trouve le cabinet Orizia Courtage ?',
    r: `Le cabinet se trouve ${COMPANY.addressInline}, dans le quartier du Pont de Marcq. Je vous reçois sur rendez-vous du lundi au vendredi, de 9h à 18h.`,
  },
  {
    q: 'Pouvez-vous vous déplacer chez moi ?',
    r: 'Oui. Je me déplace à domicile partout dans les Hauts-de-France : métropole lilloise, Nord, Pas-de-Calais, Somme, Oise et Aisne. Nous pouvons aussi échanger en visio ou par téléphone.',
  },
  {
    q: 'Faut-il venir au cabinet pour monter son dossier ?',
    r: 'Non. Vous pouvez venir au cabinet, me recevoir chez vous ou faire tout le parcours en visio et par téléphone. Les documents se transmettent en ligne, de façon sécurisée.',
  },
  {
    q: 'Intervenez-vous en dehors des Hauts-de-France ?',
    r: 'Oui, en visioconférence et par téléphone : j’accompagne des clients partout en France.',
  },
  {
    q: 'Combien coûte un rendez-vous ?',
    r: 'Le premier rendez-vous est un échange de découverte, sans engagement. Les frais et modalités de l’accompagnement sont présentés de manière transparente avant tout engagement.',
  },
];

// Données structurées : la page décrit l'entreprise déjà déclarée sur l'accueil (même @id), sans en créer une seconde.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: 'Courtier à Marcq-en-Barœul — Orizia Courtage',
      description: LOCAL_LINE,
      inLanguage: 'fr-FR',
      isPartOf: { '@id': `${COMPANY.url}/#website` },
      about: { '@id': ORG_ID },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${COMPANY.url}/images/photo-cindy-gp.webp` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: COMPANY.url },
        { '@type': 'ListItem', position: 2, name: 'Courtier à Marcq-en-Barœul', item: URL },
      ],
    },
    {
      '@type': ['FinancialService', 'LocalBusiness', 'InsuranceAgency'],
      '@id': ORG_ID,
      name: 'Orizia Courtage',
      url: COMPANY.url,
      telephone: COMPANY.phoneE164,
      image: `${COMPANY.url}/images/photo-cindy-gp.webp`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.address.street,
        postalCode: COMPANY.address.postalCode,
        addressLocality: COMPANY.address.city,
        addressRegion: COMPANY.address.region,
        addressCountry: COMPANY.address.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: COMPANY.geo.latitude, longitude: COMPANY.geo.longitude },
      hasMap: MAP_LINKS.google,
      areaServed: [
        { '@type': 'State', name: 'Hauts-de-France' },
        ...DEPARTEMENTS.map((name) => ({ '@type': 'AdministrativeArea', name })),
        ...VILLES.map((name) => ({ '@type': 'City', name })),
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQ.map(({ q, r }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
    },
  ],
};

export default function CourtierMarcqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="oz-marcq">

        <MarcqHero localLine={LOCAL_LINE} />

        {/* ── TROIS FAÇONS DE SE RENCONTRER ── */}
        <section className="oz-sec">
          <div className="oz-sec-inner">
            <Reveal className="oz-sec-head">
              <span className="fin-badge"><Icon name="handshake" /> Rendez-vous</span>
              <h2>Au cabinet, chez vous ou en visio</h2>
              <p>Vous choisissez la formule qui vous convient. Le suivi est le même dans tous les cas.</p>
            </Reveal>
            <div className="oz-formules">
              {FORMULES.map((f, i) => (
                <Reveal key={f.titre} delay={i * 0.1} className="oz-formule">
                  <span className="oz-formule-icon"><Icon name={f.icon} /></span>
                  <h3>{f.titre}</h3>
                  <span className="oz-formule-sous">{f.sous}</span>
                  <p>{f.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── ZONE D'INTERVENTION ── */}
        <section className="oz-sec oz-sec--wash">
          <div className="oz-sec-inner oz-zone">
            <Reveal className="oz-zone-text">
              <span className="fin-badge"><Icon name="car" /> Zone d’intervention</span>
              <h2>Je me déplace partout dans les Hauts-de-France</h2>
              <p>
                Depuis mon cabinet de Marcq-en-Barœul, je viens à votre rencontre dans les cinq départements de la région.
                Pour les clients plus éloignés, la visio permet de travailler ensemble partout en France.
              </p>
              <ul className="oz-chips" aria-label="Départements">
                {DEPARTEMENTS.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className="oz-zone-sub">Dans la métropole lilloise :</p>
              <ul className="oz-chips oz-chips--light" aria-label="Communes de la métropole lilloise">
                {VILLES.map((v) => <li key={v}><Icon name="map-pin" /> {v}</li>)}
              </ul>
            </Reveal>
            <Reveal className="oz-zone-map" delay={0.1}>
              <ZoneMap />
            </Reveal>
          </div>
        </section>

        {/* ── OÙ ME TROUVER ── */}
        <section className="oz-sec">
          <div className="oz-sec-inner oz-where">
            <Reveal className="oz-where-text">
              <span className="fin-badge"><Icon name="map-pin" /> Où me trouver</span>
              <h2>Le cabinet, au Pont de Marcq</h2>
              <p>
                <AddressLink className="oz-link-strong">{COMPANY.addressInline}</AddressLink>
              </p>
              <ul className="oz-where-list">
                <li><Icon name="clock" /> Du lundi au vendredi, 9h–18h, sur rendez-vous</li>
                <li><Icon name="phone" /> <a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phone}</a></li>
                <li><Icon name="map-pin" /> Quartier du Pont de Marcq, près de la rue Nationale</li>
              </ul>
              <AddressLink className="fin-btn-secondary oz-where-btn"><Icon name="map-pin" /> Ouvrir l’itinéraire</AddressLink>
            </Reveal>
            <Reveal className="oz-where-map" delay={0.1}>
              <StaticMap />
            </Reveal>
          </div>
        </section>

        {/* ── COMMENT ÇA SE PASSE ── */}
        <section className="oz-sec oz-sec--wash">
          <div className="oz-sec-inner">
            <Reveal className="oz-sec-head">
              <span className="fin-badge"><Icon name="sparkles" /> Comment ça se passe</span>
              <h2>Trois étapes, une seule interlocutrice</h2>
            </Reveal>
            <ol className="oz-steps">
              {ETAPES.map((e, i) => (
                <Reveal as="li" key={e.titre} delay={i * 0.12} className="oz-step">
                  <span className="oz-step-num">{i + 1}</span>
                  <span className="oz-step-icon"><Icon name={e.icon} /></span>
                  <h3>{e.titre}</h3>
                  <p>{e.desc}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="oz-sec">
          <div className="oz-sec-inner">
            <Reveal className="oz-sec-head">
              <span className="fin-badge">Mes services</span>
              <h2>Crédit, assurance et placements</h2>
              <p>
                Je ne suis liée à aucune banque ni à aucun assureur par un contrat d’exclusivité.
                Je compare le marché pour rechercher la solution adaptée à votre situation.
              </p>
            </Reveal>
            <div className="oz-services">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.1}>
                  <Link href={s.href} className="oz-service">
                    <span className="oz-formule-icon"><Icon name={s.icon} /></span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <span className="oz-service-link">Découvrir <Icon name="arrow-right" /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="oz-sec oz-sec--wash">
          <div className="oz-sec-inner oz-sec-inner--narrow">
            <Reveal className="oz-sec-head">
              <span className="fin-badge">Questions fréquentes</span>
              <h2>Vos questions sur votre courtier à Marcq-en-Barœul</h2>
            </Reveal>
            <FaqAccordion items={FAQ} />
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="fin-cta fin-cta--plain" style={{ background: 'var(--orizia-light)' }}>
          <div className="fin-cta-inner">
            <CtaPresence />
            <h2>Parlons de votre projet</h2>
            <p>{LOCAL_LINE} Premier rendez-vous sans engagement.</p>
            <div className="fin-hero-btns" style={{ justifyContent: 'center' }}>
              <Link href="/contact#calendrier" className="fin-btn-primary"><Icon name="calendar-days" /> Prendre rendez-vous</Link>
            </div>
            <p style={{ fontSize: '0.75rem', maxWidth: 540, margin: '24px auto 0' }}>
              <CreditWarning />
              Aucun versement de quelque nature que ce soit ne peut être exigé d’un particulier, avant l’obtention d’un ou plusieurs prêts d’argent.{' '}
              {CREDIT_STATUS}{' '}
              <Link href="/mentions-legales" style={{ color: '#3e7f68' }}>Mentions légales</Link>.
            </p>
          </div>
        </section>

      </main>
    </>
  );
}
