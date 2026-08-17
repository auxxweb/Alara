import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { mainNav, moreNav, type NavItem } from '@/data/navigation'
import { useEnquiry } from '@/context/EnquiryContext'
import { Button } from '@/components/ui/Button'
import { BrandLogo } from '@/components/brand/BrandLogo'

function linkIsActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Navbar() {
  const { openEnquiry } = useEnquiry()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()
    const hamburger = hamburgerRef.current
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      hamburger?.focus()
    }
  }, [mobileOpen])

  const headerClass = [
    'sticky top-0 z-40 transition-all duration-500',
    scrolled
      ? 'bg-cream/95 backdrop-blur-md border-b border-burgundy/15 shadow-[0_1px_0_rgba(85,15,10,0.04)]'
      : 'bg-gradient-to-b from-cream/90 via-cream/50 to-transparent border-b border-transparent',
  ].join(' ')

  return (
    <header className={headerClass}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[80] focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:text-burgundy"
      >
        Skip to content
      </a>
      <nav
        className="section-pad flex h-16 min-w-0 items-center justify-between gap-2 sm:gap-3 md:h-[4.75rem] md:gap-4"
        aria-label="Primary"
      >
        <BrandLogo />

        <ul className="hidden items-center gap-0.5 xl:flex xl:gap-1 2xl:gap-2">
          {mainNav.map((item) =>
            item.children ? (
              <li key={item.href}>
                <NavDropdown item={item} pathname={location.pathname} />
              </li>
            ) : (
              <li key={item.href}>
                <NavTextLink href={item.href} label={item.label} />
              </li>
            ),
          )}
          <li>
            <NavDropdown
              item={{ label: 'More', href: '/why-choose-us', children: moreNav }}
              pathname={location.pathname}
              hideParentLink
            />
          </li>
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* One Book CTA — desktop only; phones/tablets use the bottom action bar */}
          <div className="hidden lg:block">
            <Button
              size="sm"
              trackName="nav_book_now"
              onClick={() => openEnquiry()}
            >
              Book Now
            </Button>
          </div>
          <button
            ref={hamburgerRef}
            type="button"
            className="touch-target inline-flex items-center justify-center rounded-md text-burgundy xl:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen
        ? createPortal(
            <div
              id="mobile-nav"
              className="fixed inset-0 z-[70] flex flex-col bg-cream xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <div className="section-pad flex h-16 items-center justify-between border-b border-burgundy/10 md:h-[4.75rem]">
                <BrandLogo compact onNavigate={() => setMobileOpen(false)} />
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-burgundy"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-8 md:px-10">
                <ul className="space-y-1">
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      {item.children ? (
                        <MobileGroup title={item.label} href={item.href} items={item.children} />
                      ) : (
                        <MobileLink href={item.href} label={item.label} />
                      )}
                    </li>
                  ))}
                  <li className="pt-4">
                    <MobileGroup title="More" items={moreNav} />
                  </li>
                </ul>
                <div className="mt-10">
                  <Button
                    size="lg"
                    className="w-full"
                    trackName="nav_book_now_menu"
                    onClick={() => {
                      setMobileOpen(false)
                      openEnquiry()
                    }}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </header>
  )
}

function NavTextLink({ href, label }: { href: string; label: string }) {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        [
          'px-2.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors xl:px-3',
          isActive ? 'text-burgundy-deep' : 'text-burgundy/80 hover:text-burgundy-deep',
        ].join(' ')
      }
    >
      {label}
    </NavLink>
  )
}

function NavDropdown({
  item,
  pathname,
  hideParentLink,
}: {
  item: NavItem
  pathname: string
  hideParentLink?: boolean
}) {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number>(0)
  const children = item.children ?? []
  const childActive = children.some((c) => linkIsActive(pathname, c.href))
  const parentActive = hideParentLink
    ? childActive
    : linkIsActive(pathname, item.href) || childActive

  const cancelClose = () => window.clearTimeout(closeTimer.current)
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setOpen(false), 120)
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose()
        setOpen(true)
      }}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        type="button"
        className={[
          'inline-flex items-center gap-1 px-2.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors xl:px-3',
          parentActive ? 'text-burgundy-deep' : 'text-burgundy/80 hover:text-burgundy-deep',
        ].join(' ')}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-0 top-full z-50 min-w-[15rem] pt-2"
      >
        <ul className="rounded-md border border-burgundy/10 bg-cream py-2 shadow-xl">
          {!hideParentLink ? (
            <li>
              <Link
                to={item.href}
                className="block px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-burgundy hover:bg-burgundy/5"
                onClick={() => setOpen(false)}
              >
                All {item.label}
              </Link>
            </li>
          ) : null}
          {children.map((child) => (
            <li key={child.href}>
              <Link
                to={child.href}
                className={[
                  'block px-4 py-2 text-sm text-ink/80 transition hover:bg-burgundy/5 hover:text-burgundy-deep',
                  linkIsActive(pathname, child.href) ? 'text-burgundy-deep' : '',
                ].join(' ')}
                onClick={() => setOpen(false)}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function MobileLink({ href, label }: { href: string; label: string }) {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        [
          'block border-b border-burgundy/10 py-3.5 font-serif text-2xl text-burgundy-deep',
          isActive ? 'text-burgundy' : '',
        ].join(' ')
      }
    >
      {label}
    </NavLink>
  )
}

function MobileGroup({
  title,
  href,
  items,
}: {
  title: string
  href?: string
  items: { label: string; href: string }[]
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="border-b border-burgundy/10">
      <div className="flex items-center justify-between">
        {href ? (
          <Link
            to={href}
            className="flex-1 py-3.5 font-serif text-2xl text-burgundy-deep"
          >
            {title}
          </Link>
        ) : (
          <span className="flex-1 py-3.5 font-serif text-2xl text-burgundy-deep">
            {title}
          </span>
        )}
        <button
          type="button"
          className="p-2 text-burgundy"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Collapse' : 'Expand'} ${title}`}
          onClick={() => setOpen((v) => !v)}
        >
          <ChevronDown
            className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
      <ul id={panelId} hidden={!open} className="space-y-1 pb-4 pl-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              to={item.href}
              className="block py-1.5 text-sm text-ink/70 hover:text-burgundy"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
