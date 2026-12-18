import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { EVENTS_DATA } from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';

export function EventDetailPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const event = EVENTS_DATA.find((item) => item.id === eventId);

  if (!event) {
    return (
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-20 text-center space-y-5">
        <div className="glass-card rounded-3xl p-10 space-y-4">
          <h1 className="font-display text-3xl font-bold text-[#0B1F46]">
            Event Not Found
          </h1>
          <p className="text-[#0B1F46]/75">
            The requested event record could not be located. Please browse the events calendar.
          </p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1769D2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B1F46]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Events</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Top Banner */}
      <section className="bg-gradient-to-br from-[#0B1F46] via-[#113675] to-[#1769D2] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Events</span>
          </Link>

          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#42C6D9]">
              <span>{event.status} Event</span>
              <span aria-hidden="true">·</span>
              <span>{event.category}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              {event.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 space-y-8">
        <div className="rounded-3xl overflow-hidden shadow-xl border border-white/80 aspect-[16/8] bg-[#EAF4FF]">
          <ResilientImage
            src={event.image}
            alt={event.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-8 glass-card rounded-3xl p-7 sm:p-10 space-y-7">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                Event Overview
              </h2>
              <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed">
                {event.fullDescription}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#1769D2]/12">
              <h3 className="font-display text-lg font-bold text-[#0B1F46]">
                Program Highlights (Editable)
              </h3>
              <ul className="space-y-2.5">
                {event.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-[#0B1F46]/80"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#1769D2] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#EAF4FF]/70 border border-[#1769D2]/15 p-4 flex items-start gap-3 text-sm text-[#0B1F46]/80">
              <Info className="h-5 w-5 text-[#1769D2] shrink-0 mt-0.5" />
              <p>{event.coordinatorNote}</p>
            </div>
          </div>

          {/* Right Schedule & Action Sidebar */}
          <aside className="lg:col-span-4 glass-card rounded-3xl p-6 sm:p-7 space-y-6">
            <h2 className="font-display text-lg font-bold text-[#0B1F46] pb-3 border-b border-[#1769D2]/12">
              Schedule &amp; Venue Details
            </h2>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-[#1769D2] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-medium text-[#0B1F46]/60">Date</dt>
                  <dd className="font-semibold text-[#0B1F46]">{event.date}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#1769D2] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-medium text-[#0B1F46]/60">Timing</dt>
                  <dd className="font-semibold text-[#0B1F46]">{event.time}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#1769D2] shrink-0 mt-1" />
                <div>
                  <dt className="text-xs font-medium text-[#0B1F46]/60">Location</dt>
                  <dd className="font-semibold text-[#0B1F46]">{event.location}</dd>
                </div>
              </div>
            </dl>

            <div className="pt-2 space-y-3">
              <Link
                to="/join"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-5 py-3 text-sm font-semibold text-[#0B1F46] shadow-sm transition-colors hover:bg-[#e5932d]"
              >
                <span>Volunteer for Event</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-xl border border-[#1769D2]/25 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#0B1F46] hover:bg-[#EAF4FF]"
              >
                Contact Coordinators
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
