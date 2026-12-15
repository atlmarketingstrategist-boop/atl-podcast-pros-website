import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import LocationDetailed from './LocationDetailed'
import './LocationPage.css'

// Every location page renders through LocationDetailed. City copy lives in
// locationPages.js.
export default function LocationPage({ locations }) {
  const { slug } = useParams()
  const loc = locations.find((l) => l.slug === slug)

  useEffect(() => {
    if (!loc) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.loc-fade').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [loc, slug])

  if (!loc) {
    return (
      <div className="loc-404">
        <title>Page Not Found | ATL Podcast Pros</title>
        <meta name="robots" content="noindex, follow" />
        <h1>Page Not Found</h1>
        <p>The location page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    )
  }

  return <LocationDetailed loc={loc} />
}
