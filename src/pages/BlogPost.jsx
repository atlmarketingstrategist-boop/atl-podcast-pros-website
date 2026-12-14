import { useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useBookingModal } from '../components/BookingModal'
import { getPostBySlug, getRelatedPosts } from '../data/blogPosts'
import './BlogPost.css'

const categoryColors = {
  'Studio Setup': '#7a3a1a',
  Production: '#1a6a6a',
  Equipment: '#1a5aa6',
  Strategy: '#2a7a2a',
  'Case Study': '#4a1a7a',
}

// Schema dates must be ISO 8601. Post dates are stored as "Month D, YYYY".
const toIsoDate = (value) => {
  if (!value) return undefined
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return undefined
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export default function BlogPost() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { openModal } = useBookingModal()
  const fadeRefs = useRef([])

  const post = getPostBySlug(slug)
  const related = post ? getRelatedPosts(slug, post.category, 3) : []

  useEffect(() => {
    if (!post) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    fadeRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [post])

  const fadeRef = (el) => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el) }

  if (!post) {
    return (
      <div className="blog-post-404">
        <title>Article Not Found | ATL Podcast Pros</title>
        <meta name="robots" content="noindex, follow" />
        <h1>Article Not Found</h1>
        <p>The article you are looking for does not exist or may have moved.</p>
        <Link to="/blog" className="btn btn-primary">Back to Blog</Link>
      </div>
    )
  }

  return (
    <>
      <title>{post.metaTitle}</title>
      <link rel="canonical" href={`https://atlpodcastpros.com/blog/${post.slug}`} />
      <meta name="description" content={post.metaDescription} />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content="ATL Podcast Pros" />
      <meta property="og:title" content={post.metaTitle} />
      <meta property="og:description" content={post.metaDescription} />
      <meta property="og:url" content={`https://atlpodcastpros.com/blog/${post.slug}`} />
      <meta property="og:image" content="https://atlpodcastpros.com/assets/images/home-hero2.jpeg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={post.metaTitle} />
      <meta name="twitter:description" content={post.metaDescription} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.metaDescription,
            datePublished: toIsoDate(post.date),
            dateModified: toIsoDate(post.dateModified || post.date),
            author: {
              '@type': 'Organization',
              name: 'ATL Podcast Pros',
              url: 'https://atlpodcastpros.com',
            },
            publisher: {
              '@type': 'Organization',
              name: 'ATL Podcast Pros',
              logo: {
                '@type': 'ImageObject',
                url: 'https://atlpodcastpros.com/favicon1.png',
              },
            },
            url: `https://atlpodcastpros.com/blog/${post.slug}`,
            mainEntityOfPage: `https://atlpodcastpros.com/blog/${post.slug}`,
          }),
        }}
      />

      {post.faq && post.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: post.faq.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            }),
          }}
        />
      )}

      {/* Hero */}
      <section className="post-hero">
        <div className="post-hero__overlay" />
        <div className="container">
          <div className="post-hero__inner">
            <Link to="/blog" className="post-hero__back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="19" y1="12" x2="5" y2="12"/>
                <polyline points="12 19 5 12 12 5"/>
              </svg>
              Back to Blog
            </Link>
            <div className="post-hero__meta">
              <span
                className="post-hero__category"
                style={{ background: categoryColors[post.category] || 'var(--color-primary)' }}
              >
                {post.category}
              </span>
              <time className="post-hero__date" dateTime={toIsoDate(post.date)}>{post.date}</time>
              {post.updatedLabel && (
                <time className="post-hero__date post-hero__updated" dateTime={toIsoDate(post.dateModified)}>{post.updatedLabel}</time>
              )}
              <span className="post-hero__read">{post.readTime}</span>
            </div>
            <h1 className="post-hero__title">{post.title}</h1>
            <p className="post-hero__excerpt">{post.excerpt}</p>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="section section-neutral post-body-section">
        <div className="container">
          <div className="post-layout">
            <article className="post-content fade-up" ref={fadeRef}>
              <div
                className="post-content__body"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>

            {/* Sidebar */}
            <aside className="post-sidebar fade-up" ref={fadeRef}>
              <div className="post-sidebar__cta">
                <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)', fontSize: '0.65rem' }}>Free Consultation</span>
                <h3>Ready to Build Your Studio?</h3>
                <p>Book a free 20-minute call with our team. No pressure, no pitch, just a straight conversation about your goals.</p>
                <button onClick={openModal} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Schedule a Free Call
                </button>
              </div>

              <div className="post-sidebar__share">
                <p className="post-sidebar__share-label">Share this article</p>
                <div className="post-sidebar__share-links">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=https://atlpodcastpros.com/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="post-sidebar__share-btn"
                    aria-label="Share on LinkedIn"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=https://atlpodcastpros.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="post-sidebar__share-btn"
                    aria-label="Share on X"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    X
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="section section-dark">
          <div className="container">
            <div className="post-related-heading fade-up" ref={fadeRef}>
              <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.9)' }}>Keep Reading</span>
              <h2 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800 }}>
                Related Articles
              </h2>
            </div>
            <div className="post-related-grid">
              {related.map((rp, i) => (
                <Link
                  to={`/blog/${rp.slug}`}
                  key={rp.slug}
                  className={`post-related-card fade-up fade-up-delay-${i + 1}`}
                  aria-label={`Read article: ${rp.title}`}
                  ref={fadeRef}
                >
                  <div className="post-related-card__image">
                    <img src={rp.image || '/assets/images/blog-default.jpg'} alt={rp.title} loading="lazy" width="800" height="450" />
                    <span
                      className="post-related-card__cat"
                      style={{ background: categoryColors[rp.category] || 'var(--color-primary)' }}
                    >
                      {rp.category}
                    </span>
                  </div>
                  <div className="post-related-card__body">
                    <time className="post-related-card__date">{rp.date}</time>
                    <h3 className="post-related-card__title">{rp.title}</h3>
                    <span className="post-related-card__cta" aria-hidden="true">
                      Read More
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service Areas */}
      <section className="section section-neutral" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <div className="container fade-up" ref={fadeRef}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.35)', marginBottom: 12, textAlign: 'center' }}>Service Areas We Cover</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {[
              { label: 'Buckhead', slug: 'podcast-studio-setup-buckhead' },
              { label: 'Midtown', slug: 'podcast-studio-setup-midtown-atlanta' },
              { label: 'Decatur', slug: 'podcast-studio-setup-decatur' },
              { label: 'Alpharetta', slug: 'podcast-studio-setup-alpharetta' },
              { label: 'Sandy Springs', slug: 'podcast-studio-setup-sandy-springs' },
            ].map(area => (
              <Link
                key={area.slug}
                to={`/locations/${area.slug}`}
                style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 100, border: '1px solid rgba(0,0,0,0.12)', fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-primary)', transition: 'all 0.2s ease', textDecoration: 'none' }}
              >
                {area.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container fade-up" ref={fadeRef}>
          <span className="section-eyebrow" style={{ color: 'rgba(166,30,49,0.85)' }}>Done Reading?</span>
          <h2>Ready to Build<br />Your Studio?</h2>
          <p>Skip the research rabbit hole. Book a free call and our team will tell you exactly what you need.</p>
          <div className="cta-buttons">
            <button onClick={openModal} className="btn btn-primary btn-lg">Schedule a Free Call</button>
            <Link to="/blog" className="btn btn-outline btn-lg">Back to Blog</Link>
          </div>
        </div>
      </section>
    </>
  )
}
