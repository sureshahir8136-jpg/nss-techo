import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  HeartHandshake,
  Sprout,
  Award,
} from 'lucide-react';
import {
  ACTIVITIES_DATA,
  EVENTS_DATA,
  GALLERY_DATA,
  IMPACT_STATS,
  SITE_IMAGES,
  SITE_INFO,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from '../components/BrandLogos';

export function HomePage() {
  const featuredActivities = ACTIVITIES_DATA.slice(0, 4);
  const previewEvents = EVENTS_DATA.slice(0, 3);
  const previewGallery = GALLERY_DATA.slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#0B1F46] text-white">
        {/* Background MSU Baroda Heritage Campus Imagery + Contrast Scrim */}
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_IMAGES.heroCampus}
            alt="The Maharaja Sayajirao University of Baroda heritage campus building, Vadodara"
            className="h-full w-full object-cover object-center"
            eager
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1F46]/90 via-[#0B1F46]/68 to-[#0B1F46]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/80 via-transparent to-[#0B1F46]/30"
          />
        </div>

        <div className="relative mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Primary Message */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#42C6D9]">
                {SITE_INFO.unitName} · {SITE_INFO.universityName} · Vadodara
              </p>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.08]">
                  Not Me, But You
                </h1>
                <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold text-[#EAF4FF] leading-snug max-w-2xl">
                  {SITE_INFO.heroSubheading}
                </p>
              </div>

              <p className="text-base sm:text-[17px] text-sky-100/90 leading-relaxed max-w-2xl">
                {SITE_INFO.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/join"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-6 py-3.5 text-[15px] font-semibold text-[#0B1F46] shadow-lg transition-all duration-150 hover:bg-[#e5932d] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
                >
                  <span>Join NSS</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/activities"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/12 backdrop-blur-md px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-150 hover:bg-white/22 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42C6D9] whitespace-nowrap"
                >
                  <span>Explore Activities</span>
                </Link>
              </div>
            </div>

            {/* Floating Glassmorphism Showcase Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="glass-dark rounded-2xl p-6 space-y-4 transition-transform duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <NssTechoLogoSlot size="md" variant="dark" />
                  <MsuBarodaLogoSlot size="md" variant="dark" />
                </div>
                <div className="space-y-1.5 pt-1 border-t border-white/15">
                  <p className="text-xs font-medium text-[#42C6D9]">
                    Faculty of Technology &amp; Engineering
                  </p>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Youth Leadership in Action
                  </h2>
                  <p className="text-sm text-sky-100/80 leading-relaxed">
                    Bridging engineering students with grassroots community service across Vadodara.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-dark rounded-2xl p-5 space-y-2 transition-transform duration-200 hover:-translate-y-1">
                  <HeartHandshake className="h-5 w-5 text-[#F4A340]" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Civic Outreach
                  </h3>
                  <p className="text-xs text-sky-100/75 leading-relaxed">
                    Education, health, and rural camp initiatives.
                  </p>
                </div>

                <div className="glass-dark rounded-2xl p-5 space-y-2 transition-transform duration-200 hover:-translate-y-1">
                  <Sprout className="h-5 w-5 text-[#42C6D9]" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Green Campus
                  </h3>
                  <p className="text-xs text-sky-100/75 leading-relaxed">
                    Tree plantation and clean campus stewardship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT STATISTICS WITH ANIMATED COUNTERS */}
      <section aria-label="Unit Impact Statistics" className="-mt-12 relative z-10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#1769D2]/12">
              {IMPACT_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`space-y-1.5 ${idx > 0 ? 'pt-4 sm:pt-0 lg:pl-8' : ''}`}
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#1769D2]">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F46]">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#0B1F46]/60">{stat.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 pt-4 border-t border-[#1769D2]/10 text-xs text-[#0B1F46]/60">
              Preview figures shown above are editable placeholders in{' '}
              <span className="font-mono-num">siteData.ts</span> — replace with verified NSS Techo annual unit statistics.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT NSS PREVIEW SECTION */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] rounded-3xl overflow-hidden shadow-lg border border-white/80">
              <ResilientImage
                src={SITE_IMAGES.ruralNssCamp}
                alt="NSS volunteers planning community development in a rural Gujarat outreach camp"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 glass-dark rounded-2xl p-4 text-white">
                <p className="text-xs font-medium text-[#42C6D9]">
                  National Service Scheme · Ministry of Youth Affairs &amp; Sports
                </p>
                <p className="text-sm font-medium mt-1">
                  Developing student character through selfless community service.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
                About NSS Techo · MSU Baroda
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46] leading-tight">
                Service, Teamwork, and Responsible Citizenship
              </h2>
            </div>

            <div className="space-y-4 text-[15.5px] text-[#0B1F46]/80 leading-relaxed">
              <p>
                The National Service Scheme (NSS) empowers university students to understand
                social realities and apply their education toward meaningful community welfare.
                At NSS Techo, students of The Maharaja Sayajirao University of Baroda come
                together beyond classrooms to serve neighborhoods, schools, and rural communities.
              </p>
              <p>
                Through structured campus drives, awareness campaigns, and special outreach camps,
                volunteers cultivate empathy, organizational leadership, and lifelong civic spirit.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="glass-card rounded-2xl p-4 space-y-1">
                <div className="flex items-center gap-2 text-[#1769D2] font-semibold text-sm">
                  <Users className="h-4 w-4" />
                  <span>Youth Empowerment</span>
                </div>
                <p className="text-xs text-[#0B1F46]/70 leading-relaxed">
                  Hands-on leadership and team coordination for student volunteers.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-4 space-y-1">
                <div className="flex items-center gap-2 text-[#1769D2] font-semibold text-sm">
                  <Award className="h-4 w-4" />
                  <span>Community Impact</span>
                </div>
                <p className="text-xs text-[#0B1F46]/70 leading-relaxed">
                  Sustained environmental, health, and literacy initiatives in Vadodara.
                </p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F46] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1769D2] whitespace-nowrap"
              >
                <span>Read About NSS Techo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED ACTIVITIES SECTION */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
              Core Volunteering Verticals
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
              Featured Activities
            </h2>
            <p className="text-[15px] text-[#0B1F46]/75">
              Regular student-led drives addressing sustainability, civic hygiene, health, and education.
            </p>
          </div>
          <Link
            to="/activities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] hover:text-[#0B1F46] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore All 8 Activities</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredActivities.map((activity) => (
            <article
              key={activity.id}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAF4FF]">
                <ResilientImage
                  src={activity.image}
                  alt={activity.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#1769D2]">
                    {activity.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B1F46]">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                    {activity.shortDescription}
                  </p>
                </div>

                <Link
                  to="/activities"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] hover:text-[#0B1F46] transition-colors pt-2 border-t border-[#1769D2]/10"
                >
                  <span>Explore More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. UPCOMING & FEATURED EVENTS SECTION */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
              Unit Calendar &amp; Programs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
              Upcoming &amp; Ongoing Events
            </h2>
            <p className="text-[15px] text-[#0B1F46]/75">
              Editable event slots ready for official NSS Techo schedules and announcements.
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] hover:text-[#0B1F46] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full Calendar</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewEvents.map((event) => (
            <article
              key={event.id}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EAF4FF]">
                <ResilientImage
                  src={event.image}
                  alt={event.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#1769D2] font-medium">
                    <span>{event.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{event.category}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0B1F46] leading-snug">
                    {event.title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-[#0B1F46]/70">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#1769D2] shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#1769D2] shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                    {event.shortDescription}
                  </p>
                </div>

                <Link
                  to={`/events/${event.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1769D2]/25 bg-[#EAF4FF]/70 px-4 py-2.5 text-sm font-semibold text-[#0B1F46] transition-colors hover:bg-[#1769D2] hover:text-white"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. PHOTO GALLERY PREVIEW */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
              Moments of Service
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
              Photo Gallery Preview
            </h2>
            <p className="text-[15px] text-[#0B1F46]/75">
              Illustrative volunteering photography — ready to be replaced with official NSS Techo photographs.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] hover:text-[#0B1F46] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {previewGallery.map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-white/80 block"
            >
              <ResilientImage
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/85 via-[#0B1F46]/20 to-transparent"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="text-[11px] font-medium text-[#42C6D9]">
                  {item.category}
                </p>
                <p className="font-display text-sm font-semibold leading-snug mt-0.5">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. JOIN OUR MOVEMENT CTA SECTION */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F46] via-[#133B7C] to-[#1769D2] p-8 sm:p-12 lg:p-16 text-white shadow-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-[#42C6D9]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-[#F4A340]/15 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#42C6D9]">
                Join Our Movement · MSU Baroda
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Step Forward. Serve With Purpose.
              </h2>
              <p className="text-base text-sky-100/85 leading-relaxed">
                Become part of NSS Techo at The Maharaja Sayajirao University of Baroda. Build
                meaningful friendships, develop leadership skills, and contribute directly to
                communities around Vadodara.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/join"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-6 py-3.5 text-[15px] font-semibold text-[#0B1F46] shadow-lg transition-all duration-150 hover:bg-[#e5932d] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Register as Volunteer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <span>Contact Unit</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
