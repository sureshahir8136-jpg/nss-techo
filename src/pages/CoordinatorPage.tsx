import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  Download,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Users,
  Mail,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from '../firebase';
import { PageHeader } from '../components/PageHeader';
import {
  ApplicationStatus,
  ContactMessageRecord,
  ContactStatus,
  deleteContactMessage,
  deleteVolunteerApplication,
  fetchContactMessages,
  fetchVolunteerApplications,
  updateContactMessageStatus,
  updateVolunteerApplication,
  VolunteerApplicationRecord,
} from '../services/submissionsService';

function formatTimestamp(ts?: { toDate?: () => Date } | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  return ts.toDate().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsv(val: string): string {
  const safe = val.replace(/"/g, '""');
  return `"${safe}"`;
}

export function CoordinatorPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'applications' | 'messages'>(
    'applications'
  );
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>(
    'all'
  );
  const [applications, setApplications] = useState<VolunteerApplicationRecord[]>(
    []
  );
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isAuthorizedAdmin = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  const loadRecords = async () => {
    if (!isAuthorizedAdmin) return;
    setLoading(true);
    setLoadError(null);
    try {
      const [apps, msgs] = await Promise.all([
        fetchVolunteerApplications(),
        fetchContactMessages(),
      ]);
      setApplications(apps);
      setMessages(msgs);
    } catch {
      setLoadError(
        'Could not load records. Verify you are signed in with the authorized coordinator Google account.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && isAuthorizedAdmin) {
      void loadRecords();
    }
  }, [authReady, isAuthorizedAdmin]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : 'Google sign-in was cancelled or blocked.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setApplications([]);
    setMessages([]);
  };

  const handleApplicationStatus = async (
    app: VolunteerApplicationRecord,
    nextStatus: ApplicationStatus
  ) => {
    setBusyId(app.id);
    setLoadError(null);
    try {
      await updateVolunteerApplication(app.id, nextStatus, app.notes || '');
      setApplications((prev) =>
        prev.map((item) =>
          item.id === app.id ? { ...item, status: nextStatus } : item
        )
      );
    } catch {
      setLoadError('Could not update application status. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteApplication = async (id: string) => {
    setBusyId(id);
    setLoadError(null);
    try {
      await deleteVolunteerApplication(id);
      setApplications((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setLoadError('Could not delete the selected application.');
    } finally {
      setBusyId(null);
    }
  };

  const handleMessageStatus = async (
    msg: ContactMessageRecord,
    nextStatus: ContactStatus
  ) => {
    setBusyId(msg.id);
    setLoadError(null);
    try {
      await updateContactMessageStatus(msg.id, nextStatus);
      setMessages((prev) =>
        prev.map((item) =>
          item.id === msg.id ? { ...item, status: nextStatus } : item
        )
      );
    } catch {
      setLoadError('Could not update inquiry status. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    setBusyId(id);
    setLoadError(null);
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setLoadError('Could not delete the selected inquiry.');
    } finally {
      setBusyId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Full Name',
      'Email',
      'Department',
      'Semester',
      'Contact Number',
      'Area of Interest',
      'Status',
      'Submitted At',
    ];
    const rows = applications.map((a) => [
      escapeCsv(a.id),
      escapeCsv(a.fullName),
      escapeCsv(a.email),
      escapeCsv(a.department),
      escapeCsv(a.semester),
      escapeCsv(a.contactNumber),
      escapeCsv(a.interestArea),
      escapeCsv(a.status),
      escapeCsv(formatTimestamp(a.createdAt)),
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join(
      '\n'
    );
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nss-techo-volunteer-applications.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredApplications =
    statusFilter === 'all'
      ? applications
      : applications.filter((a) => a.status === statusFilter);

  return (
    <div className="space-y-12 pb-20">
      <PageHeader
        kicker="Coordinator Portal · Protected Records"
        title="Volunteer Applications & Inquiries"
        description="Authorized NSS Techo coordinators can review saved student registrations, update approval statuses, and export records securely."
      />

      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {!authReady ? (
          <div className="glass-card rounded-3xl p-10 text-center text-sm text-[#0B1F46]/70">
            Checking coordinator session...
          </div>
        ) : !user ? (
          <div className="glass-card rounded-3xl max-w-xl mx-auto p-8 sm:p-10 text-center space-y-5">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#1769D2] mx-auto">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                Coordinator Sign-In Required
              </h2>
              <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                Student registration details are protected. Sign in with the
                authorized coordinator Google account ({ADMIN_EMAIL}) to view
                and manage submissions.
              </p>
            </div>
            {authError && (
              <p className="text-xs font-medium text-red-600">{authError}</p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1769D2] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0B1F46] transition-colors"
            >
              <LogIn className="h-4 w-4" />
              <span>Sign In with Google</span>
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="glass-card rounded-3xl max-w-xl mx-auto p-8 sm:p-10 text-center space-y-5">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 mx-auto">
              <AlertCircle className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                Access Restricted
              </h2>
              <p className="text-sm text-[#0B1F46]/75 leading-relaxed">
                Signed in as <span className="font-semibold">{user.email}</span>.
                Only the authorized unit coordinator ({ADMIN_EMAIL}) can read
                saved student records.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B1F46]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F46] hover:bg-[#EAF4FF]"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Coordinator Toolbar */}
            <div className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('applications')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'applications'
                      ? 'bg-[#1769D2] text-white'
                      : 'bg-[#EAF4FF]/70 text-[#0B1F46] hover:bg-[#EAF4FF]'
                  }`}
                >
                  <Users className="h-4 w-4" />
                  <span>Student Applications ({applications.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'messages'
                      ? 'bg-[#1769D2] text-white'
                      : 'bg-[#EAF4FF]/70 text-[#0B1F46] hover:bg-[#EAF4FF]'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact Inquiries ({messages.length})</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={loadRecords}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#1769D2]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F46] hover:bg-[#EAF4FF]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                  />
                  <span>Refresh</span>
                </button>

                {activeTab === 'applications' && applications.length > 0 && (
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4A340] px-4 py-2 text-xs font-semibold text-[#0B1F46] hover:bg-[#e5932d]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B1F46]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F46] hover:bg-red-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {loadError && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {loadError}
              </div>
            )}

            {activeTab === 'applications' ? (
              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-bold text-[#0B1F46]">
                    Saved Student Applications
                  </h2>

                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF4FF]/80 p-1">
                    {(['all', 'pending', 'reviewed', 'approved'] as const).map(
                      (status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setStatusFilter(status)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                            statusFilter === status
                              ? 'bg-[#1769D2] text-white'
                              : 'text-[#0B1F46]/75 hover:text-[#0B1F46]'
                          }`}
                        >
                          {status}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {loading ? (
                  <p className="text-sm text-[#0B1F46]/70 py-6">
                    Loading student records...
                  </p>
                ) : filteredApplications.length === 0 ? (
                  <p className="text-sm text-[#0B1F46]/70 py-6">
                    No student applications found in this filter.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {filteredApplications.map((app) => (
                      <article
                        key={app.id}
                        className="rounded-2xl border border-[#1769D2]/15 bg-white/85 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#1769D2] font-semibold">
                            <span className="uppercase">{app.status}</span>
                            <span aria-hidden="true">·</span>
                            <span>{app.interestArea}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-num text-[#0B1F46]/60">
                              {formatTimestamp(app.createdAt)}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#0B1F46]">
                            {app.fullName}
                          </h3>
                          <p className="text-sm text-[#0B1F46]/80">
                            {app.department} · {app.semester}
                          </p>
                          <p className="text-xs text-[#0B1F46]/70 font-mono-num">
                            {app.email} · {app.contactNumber} · Ref: {app.id}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <select
                            aria-label={`Update status for ${app.fullName}`}
                            value={app.status}
                            disabled={busyId === app.id}
                            onChange={(e) =>
                              void handleApplicationStatus(
                                app,
                                e.target.value as ApplicationStatus
                              )
                            }
                            className="rounded-xl border border-[#1769D2]/25 bg-white px-3 py-2 text-xs font-semibold text-[#0B1F46]"
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="approved">Approved</option>
                          </select>

                          <button
                            type="button"
                            disabled={busyId === app.id}
                            onClick={() => void handleDeleteApplication(app.id)}
                            aria-label={`Delete application from ${app.fullName}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-xl font-bold text-[#0B1F46]">
                  Saved Contact Inquiries
                </h2>

                {loading ? (
                  <p className="text-sm text-[#0B1F46]/70 py-6">
                    Loading contact inquiries...
                  </p>
                ) : messages.length === 0 ? (
                  <p className="text-sm text-[#0B1F46]/70 py-6">
                    No contact messages found yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <article
                        key={msg.id}
                        className="rounded-2xl border border-[#1769D2]/15 bg-white/85 p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#1769D2] font-semibold">
                            <span className="uppercase">{msg.status}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-num text-[#0B1F46]/60">
                              {formatTimestamp(msg.createdAt)}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#0B1F46]">
                            {msg.subject}
                          </h3>
                          <p className="text-xs text-[#0B1F46]/70">
                            From <span className="font-semibold">{msg.name}</span> ({msg.email})
                          </p>
                          <p className="text-sm text-[#0B1F46]/85 leading-relaxed pt-1">
                            {msg.message}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() =>
                              void handleMessageStatus(
                                msg,
                                msg.status === 'new' ? 'resolved' : 'new'
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#1769D2]/25 bg-[#EAF4FF]/70 px-3 py-2 text-xs font-semibold text-[#0B1F46] hover:bg-[#1769D2] hover:text-white transition-colors"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>
                              {msg.status === 'new' ? 'Mark Resolved' : 'Reopen'}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() => void handleDeleteMessage(msg.id)}
                            aria-label={`Delete message from ${msg.name}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
