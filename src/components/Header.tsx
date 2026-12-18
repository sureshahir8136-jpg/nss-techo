import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from './BrandLogos';
import { SITE_INFO } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/team' },
  { label: 'Activities', to: '/activities' },
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Join NSS', to: '/join' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 glass-nav transition-colors duration-200">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Prominent NSS Techo Logo + Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2] rounded-lg py-1"
            aria-label="NSS Techo – MSU Baroda Home"
          >
            <NssTechoLogoSlot size="sm" variant="light" />
            <span className="font-display text-[17px] font-bold tracking-tight text-[#0B1F46] whitespace-nowrap shrink-0">
              {SITE_INFO.unitName}
            </span>
          </Link>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 text-[14px] font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#1769D2] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#1769D2] after:rounded-full'
                      : 'text-[#0B1F46]/75 hover:text-[#1769D2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Balanced MSU Logo + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center">
              <MsuBarodaLogoSlot size="sm" variant="light" />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1769D2]/20 bg-white/75 text-[#0B1F46] transition-colors hover:bg-[#EAF4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden border-t border-[#1769D2]/12 bg-white/95 backdrop-blur-xl shadow-lg"
        >
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 py-4 space-y-2">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#0B1F46]/10 sm:hidden">
              <span className="text-xs font-medium text-[#0B1F46]/70">
                The Maharaja Sayajirao University of Baroda
              </span>
              <MsuBarodaLogoSlot size="sm" variant="light" />
            </div>

            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAF4FF] text-[#1769D2] font-semibold'
                        : 'text-[#0B1F46]/85 hover:bg-[#EAF4FF]/60 hover:text-[#1769D2]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
