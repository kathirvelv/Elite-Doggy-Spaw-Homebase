import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';
import { BUSINESS } from '../data/siteData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/vaccines', label: 'Vaccines' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-sand bg-linen/95 shadow-soft backdrop-blur-md'
          : 'border-b border-sand/60 bg-linen/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Left: Brand Lockup */}
          <Link
            to="/"
            className="shrink-0 focus-visible:rounded-xl"
            aria-label="Elite Doggy Spaw Homebase — Home"
          >
            <Logo size="md" />
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-4 ${
                    isActive
                      ? 'text-sage-700'
                      : 'text-taupe hover:bg-oat/70 hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-sage-500"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: CTA + Phone on wide desktop */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a
              href={BUSINESS.phoneHref}
              className="hidden whitespace-nowrap items-center gap-1.5 text-sm font-medium text-taupe transition-colors hover:text-ink xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-sage-600" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              to="/book"
              className="btn-primary whitespace-nowrap px-5 py-2.5 text-sm"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Now</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/book"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-sage-500 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-sage-600 sm:px-4 sm:text-sm"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Book</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sand bg-white text-ink transition-colors hover:bg-oat"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-ink/30 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-16 z-50 border-b border-sand bg-linen shadow-lift lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="container-page flex flex-col gap-1 py-4"
              >
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-sage-50 text-sage-700'
                          : 'text-ink hover:bg-oat/80'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-sage-500" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}

                <div className="mt-3 grid gap-2.5 border-t border-sand pt-4 sm:grid-cols-2">
                  <Link
                    to="/book"
                    className="btn-primary w-full justify-center py-3"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book Appointment</span>
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="btn-secondary w-full justify-center py-3"
                  >
                    <Phone className="h-4 w-4 text-sage-600" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
