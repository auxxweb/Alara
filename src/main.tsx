import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import App from './App'
import { routerBasename } from '@/utils/base'
import './index.css'

/** Eager page imports — avoids GitHub Pages “failed to fetch dynamically imported module” after redeploys. */
import Home from '@/pages/Home'
import About from '@/pages/About'
import Services from '@/pages/Services'
import ServiceDetail from '@/pages/ServiceDetail'
import CommercialLandingPage from '@/pages/CommercialLanding'
import Offers from '@/pages/Offers'
import WhyChooseUs from '@/pages/WhyChooseUs'
import BeforeAfter from '@/pages/BeforeAfter'
import Gallery from '@/pages/Gallery'
import Testimonials from '@/pages/Testimonials'
import Team from '@/pages/Team'
import Careers from '@/pages/Careers'
import Blog from '@/pages/Blog'
import BlogPost from '@/pages/BlogPost'
import FAQ from '@/pages/FAQ'
import Contact from '@/pages/Contact'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'
import CancellationPolicy from '@/pages/CancellationPolicy'
import NotFound from '@/pages/NotFound'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={routerBasename()}>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          {/* Month 1 commercial SEO landings */}
          <Route
            path="bridal-makeup-kasaragod"
            element={<CommercialLandingPage landingId="bridal" />}
          />
          <Route
            path="nanoplastia-kasaragod"
            element={<CommercialLandingPage landingId="nanoplastia" />}
          />
          <Route
            path="hair-treatments-kasaragod"
            element={<CommercialLandingPage landingId="hair-treatments" />}
          />
          <Route
            path="hair-salon-kasaragod"
            element={<CommercialLandingPage landingId="hair-salon" />}
          />
          <Route
            path="facial-skincare-kasaragod"
            element={<CommercialLandingPage landingId="facial-skincare" />}
          />
          <Route
            path="keratin-treatment-kasaragod"
            element={<CommercialLandingPage landingId="keratin" />}
          />
          <Route
            path="hair-smoothening-kasaragod"
            element={<CommercialLandingPage landingId="smoothening" />}
          />
          {/* Legacy bridal paths → primary SEO URL */}
          <Route
            path="services/bridal-makeup"
            element={<Navigate to="/bridal-makeup-kasaragod" replace />}
          />
          <Route
            path="bridal"
            element={<Navigate to="/bridal-makeup-kasaragod" replace />}
          />
          <Route path="services/:slug" element={<ServiceDetail />} />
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
    </BrowserRouter>
  </StrictMode>,
)
