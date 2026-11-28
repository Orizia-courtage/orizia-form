import { shareMetadata } from '@/lib/share.mjs';
import Link from 'next/link';
import Image from 'next/image';
import ContactSujetsFilter from '@/components/ContactSujetsFilter';
import DispoStatus from '@/components/DispoStatus';
import ScrollButton from '@/components/ScrollButton';

import Icon from '@/components/Icon';
import StaticMap from '@/components/StaticMap';
import AddressLink from '@/components/AddressLink';
import { COMPANY } from '@/lib/company.mjs';
export const metadata = {
  ...shareMetadata('contact'),
  alternates: { canonical: 'https://www.orizia-courtage.fr/contact' },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.orizia-courtage.fr' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.orizia-courtage.fr/contact' },
      ],
    },
    {
      '@type': 'ContactPage',
      '@id': 'https://www.orizia-courtage.fr/contact#webpage',
      url: 'https://www.orizia-courtage.fr/contact',
      name: 'Contacter Orizia Courtage',
      inLanguage: 'fr-FR',
      about: { '@id': 'https://www.orizia-courtage.fr/#organization' },
      mainEntity: { '@id': 'https://www.orizia-courtage.fr/#organization' },
    },
  ],
};

const MOYENS = [
  {
    icon: 'calendar-days',
    title: 'Prendre rendez-vous',
    desc: 'Choisissez un créneau directement dans mon agenda. Au cabinet à Marcq-en-Barœul, en visio ou par téléphone.',
    cta: 'Réserver un créneau',
    href: '#calendrier',
    primary: true,
    detail: 'Réponse sous 24h',
    color: '#3e7f68',
    bg: 'rgba(45,106,95,0.06)',
  },
  {
    icon: 'phone',
    title: 'Appeler directement',
    desc: 'Pour une question rapide ou un premier contact sans formalité.',
    cta: '07 77 25 97 06',
    href: 'tel:+33777259706',
    primary: false,
    detail: 'Lun–Ven 9h–18h',
    color: '#a87a2c',
    bg: 'rgba(168,122,44,0.06)',
  },
  {
    icon: 'message-circle',
    title: 'WhatsApp',
    desc: 'Envoyez un message à votre rythme. Je réponds dans la journée.',
    cta: 'Écrire sur WhatsApp',
    href: 'https://wa.me/33777259706',
    primary: false,
    detail: 'Réponse le jour même',
    color: '#3e7f68',
    bg: 'rgba(62,127,104,0.06)',
    external: true,
  },
  {
    icon: 'mail',
    title: 'Par email',
    desc: 'Pour toute demande écrite, pièces jointes ou questions détaillées.',
    cta: 'cindy.urbansky@orizia-courtage.fr',
    href: 'mailto:cindy.urbansky@orizia-courtage.fr',
    primary: false,
    detail: 'Réponse sous 24h',
    color: '#3e7f68',
    bg: 'rgba(62,127,104,0.06)',
  },
];

const FAQ_CONTACT = [
  {
    q: 'Y a-t-il des frais pour le premier rendez-vous ?',
    r: 'Le premier rendez-vous est un échange de découverte, sans engagement. Les frais et modalités de l\'accompagnement sont présentés de manière transparente avant tout engagement.',
  },
  {
    q: 'En combien de temps puis-je obtenir un rendez-vous ?',
    r: 'Généralement sous 24 à 48h selon les disponibilités. Pour les demandes urgentes (offre immobilière acceptée, optimisation fiscale de fin d\'année), précisez-le dans votre message — votre demande sera traitée en priorité.',
  },
  {
    q: 'Les rendez-vous se font-ils en présentiel ?',
    r: 'Je vous reçois au cabinet à Marcq-en-Barœul, je me déplace chez vous partout dans les Hauts-de-France, ou nous échangeons en visioconférence ou par téléphone, où que vous soyez en France.',
  },
  {
    q: 'Quels documents préparer avant le rendez-vous ?',
    r: 'Aucun document n\'est nécessaire pour le premier rendez-vous. C\'est un échange pour comprendre votre situation et vos objectifs. Les pièces justificatives ne sont demandées qu\'à partir de l\'étape de montage de dossier.',
  },
  {
    q: 'Puis-je être accompagné sur plusieurs sujets à la fois ?',
    r: 'Tout à fait. En tant que courtière généraliste, je peux vous accompagner simultanément sur un crédit immobilier, une assurance vie et un PER — avec une vision patrimoniale globale cohérente.',
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <main>

        {/* -- HERO -- */}
        <section className="inv-hero">
          <div className="inv-hero-bg-overlay" />
          <div className="inv-hero-inner">
            <nav aria-label="breadcrumb" className="inv-hero-breadcrumb">
              <Link href="/">Accueil</Link>
              <span className="inv-hero-breadcrumb-sep">›</span>
              <span>Contact</span>
            </nav>
            <div className="inv-hero-layout">
              <div className="inv-hero-text">
                <span className="inv-hero-badge"><Icon name="zap" /> Réponse sous 24h</span>
                <h1 className="inv-hero-title" style={{ color: 'var(--orizia-accent)' }}>
                  Parlons de<br />
                  <em className="inv-hero-em" style={{ color: '#3e7f68', fontStyle: 'normal' }}>votre projet</em>
                </h1>
                <p className="inv-hero-desc" style={{ color: 'var(--orizia-dark)', opacity: 0.75 }}>
                  Crédit immobilier, assurance, investissement — j'analyse votre situation
                  et je vous propose une solution adaptée. Premier rendez-vous{' '}
                  <strong style={{ color: 'var(--orizia-accent)' }}>sans engagement</strong>,
                  en visio, par téléphone ou à Marcq-en-Barœul.
                </p>
                <div className="inv-hero-trust" style={{ borderTopColor: 'rgba(26,61,53,0.1)', paddingTop: 20, marginTop: 8 }}>
                  <div className="inv-hero-trust-item" style={{ color: 'var(--orizia-dark)', opacity: 0.55 }}>
                    <span className="inv-hero-trust-dot" />
                    Modalités transparentes · Sans engagement
                  </div>
                  <div className="inv-hero-trust-item" style={{ color: 'var(--orizia-dark)', opacity: 0.55 }}>
                    <span className="inv-hero-trust-dot" />
                    Réponse sous 24h
                  </div>
                  <div className="inv-hero-trust-item" style={{ color: 'var(--orizia-dark)', opacity: 0.55 }}>
                    <span className="inv-hero-trust-dot" />
                    En visio ou à Marcq-en-Barœul
                  </div>
                </div>
              </div>

              {/* Droite — Cindy card */}
              <div className="contact-cindy-card">
                <div className="contact-cindy-photo">
                  <Image
                    src="/images/photo-cindy-gp.webp"
                    quality={90}
                    alt="Cindy Urbansky, courtière – Orizia Courtage"
                    fill
                    style={{ objectFit: 'cover', objectPosition: '50% 20%' }}
                    sizes="200px"
                    priority
                  />
                </div>
                <div className="contact-cindy-info">
                  <DispoStatus />
                  <div className="contact-cindy-name">Cindy Urbansky</div>
                  <div className="contact-cindy-role">Courtière · Orizia Courtage</div>
                  <div className="contact-cindy-stats">
                    <div className="contact-cindy-stat">
                      <strong>20 ans</strong>
                      <span>d'expérience</span>
                    </div>
                    <div className="contact-cindy-stat">
                      <strong>+500</strong>
                      <span>dossiers en 20 ans</span>
                    </div>
                    <div className="contact-cindy-stat">
                      <strong>0€</strong>
                      <span>de frais</span>
                    </div>
                  </div>
                  <div className="contact-cindy-horaires">
                    <span><Icon name="timer" /></span>
                    <span>Lun–Ven · 9h–18h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -- MOYENS DE CONTACT -- */}
        <section className="crowd-section crowd-section--white">
          <div className="fin-section-inner">
            <div className="fin-section-head">
              <span className="fin-badge">Choisissez votre canal</span>
              <h2>Comment souhaitez-vous<br />me contacter ?</h2>
              <p>Pas de standard, pas d'attente. Vous me parlez directement.</p>
            </div>
            <div className="contact-moyens-grid">
              {MOYENS.map(m => {
                const cardClass = `contact-moyen-card${m.primary ? ' contact-moyen-card--primary' : ''}`;
                const cardStyle = m.primary ? {} : { borderTopColor: m.color };
                const inner = (
                  <>
                    <div className="contact-moyen-icon" style={{ color: m.color, background: m.bg }}>
                      <Icon name={m.icon} />
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                    <div className="contact-moyen-footer">
                      <span className="contact-moyen-cta" style={{ color: m.color }}>{m.cta}</span>
                      <span className="contact-moyen-detail">{m.detail}</span>
                    </div>
                  </>
                );
                if (m.href.startsWith('#')) {
                  return (
                    <ScrollButton key={m.title} targetId={m.href.slice(1)} className={cardClass} style={cardStyle}>
                      {inner}
                    </ScrollButton>
                  );
                }
                return (
                  <a key={m.title} href={m.href} className={cardClass} style={cardStyle}
                    {...(m.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {inner}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* -- SUJET DE LA DEMANDE -- */}
        <section className="crowd-section crowd-section--light">
          <div className="fin-section-inner">
            <div className="fin-section-head">
              <span className="fin-badge">Je peux vous aider sur</span>
              <h2>Quel est votre projet ?</h2>
              <p>
                Chaque sujet a sa page dédiée avec toutes les informations clés.
                Consultez-la avant votre rendez-vous pour gagner du temps.
              </p>
            </div>
            <ContactSujetsFilter />
            <p style={{ textAlign: 'center', fontSize: '0.85rem', opacity: 0.6, marginTop: 20 }}>
              Votre projet ne figure pas dans la liste ?{' '}
              <a href="mailto:cindy.urbansky@orizia-courtage.fr" style={{ color: '#3e7f68', fontWeight: 700 }}>
                Écrivez-moi directement
              </a>
            </p>
          </div>
        </section>

        {/* -- CALENDRIER -- */}
        <section id="calendrier" className="crowd-section crowd-section--white">
          <div className="fin-section-inner">
            <div className="fin-section-head">
              <span className="fin-badge"><Icon name="calendar-days" /> Prise de rendez-vous</span>
              <h2>Réservez votre créneau<br />en quelques secondes</h2>
              <p>
                Choisissez directement dans mon agenda le jour et l'heure qui vous conviennent.
                Basée à Marcq-en-Barœul, je vous reçois au cabinet, en visio ou chez vous dans les Hauts-de-France. Vous recevrez une confirmation par e-mail.
              </p>
            </div>

            {/* Réassurance avant le calendrier */}
            <div className="contact-cal-reassurance">
              <div className="contact-cal-item">
                <span><Icon name="calendar-days" /></span>
                <div>
                  <strong>Au cabinet ou en visio</strong>
                  <span>À Marcq-en-Barœul ou depuis chez vous</span>
                </div>
              </div>
              <div className="contact-cal-item">
                <span><Icon name="timer" /></span>
                <div>
                  <strong>Durée : 30 minutes</strong>
                  <span>Pas de préparation nécessaire</span>
                </div>
              </div>
              <div className="contact-cal-item">
                <span><Icon name="circle-check" /></span>
                <div>
                  <strong>Annulation libre</strong>
                  <span>Modifiable jusqu'à 24h avant</span>
                </div>
              </div>
              <div className="contact-cal-item">
                <span><Icon name="target" /></span>
                <div>
                  <strong>Modalités transparentes</strong>
                  <span>Aucune obligation de suite</span>
                </div>
              </div>
            </div>

            <div className="contact-cal-wrapper">
              <iframe
                src="https://cal.com/cindy-urbansky?embed=true&theme=light"
                style={{
                  width: '100%',
                  minHeight: 680,
                  border: 'none',
                  borderRadius: 16,
                }}
                title="Réserver un rendez-vous avec Cindy Urbansky — Orizia Courtage"
              />
            </div>
            <p className="contact-cal-fallback">
              L'agenda ne s'affiche pas ?{' '}
              <a href="https://cal.com/cindy-urbansky" target="_blank" rel="noopener noreferrer">Ouvrir l'agenda dans un nouvel onglet</a>
              {' '}ou appelez le <a href="tel:+33777259706">07 77 25 97 06</a>.
            </p>
          </div>
        </section>

        {/* -- CARTE -- */}
        <section className="crowd-section crowd-section--white">
          <div className="fin-section-inner" style={{ maxWidth: 900 }}>
            <div className="fin-section-head">
              <span className="fin-badge"><Icon name="map-pin" /> Le cabinet</span>
              <h2>Où me trouver</h2>
              <p><AddressLink style={{ color: 'var(--oz-ink)', fontWeight: 700 }}>{COMPANY.addressInline}</AddressLink>. Je me déplace aussi chez vous partout dans les Hauts-de-France.</p>
            </div>
            <StaticMap height={380} />
          </div>
        </section>

        {/* -- FAQ -- */}
        <section className="crowd-section crowd-section--light">
          <div className="fin-section-inner">
            <div className="fin-section-head">
              <span className="fin-badge">FAQ</span>
              <h2>Questions fréquentes<br />avant de me contacter</h2>
              <p>Les réponses aux doutes les plus courants — honnêtes et directes.</p>
            </div>
            <div className="crowd-faq-list">
              {FAQ_CONTACT.map((f, i) => (
                <details key={i} className="crowd-faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* -- RGPD -- */}
        <section className="crowd-section crowd-section--white">
          <div className="fin-section-inner">
            <div className="contact-legal-bloc">
              <div className="contact-legal-icon"><Icon name="lock" /></div>
              <div>
                <strong>Vos données sont protégées</strong>
                <p>
                  Les informations transmises sont utilisées par Orizia Courtage uniquement pour traiter votre demande.
                  Elles ne sont jamais revendues. Elles sont transmises aux banques et assureurs consultés seulement si vous nous confiez votre dossier.
                  Vous disposez notamment d'un droit d'accès, de rectification, d'effacement et d'opposition.{' '}
                  <Link href="/confidentialite" style={{ color: '#3e7f68' }}>
                    Politique de confidentialité
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
