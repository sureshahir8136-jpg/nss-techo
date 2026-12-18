import { User, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TEAM_DATA, TeamMember } from '../data/siteData';

const ROLE_GROUPS: Array<{
  group: TeamMember['roleGroup'];
  subtitle: string;
}> = [
  {
    group: 'Faculty Coordinator',
    subtitle: 'Academic guidance and institutional mentorship for NSS Techo.',
  },
  {
    group: 'Programme Officer',
    subtitle: 'Unit administration, annual action planning, and official NSS coordination.',
  },
  {
    group: 'Student Coordinators',
    subtitle: 'Student leadership managing drives, logistics, and volunteer teams.',
  },
  {
    group: 'Volunteer Team',
    subtitle: 'Dedicated student volunteers driving campus and community outreach.',
  },
];

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="glass-card rounded-3xl p-6 flex flex-col items-start space-y-4 transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-center gap-4 w-full">
        {/* Replaceable Portrait Placeholder */}
        <div className="relative h-20 w-20 rounded-2xl overflow-hidden bg-gradient-to-br from-[#EAF4FF] to-[#cfe5ff] border border-[#1769D2]/20 flex flex-col items-center justify-center shrink-0">
          {member.photoUrl ? (
            <img
              src={member.photoUrl}
              alt={member.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-[#1769D2] text-center p-1">
              <User className="h-6 w-6 opacity-80" />
              <span className="text-[10px] font-semibold mt-0.5">
                {member.initials} · Photo
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="font-display text-lg font-bold text-[#0B1F46] leading-snug">
            {member.name}
          </h3>
          <p className="text-sm font-semibold text-[#1769D2]">
            {member.designation}
          </p>
        </div>
      </div>

      <p className="text-xs font-medium text-[#0B1F46]/65">
        {member.departmentPlaceholder}
      </p>

      <p className="text-sm text-[#0B1F46]/80 leading-relaxed pt-2 border-t border-[#1769D2]/10 w-full">
        {member.bio}
      </p>
    </article>
  );
}

export function TeamPage() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="Our Team · NSS Techo MSU Baroda"
        title="Leadership & Volunteer Team"
        description="Meet the faculty mentors, programme officers, student coordinators, and volunteers powering NSS Techo. Profile slots below are ready for actual names and photographs."
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="glass-card-subtle rounded-2xl p-4 sm:p-5 flex items-center gap-3 text-sm text-[#0B1F46]/80">
          <Users className="h-5 w-5 text-[#1769D2] shrink-0" />
          <p>
            All member names, departments, and portrait slots below are structured placeholders in{' '}
            <span className="font-mono-num text-xs">src/data/siteData.ts</span> — no names or credentials have been fabricated.
          </p>
        </div>

        {ROLE_GROUPS.map(({ group, subtitle }) => {
          const members = TEAM_DATA.filter((m) => m.roleGroup === group);
          const gridClass =
            members.length === 1
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : members.length <= 3
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';

          return (
            <section key={group} className="space-y-6">
              <div className="space-y-1.5 pb-3 border-b border-[#1769D2]/12">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]">
                  {group}
                </h2>
                <p className="text-sm text-[#0B1F46]/70">{subtitle}</p>
              </div>

              <div className={gridClass}>
                {members.map((member) => (
                  <TeamCard key={member.id} member={member} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
