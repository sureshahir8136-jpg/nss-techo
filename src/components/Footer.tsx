import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, ArrowUpRight, Instagram } from 'lucide-react';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from './BrandLogos';
import { CONTACT_INFO, SITE_INFO } from '../data/siteData';

const QUICK_LINKS_COL1 = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/team' },
  { label: 'Activities', to: '/activities' },
];

const QUICK_LINKS_COL2 = [
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Join NSS', to: '/join' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Coordinator Portal', to: '/coordinator' },
];

export function Footer() {
  return (
    <footer className="relative bg-[#0B1F46] text-white overflow-hidden">
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#1769D2]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#42C6D9]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Institutional Identity & Both Logos */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <NssTechoLogoSlot size="md" variant="dark" />
              <div className="h-8 w-px bg-white/20" aria-hidden="true" />
              <MsuBarodaLogoSlot size="md" variant="dark" />
            </div>

            <div className="space-y-2 max-w-md">
              <h2 className="font-display text-xl font-bold tracking-tight text-white">
                {SITE_INFO.unitName} · {SITE_INFO.universityShort}
              </h2>
              <p className="text-sm text-sky-100/80 leading-relaxed">
                {SITE_INFO.universityName}, {SITE_INFO.location}. Guided by the NSS motto{' '}
                <span className="text-[#42C6D9] font-medium">“{SITE_INFO.motto}”</span>,
                nurturing socially responsible student leaders through community engagement.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {CONTACT_INFO.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-sky-100 transition-colors hover:border-[#42C6D9]/50 hover:bg-white/10 whitespace-nowrap"
                  aria-label={`Follow NSS Techo on ${social.label} (${social.handle})`}
                >
                  <Instagram className="h-3.5 w-3.5 text-[#42C6D9]" />
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#42C6D9]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-sky-200">
              Quick Navigation
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <ul className="space-y-2.5">
                {QUICK_LINKS_COL1.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sky-100/80 transition-colors hover:text-white whitespace-nowrap"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {QUICK_LINKS_COL2.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sky-100/80 transition-colors hover:text-white whitespace-nowrap"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-sky-200">
              Unit Contact (Placeholders)
            </h3>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3.5 text-sm text-sky-100/85">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#42C6D9] shrink-0 mt-1" />
                <p className="leading-relaxed text-xs sm:text-sm">
                  {CONTACT_INFO.officePlaceholder}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#42C6D9] shrink-0" />
                <span className="text-xs sm:text-sm break-all">
                  {CONTACT_INFO.emailPlaceholder}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#42C6D9] shrink-0" />
                <span className="text-xs sm:text-sm">
                  {CONTACT_INFO.officeHoursPlaceholder}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-100/65">
          <p>{SITE_INFO.copyrightText}</p>
          <p>Faculty of Technology &amp; Engineering · Vadodara, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
