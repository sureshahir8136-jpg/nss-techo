import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, X, Calendar } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { ACTIVITIES_DATA, ActivityItem } from '../data/siteData';

export function ActivitiesPage() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedActivity(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="Social Service & Outreach"
        title="NSS Techo Activities"
        description="Eight key social, environmental, educational, and health initiatives led by student volunteers at The Maharaja Sayajirao University of Baroda."
      />

      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITIES_DATA.map((activity) => (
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

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#1769D2]">
                    {activity.category}
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#0B1F46]">
                    {activity.title}
                  </h2>
                  <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                    {activity.shortDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedActivity(activity)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1769D2]/25 bg-[#EAF4FF]/70 px-4 py-2.5 text-sm font-semibold text-[#0B1F46] transition-colors hover:bg-[#1769D2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2]"
                >
                  <span>Explore More</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F46]/65 backdrop-blur-sm p-4"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card bg-white/95 rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-t-3xl bg-[#EAF4FF]">
              <ResilientImage
                src={selectedActivity.image}
                alt={selectedActivity.imageAlt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Close activity details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F46]/75 text-white backdrop-blur-md transition-colors hover:bg-[#0B1F46]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#1769D2]">
                  {selectedActivity.category}
                </p>
                <h2
                  id="activity-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]"
                >
                  {selectedActivity.title}
                </h2>
              </div>

              <p className="text-[15px] text-[#0B1F46]/80 leading-relaxed">
                {selectedActivity.fullDescription}
              </p>

              <div className="space-y-2.5 pt-2">
                <h3 className="font-display text-sm font-semibold text-[#0B1F46]">
                  Key Focus Areas
                </h3>
                <ul className="space-y-2">
                  {selectedActivity.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 text-sm text-[#0B1F46]/80"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1769D2] shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#0B1F46]/70 pt-3 border-t border-[#1769D2]/12">
                <Calendar className="h-4 w-4 text-[#1769D2] shrink-0" />
                <span>{selectedActivity.scheduleNote}</span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="rounded-xl border border-[#0B1F46]/20 px-4 py-2.5 text-sm font-semibold text-[#0B1F46] hover:bg-[#EAF4FF]"
                >
                  Close
                </button>
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F4A340] px-5 py-2.5 text-sm font-semibold text-[#0B1F46] shadow-sm hover:bg-[#e5932d]"
                >
                  <span>Volunteer for This Drive</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
