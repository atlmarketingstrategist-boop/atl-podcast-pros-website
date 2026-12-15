import { Link } from 'react-router-dom'
import { useBookingModal } from '../components/BookingModal'

// Shared building blocks for the detailed suburb pages. City-specific copy
// (intro, leads, studio text, FAQ, nearby links) lives in locationPages.js.
const CONSULT_PATH = '/podcast-studio-consultation-atlanta'

const BUSINESS_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '8735 Dunwoody Place, Ste 6',
  addressLocality: 'Atlanta',
  addressRegion: 'GA',
  postalCode: '30350',
  addressCountry: 'US',
}

const processSteps = [
  { title: 'On-site walkthrough', desc: 'We assess your space, acoustics, technical setup, and visuals in person.' },
  { title: 'Custom equipment list', desc: 'Delivered within 5 business days. You buy directly from it, with no markup from us.' },
  { title: 'Formal Statement of Work', desc: 'Itemized pricing, a payment schedule, a timeline, and an estimated completion date.' },
  { title: 'Agreement and deposit', desc: 'Once the agreement is signed and the project deposit is paid, installation is scheduled.' },
  { title: 'Build and hand off', desc: 'The studio is built, tested, and handed off with your Studio Owner’s Manual.' },
]

const included = [
  'Acoustic treatment',
  'Camera selection and positioning',
  'Lighting',
  'Microphone and audio configuration',
  'Recording software and workflow',
  'One-click recording system',
  'Set design',
  'Cable management',
  'Show identity and cover art',
  'Intro and outro',
  'Hosting and RSS setup',
  'Distribution to Apple Podcasts, Spotify, and major platforms',
  'Technical walkthrough and training',
  'Custom PDF Studio Owner’s Manual',
  'First episode produced',
]

const commercialItems = [
  'Soundproofing and isolation work',
  'Window blackout',
  'TV and confidence displays',
  'Multi-camera setups',
  'Dedicated electrical circuits',
  'Live stream configurations',
]

export default function LocationDetailed({ loc }) {
  const { openModal } = useBookingModal()
  const url = `https://atlpodcastpros.com/locations/${loc.slug}`
  const city = loc.location

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Podcast Studio Installation in ${city}, ${loc.state}`,
    serviceType: 'Podcast studio installation',
    description: loc.metaDescription,
    url,
    provider: {
      '@type': 'LocalBusiness',
      name: 'ATL Podcast Pros',
      url: 'https://atlpodcastpros.com',
      telephone: '(855) 529-1404',
      address: BUSINESS_ADDRESS,
    },
    areaServed: loc.areaServed || {
      '@type': 'City',
      name: city,
      containedInPlace: { '@type': 'State', name: 'Georgia' },
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: loc.faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <>
      <title>{loc.metaTitle}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={loc.metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ATL Podcast Pros" />
      <meta property="og:title" content={loc.metaTitle} />
      <meta property="og:description" content={loc.metaDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content="https://atlpodcastpros.com/assets/images/home-hero2.jpeg" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="loc-hero">
        <div className="loc-hero__overlay" />
        <div className="container">
          <div className="loc-hero__inner">
            <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>
              {city}, {loc.state}
            </span>
            <h1 className="loc-hero__title">{loc.heroHeading}</h1>
            <p className="loc-hero__sub">{loc.heroSub}</p>
            <div className="loc-hero__cta">
              <Link to={CONSULT_PATH} className="btn btn-primary btn-lg">Book an On-Site Walkthrough</Link>
              <button onClick={openModal} className="btn btn-outline btn-lg">Request a Walkthrough</button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent project */}
      {loc.recentProject && (
        <section className="section section-dark loc-project">
          <div className="container loc-narrow loc-fade">
            <div className="section-heading-wrap">
              <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>Recent Project</span>
              <h2 className="loc-h2-light">Recent Project in {city}</h2>
            </div>
            {loc.recentProject.map((p) => <p className="loc-lead-light loc-lead-light--left" key={p.slice(0, 40)}>{p}</p>)}
          </div>
        </section>
      )}

      {/* Intro */}
      <section className="section section-neutral">
        <div className="container">
          <div className={`loc-intro loc-fade${loc.image ? '' : ' loc-intro--solo'}`}>
            <div className="loc-intro__text">
              <div className="section-heading-wrap">
                <span className="section-eyebrow">{loc.installedHere ? `Installed in ${city}` : `Serving ${city}`}</span>
                <h2>Your {city} Studio, Planned On Site</h2>
              </div>
              {loc.intro.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>
            {loc.image && (
              <div className="loc-intro__image">
                <img
                  src={loc.image}
                  alt={`Aerial view of ${city}, ${loc.state}`}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', aspectRatio: '16/9', objectFit: 'cover', borderRadius: '8px', display: 'block' }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section-dark">
        <div className="container loc-narrow">
          <div className="text-center mb-12 loc-fade">
            <div className="section-heading-wrap centered">
              <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>The Process</span>
              <h2 className="loc-h2-light">How a Studio Install Works in {city}</h2>
            </div>
            <p className="loc-lead-light">{loc.processLead}</p>
          </div>
          <ol className="loc-steps">
            {processSteps.map((step, i) => (
              <li className="loc-step loc-fade" key={step.title}>
                <span className="loc-step__num">{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Included */}
      <section className="section section-neutral">
        <div className="container loc-narrow loc-fade">
          <div className="section-heading-wrap">
            <span className="section-eyebrow">The Install</span>
            <h2>What Is Included</h2>
          </div>
          <p className="loc-lead">{loc.includedLead}</p>
          <ul className="checklist loc-included">
            {included.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="loc-lead loc-note">
            Ongoing podcast management is optional after the install. We do not sell equipment and never mark it up.
          </p>
        </div>
      </section>

      {/* Studio types */}
      <section className="section section-dark">
        <div className="container loc-narrow loc-fade">
          <div className="section-heading-wrap">
            <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>Studio Types</span>
            <h2 className="loc-h2-light">Home, Office and Commercial Studios in {city}</h2>
          </div>
          <p className="loc-lead-light loc-lead-light--left">{loc.studiosText}</p>
          <ul className="checklist loc-included loc-included--light">
            {commercialItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-neutral">
        <div className="container">
          <div className="text-center mb-12 loc-fade">
            <div className="section-heading-wrap centered">
              <span className="section-eyebrow">{city} FAQ</span>
              <h2>{city} Podcast Studio Questions</h2>
            </div>
          </div>
          <div className="loc-faq-list">
            {loc.faqs.map((faq) => (
              <div className="loc-faq-item loc-fade" key={faq.q}>
                <h3 className="loc-faq-item__q">{faq.q}</h3>
                <p className="loc-faq-item__a">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby and resources */}
      <section className="section section-dark">
        <div className="container">
          <div className="text-center mb-12 loc-fade">
            <div className="section-heading-wrap centered">
              <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>Nearby</span>
              <h2 className="loc-h2-light">Nearby Areas and Resources</h2>
            </div>
          </div>
          <div className="loc-nearby">
            {loc.relatedReading.map((r) => (
              <Link key={r.to} to={r.to} className="loc-nearby__card loc-fade">
                <span>{r.label}</span>
                <span aria-hidden="true" className="loc-nearby__arrow">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="cta-section">
        <div className="container loc-fade">
          <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.85)' }}>
            {loc.installedHere ? `Installing in ${city}, ${loc.state}` : `Serving ${city}, ${loc.state}`}
          </span>
          <h2>Start With an On-Site<br />Walkthrough</h2>
          <p>
            The $500 consultation covers our time, expertise, and travel, and it is applied in full toward your project if you move forward. Your custom equipment list follows within 5 business days.
          </p>
          <div className="cta-buttons">
            <Link to={CONSULT_PATH} className="btn btn-primary btn-lg">How the Consultation Works</Link>
            <button onClick={openModal} className="btn btn-outline btn-lg">Book a Call</button>
          </div>
        </div>
      </section>
    </>
  )
}
