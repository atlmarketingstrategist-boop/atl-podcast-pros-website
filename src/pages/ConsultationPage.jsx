import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useBookingModal } from '../components/BookingModal'
import './ConsultationPage.css'

const TITLE = 'Podcast Studio Consultation in Atlanta | On-Site Walkthrough'
const DESC = 'Book an on-site podcast studio consultation in metro Atlanta. We assess your space, then deliver a custom equipment list and an itemized Statement of Work.'
const URL = 'https://atlpodcastpros.com/podcast-studio-consultation-atlanta'

const assessAreas = [
  {
    title: 'Space',
    desc: 'Room layout, ceiling height, fixtures, and every light source in the room. This sets where the hosts sit, where the cameras go, and what the set can look like.',
  },
  {
    title: 'Acoustics',
    desc: 'Ambient noise, echo, HVAC noise, and how well the room is isolated from the rest of the building. This determines how much acoustic treatment the room actually needs.',
  },
  {
    title: 'Technical',
    desc: 'Electrical capacity, network access, and any equipment you already own. We note what can be reused and what the build will need to support it.',
  },
  {
    title: 'Visual',
    desc: 'Natural light, window placement, and camera sightlines. We look at what each camera angle will see so the finished studio looks intentional on video.',
  },
]

const processSteps = [
  { title: 'On-site walkthrough', desc: 'We visit your space and assess it in person across all four areas above.' },
  { title: 'Custom equipment list', desc: 'Within 5 business days you receive an equipment list built for your room and your show.' },
  { title: 'Formal Statement of Work', desc: 'An itemized scope with pricing, a payment schedule, a timeline, and an estimated completion date.' },
  { title: 'Agreement and deposit', desc: 'Once you sign the agreement and pay the project deposit, we schedule your installation.' },
  { title: 'Build, test, and hand off', desc: 'We build the studio, test everything, and hand it off with your custom PDF Studio Owner’s Manual.' },
]

const prepItems = [
  'How many hosts will record regularly',
  'Whether guests will join in person, remotely, or both',
  'Whether the show is video, audio only, or both',
  'Your target go-live date',
  'The budget range you are working with',
  'Any equipment you already own',
  'Access to the room we will be assessing',
  'Brand assets such as logos, colors, and fonts',
]

const audiences = [
  {
    title: 'Home studios',
    desc: 'A spare bedroom, home office, or bonus room that needs to sound and look professional without turning into a construction project.',
  },
  {
    title: 'Executives and business owners',
    desc: 'An office or home studio that lets you record on your own schedule with a one-click recording system, then hand production off if you choose.',
  },
  {
    title: 'Pastors and churches',
    desc: 'A study, office, or dedicated room inside the church building. See our page on ',
    link: { to: '/church-podcast-studio-atlanta', label: 'church podcast studio installation' },
  },
  {
    title: 'Organizations and commercial spaces',
    desc: 'Studios that several people will use, or rooms that need isolation, multiple cameras, displays, or live streaming. These are scoped in detail on site.',
  },
]

const commercialItems = [
  'Soundproofing and isolation work',
  'Window blackout',
  'TV and confidence displays',
  'Multi-camera setups',
  'Dedicated electrical circuits',
  'Live stream configurations',
]

const faqs = [
  {
    q: 'What happens during the on-site walkthrough?',
    a: 'We assess four areas of your space: the space itself (layout, ceiling height, fixtures, and light sources), the acoustics (ambient noise, echo, HVAC, and isolation), the technical side (electrical, network, and existing equipment), and the visual side (natural light, windows, and camera sightlines).',
  },
  {
    q: 'How much does a podcast studio consultation cost?',
    a: 'The on-site consultation is $500. It is a professional consultation fee that covers our time, expertise, and travel for the assessment.',
  },
  {
    q: 'Is the $500 refundable or credited?',
    a: 'The $500 is applied in full toward your project if you move forward with the build.',
  },
  {
    q: 'Can you give me a quote without visiting my space?',
    a: 'No. An accurate quote cannot be produced without the walkthrough, so we do not issue fixed-price quotes without seeing the space. For context, a minimal one-host build is $10,000 all in before set design, and a typical solo build with design lands around $15,000.',
  },
  {
    q: 'How much does a podcast studio cost?',
    a: '$10,000 is the all-in total, our fee plus the equipment you purchase, for a minimal build: one host, one microphone, one camera, and no in-person guests. It does not include set design, and we almost never build at this level. A typical solo host build lands around $15,000 all in, and that figure includes design. Shows with two or more hosts typically exceed $20,000 all in. Commercial and multi-host builds are scoped at an on-site walkthrough. We do not sell equipment or mark it up; you buy directly from the custom list we prepare for your space.',
  },
  {
    q: 'What do I receive after the consultation, and when?',
    a: 'A custom equipment list within 5 business days, followed by a formal Statement of Work with itemized pricing, a payment schedule, a timeline, and an estimated completion date.',
  },
  {
    q: 'Do you sell or mark up the equipment?',
    a: 'No. We do not sell equipment and we never mark it up. You buy directly from the custom equipment list we prepare for your space, and we design, install, configure, and launch the studio around it.',
  },
]

export default function ConsultationPage() {
  const { openModal } = useBookingModal()
  const fadeRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    fadeRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const fadeRef = (el) => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el) }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Podcast Studio Consultation',
    serviceType: 'Podcast studio consultation and on-site walkthrough',
    description: DESC,
    url: URL,
    provider: {
      '@type': 'LocalBusiness',
      name: 'ATL Podcast Pros',
      url: 'https://atlpodcastpros.com',
      telephone: '(855) 529-1404',
      address: { '@type': 'PostalAddress', streetAddress: '8735 Dunwoody Place, Ste 6', addressLocality: 'Atlanta', addressRegion: 'GA', postalCode: '30350', addressCountry: 'US' },
    },
    areaServed: { '@type': 'City', name: 'Atlanta' },
    offers: {
      '@type': 'Offer',
      price: '500',
      priceCurrency: 'USD',
      description: 'On-site consultation fee, applied in full toward the project if the client moves forward.',
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <>
      <title>{TITLE}</title>
      <link rel="canonical" href={URL} />
      <meta name="description" content={DESC} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ATL Podcast Pros" />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESC} />
      <meta property="og:url" content={URL} />
      <meta property="og:image" content="https://atlpodcastpros.com/assets/images/home-hero2.jpeg" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="page-hero cons-hero">
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>On-Site Walkthrough</span>
          <h1>Podcast Studio Consultation in Atlanta</h1>
          <p className="hero-sub">
            Before anything is bought or built, a podcast studio consultant from our team walks your space in person. You get a custom equipment list and a formal Statement of Work based on the room you actually have.
          </p>
          <div className="cta-buttons cons-hero__cta">
            <button onClick={openModal} className="btn btn-primary btn-lg">Request a Walkthrough</button>
            <a href="#consultation-fee" className="btn btn-outline btn-lg">How the $500 Fee Works</a>
          </div>
        </div>
      </section>

      {/* What the walkthrough is */}
      <section className="section section-neutral">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="section-heading-wrap">
            <span className="section-eyebrow">What It Is</span>
            <h2>What the On-Site Walkthrough Is</h2>
          </div>
          <p>
            The walkthrough is the first step of every studio we build. Our team visits your home, office, church, or commercial space and assesses it the way a studio has to work: where people sit, what the microphones will hear, what the cameras will see, and what the room can power and connect to. Think of it as an audio and video setup consultation built around one specific room.
          </p>
          <p>
            It exists because no accurate quote can be produced without it. Ceiling height, HVAC noise, window placement, and electrical capacity all change what a studio needs, and none of them show up in a photo or a phone call. That is why we do not issue fixed-price quotes without seeing the space.
          </p>
          <p>
            ATL Podcast Pros has been in business since 2010 and has built more than 12,000 subscribers and over 1M views for clients. Our podcast setup services cover the full path: we design, source, install, configure, and launch. We do not sell equipment and never mark it up. You buy directly from the custom equipment list we prepare.
          </p>
        </div>
      </section>

      {/* What we assess */}
      <section className="section section-dark">
        <div className="container">
          <div className="text-center mb-12 fade-up" ref={fadeRef}>
            <div className="section-heading-wrap centered">
              <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>The Assessment</span>
              <h2 className="cons-h2-light">What We Assess On Site</h2>
            </div>
          </div>
          <div className="cons-grid cons-grid--4">
            {assessAreas.map((area) => (
              <div className="cons-card cons-card--dark fade-up" ref={fadeRef} key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you receive */}
      <section className="section section-neutral">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="section-heading-wrap">
            <span className="section-eyebrow">Deliverables</span>
            <h2>What You Receive and When</h2>
          </div>
          <div className="cons-deliverables">
            <div className="cons-card">
              <span className="cons-card__when">Within 5 business days</span>
              <h3>Custom Equipment List</h3>
              <p>A list of the specific equipment your room and your show need. You purchase it directly, with no markup from us, so you always see exactly what each item costs.</p>
            </div>
            <div className="cons-card">
              <span className="cons-card__when">After the equipment list</span>
              <h3>Formal Statement of Work</h3>
              <p>Itemized pricing for the build, a payment schedule, a project timeline, and an estimated completion date, so you know the full scope before you commit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The fee */}
      <section className="section section-neutral cons-fee-section" id="consultation-fee">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="cons-fee">
            <div>
              <span className="section-eyebrow">The Consultation Fee</span>
              <h2>How the $500 Consultation Fee Works</h2>
              <p>
                The on-site consultation is $500. It is a professional consultation fee that covers our time, expertise, and travel for the assessment.
              </p>
              <p>
                If you move forward with your project, the full $500 is applied toward it. Your Statement of Work shows exactly where your build lands once we have seen the space.
              </p>
            </div>
            <div className="cons-fee__badge" aria-hidden="true">
              <span className="cons-fee__amount">$500</span>
              <span className="cons-fee__label">Applied in full toward your project</span>
            </div>
          </div>
        </div>
      </section>

      {/* Studio cost */}
      <section className="section section-neutral cons-tight-top">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="section-heading-wrap">
            <span className="section-eyebrow">Studio Pricing</span>
            <h2>What a Studio Build Costs</h2>
          </div>
          <p>
            $10,000 is the all-in total, our fee plus the equipment you purchase, for a minimal build: one host, one microphone, one camera, and no in-person guests. It does not include set design, and we almost never build at this level. A typical solo host build lands around $15,000 all in, and that figure includes design. Shows with two or more hosts typically exceed $20,000 all in. Commercial and multi-host builds are scoped at an on-site walkthrough. We do not sell equipment or mark it up; you buy directly from the custom list we prepare for your space.
          </p>
        </div>
      </section>

      {/* Design */}
      <section className="section section-neutral cons-tight-top">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="section-heading-wrap">
            <span className="section-eyebrow">Set Design</span>
            <h2>Design Is Part of the Build</h2>
          </div>
          <p>Your audience sees your studio before they hear a word, so design is part of the build, not an add-on. Our in-house designer leads it. The best camera available will only show a blank wall in sharper detail; what makes a show look professional is the set the camera is pointed at.</p>
          <p>Material costs vary, so the scope of the design depends directly on your budget. Design is included in a typical solo build, which lands around $15,000 all in. It is not included in the $10,000 minimum build.</p>
        </div>
      </section>

      {/* Process */}
      <section className="section section-dark">
        <div className="container cons-narrow">
          <div className="text-center mb-12 fade-up" ref={fadeRef}>
            <div className="section-heading-wrap centered">
              <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>Start to Finish</span>
              <h2 className="cons-h2-light">The 5-Step Studio Process</h2>
            </div>
          </div>
          <ol className="cons-steps">
            {processSteps.map((step, i) => (
              <li className="cons-step fade-up" ref={fadeRef} key={step.title}>
                <span className="cons-step__num">{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prepare */}
      <section className="section section-neutral">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="section-heading-wrap">
            <span className="section-eyebrow">Before We Arrive</span>
            <h2>What to Prepare</h2>
          </div>
          <p>None of this is required, but the more of it you have ready, the more specific your equipment list and Statement of Work will be.</p>
          <ul className="checklist cons-checklist">
            {prepItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      {/* Who it is for */}
      <section className="section section-neutral cons-tight-top">
        <div className="container">
          <div className="cons-narrow fade-up" ref={fadeRef}>
            <div className="section-heading-wrap">
              <span className="section-eyebrow">Who It Is For</span>
              <h2>Who Books a Studio Consultation</h2>
            </div>
          </div>
          <div className="cons-grid cons-grid--4">
            {audiences.map((a) => (
              <div className="cons-card fade-up" ref={fadeRef} key={a.title}>
                <h3>{a.title}</h3>
                <p>
                  {a.desc}
                  {a.link && <><Link to={a.link.to}>{a.link.label}</Link>.</>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial */}
      <section className="section section-dark">
        <div className="container cons-narrow fade-up" ref={fadeRef}>
          <div className="section-heading-wrap">
            <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>Commercial Builds</span>
            <h2 className="cons-h2-light">Commercial Studio Considerations</h2>
          </div>
          <p className="cons-light-text">
            Commercial and organizational studios often involve work that a home studio never does. Each of these is scoped on site during the walkthrough, because the right answer depends on the building.
          </p>
          <ul className="checklist cons-checklist cons-checklist--light">
            {commercialItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-neutral">
        <div className="container cons-narrow">
          <div className="fade-up" ref={fadeRef}>
            <div className="section-heading-wrap">
              <span className="section-eyebrow">FAQ</span>
              <h2>Podcast Studio Consultation Questions</h2>
            </div>
          </div>
          <div className="cons-faq">
            {faqs.map((f) => (
              <div className="cons-faq__item fade-up" ref={fadeRef} key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p className="cons-more fade-up" ref={fadeRef}>
            Want to see what a finished install includes? Read about our <Link to="/services">podcast studio installation packages</Link> or <Link to="/our-work">see our work</Link>.
          </p>
          <p className="cons-more fade-up" ref={fadeRef}>
            We have installed studios in <Link to="/locations/podcast-studio-setup-alpharetta">Alpharetta</Link>, <Link to="/locations/podcast-studio-setup-milton">Milton</Link>, <Link to="/locations/podcast-studio-setup-cumming">Cumming</Link>, and <Link to="/locations/podcast-studio-setup-johns-creek">Johns Creek</Link>, and we also serve <Link to="/locations/podcast-studio-setup-sandy-springs">Sandy Springs</Link> and <Link to="/locations/podcast-studio-setup-roswell">Roswell</Link>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container fade-up" ref={fadeRef}>
          <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.85)' }}>Metro Atlanta</span>
          <h2>Book Your On-Site<br />Walkthrough</h2>
          <p>Tell us about your space and your show. We will confirm the details and schedule your walkthrough.</p>
          <div className="cta-buttons">
            <button onClick={openModal} className="btn btn-primary btn-lg">Request a Walkthrough</button>
            <Link to="/book" className="btn btn-outline btn-lg">Go to Booking</Link>
          </div>
        </div>
      </section>
    </>
  )
}
