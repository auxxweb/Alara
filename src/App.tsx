import { Component, useEffect, type ErrorInfo, type ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FloatingActions } from '@/components/layout/FloatingActions'
import { PageLoader } from '@/components/layout/PageLoader'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { EnquiryModal } from '@/components/enquiry/EnquiryModal'
import { PromoPopup } from '@/components/enquiry/PromoPopup'
import { EnquiryProvider } from '@/context/EnquiryContext'
import { useLenis } from '@/hooks/useLenis'
import { initAnalytics, trackPageView } from '@/utils/analytics'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    trackPageView(pathname)
  }, [pathname])
  return null
}

function AnalyticsBootstrap() {
  useEffect(() => {
    initAnalytics()
  }, [])
  return null
}

function AppShell() {
  useLenis()

  return (
    <>
      <AnalyticsBootstrap />
      <PageLoader />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main
        id="main-content"
        className="min-h-dvh min-w-0 pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0"
      >
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <EnquiryModal />
      <PromoPopup />
    </>
  )
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ALARA]', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
          <p className="font-serif text-3xl text-burgundy-deep">
            Something went wrong
          </p>
          <p className="mt-3 max-w-md text-sm text-ink/70">
            {this.state.error.message}
          </p>
          <button
            type="button"
            className="mt-8 rounded-md bg-burgundy px-6 py-3 text-xs uppercase tracking-[0.16em] text-ivory"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <EnquiryProvider>
        <AppShell />
      </EnquiryProvider>
    </ErrorBoundary>
  )
}
