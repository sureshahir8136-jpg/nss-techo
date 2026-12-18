import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { EVENTS_DATA, EventStatus } from '../data/siteData';

type FilterOption = 'All' | EventStatus;

const FILTERS: FilterOption[] = ['All', 'Upcoming', 'Ongoing', 'Past'];

export function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredEvents =
    activeFilter === 'All'
      ? EVENTS_DATA
      : EVENTS_DATA.filter((ev) => ev.status === activeFilter);

  return (
    <div className="space-y-14 pb-20">
      <PageHeader
        kicker="Programs & Drives"
        title="NSS Techo Events"
        description="Browse upcoming, ongoing, and past NSS Techo programs at The Maharaja Sayajirao University of Baroda. All event records below are editable placeholders."
      />

      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Segmented Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter events by status"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#1769D2]/15 bg-white/75 backdrop-blur-md p-1.5 shadow-sm"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1769D2] text-white shadow-sm'
                      : 'text-[#0B1F46]/75 hover:bg-[#EAF4FF] hover:text-[#0B1F46]'
                  }`}
                >
                  {filter === 'All' ? 'All Events' : `${filter} Events`}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#0B1F46]/65 font-mono-num">
            Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
          </p>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B1F46]">
              No {activeFilter} Events Listed
            </h2>
            <p className="text-sm text-[#0B1F46]/70">
              Add new entries in <span className="font-mono-num">src/data/siteData.ts</span> to populate this view.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="group glass-card rounded-3xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAF4FF]">
                  <ResilientImage
                    src={event.image}
                    alt={event.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1769D2]">
                      <span>{event.status}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.category}</span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-[#0B1F46] leading-snug">
                      {event.title}
                    </h2>

                    <div className="space-y-1.5 text-xs text-[#0B1F46]/75">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-[#1769D2] shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-[#1769D2] shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#1769D2] shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                      {event.shortDescription}
                    </p>
                  </div>

                  <Link
                    to={`/events/${event.id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F46] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1769D2]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
