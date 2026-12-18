import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  HeartHandshake,
  Users,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  INTEREST_AREA_OPTIONS,
  SEMESTER_OPTIONS,
  submitVolunteerApplication,
} from '../services/submissionsService';

interface JoinFormState {
  fullName: string;
  email: string;
  department: string;
  semester: string;
  contactNumber: string;
  interestArea: string;
}

const INITIAL_FORM: JoinFormState = {
  fullName: '',
  email: '',
  department: '',
  semester: '',
  contactNumber: '',
  interestArea: 'Community Service & Outreach',
};

const BENEFITS = [
  'Develop practical leadership, event organization, and teamwork experience.',
  'Connect with peers across engineering departments at MSU Baroda.',
  'Engage directly with environmental, literacy, and public health initiatives.',
  'Build civic awareness and eligibility for official NSS certification upon completing unit requirements.',
];

const RESPONSIBILITIES = [
  'Uphold the NSS motto “Not Me, But You” with empathy and discipline.',
  'Participate consistently in scheduled campus drives and community activities.',
  'Collaborate respectfully with faculty coordinators, programme officers, and local residents.',
  'Maintain accurate attendance and reflection logs for unit activities and special camps.',
];

export function JoinPage() {
  const [form, setForm] = useState<JoinFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof JoinFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<
    (JoinFormState & { referenceId: string }) | null
  >(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof JoinFormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.department.trim().length < 2) {
      nextErrors.department = 'Please enter your department or branch.';
    }
    if (!form.semester.trim()) {
      nextErrors.semester = 'Please select your current semester.';
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(form.contactNumber.trim())) {
      nextErrors.contactNumber = 'Please enter a valid 10-digit contact number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const referenceId = await submitVolunteerApplication(form);
      setSubmittedData({ ...form, referenceId });
    } catch {
      setSubmitError(
        'Could not save your application right now. Please check your internet connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="Volunteer Enrollment · MSU Baroda"
        title="Join NSS Techo"
        description="Step into community leadership at The Maharaja Sayajirao University of Baroda. Discover why students volunteer with NSS and register your interest below."
      />

      {/* Why Join, Benefits & Responsibilities */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="glass-card rounded-3xl p-7 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1769D2]">
            <HeartHandshake className="h-5 w-5" />
            <span>Why Join NSS?</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]">
            Grow as a Leader While Serving Your Community
          </h2>
          <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed max-w-4xl">
            University life is an ideal time to look beyond textbooks and contribute to the
            society around us. NSS Techo welcomes motivated students from the Faculty of
            Technology and Engineering at MSU Baroda to turn empathy into organized,
            measurable community action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="glass-card rounded-3xl p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B1F46]">
                Benefits of Volunteering
              </h3>
            </div>
            <ul className="space-y-3">
              {BENEFITS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0B1F46]/80 leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#1769D2] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="glass-card rounded-3xl p-7 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B1F46]">
                Volunteer Responsibilities
              </h3>
            </div>
            <ul className="space-y-3">
              {RESPONSIBILITIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0B1F46]/80 leading-relaxed"
                >
                  <Users className="h-4 w-4 text-[#1769D2] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
              Student Volunteer Registration
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]">
              Register Your Interest
            </h2>
            <p className="text-sm text-[#0B1F46]/75">
              Fill out your student details below to join the upcoming NSS Techo orientation
              and volunteer drives.
            </p>
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50/90 p-4 flex items-start gap-3 text-sm text-red-800"
            >
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <p>{submitError}</p>
            </div>
          )}

          {submittedData ? (
            <div className="rounded-2xl border border-[#1769D2]/25 bg-white/90 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3 text-[#1769D2]">
                <CheckCircle2 className="h-7 w-7 shrink-0" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0B1F46]">
                    Application Submitted Successfully
                  </h3>
                  <p className="text-xs text-[#0B1F46]/70">
                    Your volunteer registration has been saved. Reference ID:{' '}
                    <span className="font-mono-num font-semibold text-[#0B1F46]">
                      {submittedData.referenceId}
                    </span>
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#1769D2]/12 text-sm">
                <div>
                  <dt className="text-xs text-[#0B1F46]/60">Full Name</dt>
                  <dd className="font-semibold text-[#0B1F46]">{submittedData.fullName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#0B1F46]/60">Email Address</dt>
                  <dd className="font-semibold text-[#0B1F46]">{submittedData.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#0B1F46]/60">Department</dt>
                  <dd className="font-semibold text-[#0B1F46]">{submittedData.department}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#0B1F46]/60">Semester</dt>
                  <dd className="font-semibold text-[#0B1F46]">{submittedData.semester}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#0B1F46]/60">Contact Number</dt>
                  <dd className="font-semibold text-[#0B1F46] font-mono-num">
                    {submittedData.contactNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#0B1F46]/60">Preferred Vertical</dt>
                  <dd className="font-semibold text-[#0B1F46]">{submittedData.interestArea}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  setForm(INITIAL_FORM);
                  setErrors({});
                  setSubmitError(null);
                }}
                className="rounded-xl bg-[#1769D2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1F46] transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="join-name"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Full Name <span className="text-[#F4A340]">*</span>
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  />
                  {errors.fullName && (
                    <p className="text-xs font-medium text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="join-email"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Email Address <span className="text-[#F4A340]">*</span>
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="student@example.com"
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  />
                  {errors.email && (
                    <p className="text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="join-department"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Department / Branch <span className="text-[#F4A340]">*</span>
                  </label>
                  <input
                    id="join-department"
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    placeholder="e.g., Computer Science / Civil / Mechanical"
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  />
                  {errors.department && (
                    <p className="text-xs font-medium text-red-600">{errors.department}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="join-semester"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Semester <span className="text-[#F4A340]">*</span>
                  </label>
                  <select
                    id="join-semester"
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: e.target.value })}
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  >
                    <option value="">Select semester</option>
                    {SEMESTER_OPTIONS.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>
                  {errors.semester && (
                    <p className="text-xs font-medium text-red-600">{errors.semester}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="join-phone"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Contact Number <span className="text-[#F4A340]">*</span>
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    value={form.contactNumber}
                    onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  />
                  {errors.contactNumber && (
                    <p className="text-xs font-medium text-red-600">
                      {errors.contactNumber}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="join-interest"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Primary Area of Interest
                  </label>
                  <select
                    id="join-interest"
                    value={form.interestArea}
                    onChange={(e) => setForm({ ...form, interestArea: e.target.value })}
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  >
                    {INTEREST_AREA_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-8 py-3.5 text-[15px] font-semibold text-[#0B1F46] shadow-sm transition-all duration-150 hover:bg-[#e5932d] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2] disabled:opacity-60 disabled:pointer-events-none"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {isSubmitting ? 'Saving Application...' : 'Submit Volunteer Application'}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
