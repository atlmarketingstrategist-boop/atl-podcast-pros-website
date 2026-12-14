import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BookingModalProvider } from './components/BookingModal'
import FloatingChecklistBanner from './components/FloatingChecklistBanner'
import { locationPages } from './data/locationPages'
import ClientPage from './pages/ClientPage'
import ThankYou from './pages/ThankYou'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const HowItWorks = lazy(() => import('./pages/HowItWorks'))
const Services = lazy(() => import('./pages/Services'))
const OurWork = lazy(() => import('./pages/OurWork'))
const About = lazy(() => import('./pages/About'))
const Book = lazy(() => import('./pages/Book'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const LocationPage = lazy(() => import('./pages/LocationPage'))
const PodcastCalculator = lazy(() => import('./pages/PodcastCalculator'))
const SetupPage = lazy(() => import('./pages/SetupPage'))
const GearList = lazy(() => import('./pages/GearList'))
const ChurchStudio = lazy(() => import('./pages/ChurchStudio'))
const ConsultationPage = lazy(() => import('./pages/ConsultationPage'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function MainLayout() {
  return (
    <>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <BookingModalProvider>
        <ScrollToTop />
        <Suspense fallback={<div style={{ background: '#1A1A1A', height: '100vh' }} />}>
          <Routes>
            {/* All routes that get Navbar + Footer */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/services" element={<Services />} />
              <Route path="/our-work" element={<OurWork />} />
              <Route path="/about" element={<About />} />
              <Route path="/book" element={<Book />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/podcast-budget-calculator" element={<PodcastCalculator />} />
              <Route path="/gear" element={<GearList />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/locations/:slug" element={<LocationPage locations={locationPages} />} />
              <Route path="/church-podcast-studio-atlanta" element={<ChurchStudio />} />
              <Route path="/podcast-studio-consultation-atlanta" element={<ConsultationPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Standalone routes: no Navbar, no Footer */}
            <Route path="/client/:slug" element={<ClientPage />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/setup" element={<SetupPage />} />
          </Routes>
        </Suspense>
        <FloatingChecklistBanner />
      </BookingModalProvider>
    </BrowserRouter>
  )
}
