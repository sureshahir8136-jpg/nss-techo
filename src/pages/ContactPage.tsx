import { useState, FormEvent } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Map,
  Instagram,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CONTACT_INFO, SITE_INFO } from '../data/siteData';
import { submitContactMessage } from '../services/submissionsService';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 2) nextErrors.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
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
      const id = await submitContactMessage(form);
      setReferenceId(id);
    } catch {
      setSubmitError(
        'Unable to send your message right now. Please try again in a moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="Get in Touch"
        title="Contact NSS Techo"
        description="Reach out to NSS Techo at The Maharaja Sayajirao University of Baroda for collaboration, volunteering queries, or community drive proposals."
      />

      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-7 sm:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1769D2]">
                  Official Unit Desk (Editable Placeholders)
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                  Contact Information
                </h2>
              </div>

              <div className="space-y-5 text-sm text-[#0B1F46]/85">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1F46]">
                      MSU Baroda Address (Placeholder)
                    </h3>
                    <p className="text-[#0B1F46]/75 leading-relaxed mt-0.5">
                      {CONTACT_INFO.officePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1F46]">
                      Official Email (Placeholder)
                    </h3>
                    <p className="text-[#0B1F46]/75 break-all mt-0.5">
                      {CONTACT_INFO.emailPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1F46]">
                      Phone / Desk Contact (Placeholder)
                    </h3>
                    <p className="text-[#0B1F46]/75 mt-0.5 font-mono-num">
                      {CONTACT_INFO.phonePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1F46]">
                      Unit Hours (Placeholder)
                    </h3>
                    <p className="text-[#0B1F46]/75 mt-0.5">
                      {CONTACT_INFO.officeHoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1769D2]/12 space-y-3">
                <h3 className="text-xs font-semibold text-[#0B1F46]/70">
                  Official Social Media
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {CONTACT_INFO.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#1769D2]/20 bg-[#EAF4FF]/70 px-4 py-2.5 text-xs font-semibold text-[#0B1F46] hover:bg-[#1769D2] hover:text-white transition-colors"
                      aria-label={`Follow NSS Techo on ${social.label} (${social.handle})`}
                    >
                      <Instagram className="h-4 w-4" />
                      <span>
                        {social.label} ({social.handle})
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-10 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1769D2]">Send a Message</p>
              <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                Write to Us
              </h2>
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

            {referenceId ? (
              <div className="rounded-2xl border border-[#1769D2]/25 bg-white/90 p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3 text-[#1769D2]">
                  <CheckCircle2 className="h-7 w-7 shrink-0" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F46]">
                      Message Saved Successfully
                    </h3>
                    <p className="text-xs text-[#0B1F46]/70">
                      Thank you, {form.name}. Inquiry Reference ID:{' '}
                      <span className="font-mono-num font-semibold text-[#0B1F46]">
                        {referenceId}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setReferenceId(null);
                    setForm(INITIAL_CONTACT);
                    setErrors({});
                    setSubmitError(null);
                  }}
                  className="rounded-xl bg-[#1769D2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1F46] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0B1F46]"
                    >
                      Your Name <span className="text-[#F4A340]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                    />
                    {errors.name && (
                      <p className="text-xs font-medium text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0B1F46]"
                    >
                      Email Address <span className="text-[#F4A340]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                    />
                    {errors.email && (
                      <p className="text-xs font-medium text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Subject <span className="text-[#F4A340]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Collaboration, volunteer inquiry, or event query"
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20"
                  />
                  {errors.subject && (
                    <p className="text-xs font-medium text-red-600">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0B1F46]"
                  >
                    Message <span className="text-[#F4A340]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full rounded-xl border border-[#1769D2]/25 bg-white/85 px-4 py-3 text-sm text-[#0B1F46] placeholder:text-[#0B1F46]/40 focus:border-[#1769D2] focus:outline-none focus:ring-2 focus:ring-[#1769D2]/20 resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs font-medium text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-7 py-3.5 text-[15px] font-semibold text-[#0B1F46] shadow-sm transition-all duration-150 hover:bg-[#e5932d] hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Section Placeholder */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B1F46]">
                Campus Location Map (Placeholder)
              </h2>
              <p className="text-sm text-[#0B1F46]/70">
                Faculty of Technology and Engineering, {SITE_INFO.universityName}, Vadodara
              </p>
            </div>
          </div>

          <div className="relative h-72 sm:h-80 w-full rounded-2xl border border-dashed border-[#1769D2]/35 bg-gradient-to-br from-[#EAF4FF] via-[#dceeff] to-[#c9e3ff] flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-[#1769D2] shadow-sm">
              <Map className="h-7 w-7" />
            </div>
            <div className="space-y-1 max-w-md">
              <p className="font-display text-base font-bold text-[#0B1F46]">
                MSU Baroda Campus Map Placeholder
              </p>
              <p className="text-xs sm:text-sm text-[#0B1F46]/75">
                Replace this container with your verified campus location map embed or
                coordinates for Faculty of Technology &amp; Engineering, Kalabhavan Campus,
                Vadodara, Gujarat.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
