import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import { routerBasename } from '@/utils/base'
import './index.css'

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Services = lazy(() => import('@/pages/Services'))
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'))
const Bridal = lazy(() => import('@/pages/Bridal'))
const Offers = lazy(() => import('@/pages/Offers'))
const WhyChooseUs = lazy(() => import('@/pages/WhyChooseUs'))
const BeforeAfter = lazy(() => import('@/pages/BeforeAfter'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const Testimonials = lazy(() => import('@/pages/Testimonials'))
const Team = lazy(() => import('@/pages/Team'))
const Careers = lazy(() => import('@/pages/Careers'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const FAQ = lazy(() => import('@/pages/FAQ'))
const Contact = lazy(() => import('@/pages/Contact'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const CancellationPolicy = lazy(() => import('@/pages/CancellationPolicy'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-cream">
      <div className="h-px w-24 animate-pulse bg-champagne" />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={routerBasename()}>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<App />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/bridal-makeup" element={<Bridal />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="bridal" element={<Bridal />} />
            <Route path="offers" element={<Offers />} />
            <Route path="why-choose-us" element={<WhyChooseUs />} />
            <Route path="before-after" element={<BeforeAfter />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="team" element={<Team />} />
            <Route path="careers" element={<Careers />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="cancellation-policy" element={<CancellationPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
