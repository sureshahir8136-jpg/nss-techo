import { Link } from 'react-router-dom';
import {
  Compass,
  Target,
  HeartHandshake,
  Users,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { SITE_IMAGES, SITE_INFO } from '../data/siteData';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from '../components/BrandLogos';

const NSS_OBJECTIVES = [
  {
    num: '01.',
    title: 'Understand the Community',
    description:
      'Enable students to understand the social, economic, and environmental realities of the communities in which they live and study.',
  },
  {
    num: '02.',
    title: 'Identify Needs & Co-Create Solutions',
    description:
      'Encourage youth to recognize community challenges and collaborate respectfully with local residents on practical responses.',
  },
  {
    num: '03.',
    title: 'Develop Social & Civic Responsibility',
    description:
      'Cultivate a strong sense of civic duty, inclusivity, and empathy among university students beyond academic coursework.',
  },
  {
    num: '04.',
    title: 'Apply Knowledge to Real Contexts',
    description:
      'Bridge technical and academic learning with grassroots problem-solving for sustainable local development.',
  },
  {
    num: '05.',
    title: 'Build Leadership & Teamwork',
    description:
      'Develop democratic leadership, group living, and organizational discipline through camps and joint drives.',
  },
  {
    num: '06.',
    title: 'Promote National Integration & Harmony',
    description:
      'Foster unity, mutual respect, and readiness to respond constructively during community emergencies and social campaigns.',
  },
];

export function AboutPage() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="About Us · National Service Scheme"
        title="Serving Society Through Youth Leadership"
        description="Learn about the National Service Scheme, NSS Techo at The Maharaja Sayajirao University of Baroda, and our commitment to community development."
      />

      {/* Introduction & Institutional Overview */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-4 pb-4 border-b border-[#1769D2]/12">
              <NssTechoLogoSlot size="md" variant="light" />
              <MsuBarodaLogoSlot size="md" variant="light" />
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]">
                Introduction to NSS &amp; NSS Techo
              </h2>
              <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed">
                The National Service Scheme (NSS) is a student-centered public service program
                in India aimed at developing the personality and character of youth through
                voluntary community service. Established to connect higher education with
                society, NSS inspires students to learn through action and empathy.
              </p>
              <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed">
                <strong className="font-semibold text-[#0B1F46]">
                  {SITE_INFO.unitName}
                </strong>{' '}
                represents the active NSS unit at the Faculty of Technology and Engineering,{' '}
                {SITE_INFO.universityName}, {SITE_INFO.location}.{' '}
                <span className="text-[#1769D2]">
                  [Editable Placeholder: Insert official unit establishment year, unit code, and faculty history details here.]
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] rounded-3xl overflow-hidden shadow-lg border border-white/80">
              <ResilientImage
                src={SITE_IMAGES.heroVolunteering}
                alt="NSS Techo volunteers walking across the MSU Baroda campus"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* NSS Motto Highlight */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#0B1F46] via-[#133B7C] to-[#1769D2] p-8 sm:p-12 text-white shadow-xl">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#42C6D9]">
              The Official NSS Motto
            </p>
            <blockquote className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              “Not Me, But You”
            </blockquote>
            <p className="text-base text-sky-100/85 leading-relaxed">
              This timeless principle reminds every volunteer that individual well-being is
              deeply connected to the welfare of society—encouraging selfless service,
              humility, and democratic respect for every community member.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="glass-card rounded-3xl p-8 space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#1769D2]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
              Our Vision
            </h2>
            <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed">
              To nurture compassionate, socially conscious engineering and university youth at
              MSU Baroda who actively contribute toward sustainable, inclusive, and resilient
              communities.
            </p>
            <p className="text-xs text-[#1769D2]">
              Editable vision statement — refine with official unit charter text if desired.
            </p>
          </article>

          <article className="glass-card rounded-3xl p-8 space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#1769D2]">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
              Our Mission
            </h2>
            <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed">
              To engage student volunteers in consistent campus, urban, and rural outreach
              programs—spanning literacy, environmental protection, public health awareness, and
              civic cleanliness—while building teamwork and ethical leadership.
            </p>
            <p className="text-xs text-[#1769D2]">
              Editable mission statement — refine with official unit priorities.
            </p>
          </article>
        </div>
      </section>

      {/* Objectives of NSS */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
            Core Framework
          </p>
          <h2 className="font-display text-3xl font-bold text-[#0B1F46]">
            Objectives of NSS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NSS_OBJECTIVES.map((obj) => (
            <article key={obj.num} className="glass-card rounded-3xl p-6 space-y-3">
              <span className="font-mono-num text-sm font-semibold text-[#1769D2]">
                {obj.num}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B1F46]">
                {obj.title}
              </h3>
              <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                {obj.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Importance of Social Service & Commitment */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="glass-card rounded-3xl p-8 space-y-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
              Importance of Social Service in Student Life
            </h2>
            <p className="text-[15px] text-[#0B1F46]/80 leading-relaxed">
              Academic excellence gains deeper meaning when paired with human empathy.
              Volunteering helps students step beyond theoretical problem-solving to witness
              real civic challenges, communicate across diverse backgrounds, and cultivate
              humility, resilience, and shared responsibility.
            </p>
          </article>

          <article className="glass-card rounded-3xl p-8 space-y-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
              Our Commitment to Community Development
            </h2>
            <p className="text-[15px] text-[#0B1F46]/80 leading-relaxed">
              At MSU Baroda, NSS Techo commits to consistent, respectful engagement rather than
              one-day gestures—working alongside local schools, civic partners, and adopted
              communities throughout the academic year.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/activities"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1769D2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B1F46]"
              >
                <span>View Our Activities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1769D2]/25 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#0B1F46] transition-colors hover:bg-[#EAF4FF]"
              >
                <Users className="h-4 w-4 text-[#1769D2]" />
                <span>Meet Our Team</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
