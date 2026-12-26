import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Clock,
  Calendar,
  Search,
  CheckCircle2,
  XCircle,
  Eye,
  FileText,
  ArrowUpRight,
  AlertCircle,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Navbar from '../../components/layout/Navbar';
import LoadingSpinner from '../../components/LoadingSpinner';

const STATUS_CONFIG = {
  Applied: {
    badge: 'border-emerald-400/30 bg-emerald-500/15 text-[#34D399]',
    dot: 'bg-[#34D399]',
    step: 1,
    icon: FileText,
  },
  'In Review': {
    badge: 'border-[#FACC15]/35 bg-amber-400/15 text-[#FACC15]',
    dot: 'bg-[#FACC15]',
    step: 2,
    icon: Eye,
  },
  Accepted: {
    badge: 'border-[#4ADE80]/40 bg-[#22C55E]/20 text-[#4ADE80]',
    dot: 'bg-[#4ADE80]',
    step: 3,
    icon: CheckCircle2,
  },
  Rejected: {
    badge: 'border-red-500/35 bg-red-500/15 text-red-400',
    dot: 'bg-red-400',
    step: 3,
    icon: XCircle,
  },
};

function ApplicationsStatus() {
  const navigate = useNavigate();

  const [myApplications, setMyApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const getMyApplications = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_USER_APPLICATIONS
      );
      const list = Array.isArray(res.data)
        ? res.data
        : res.data?.applications || [];
      setMyApplications(list);
    } catch (err) {
      console.error('Error fetching my applications:', err);
      setError('Failed to load your applications. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMyApplications();
  }, []);

  // Counts for summary cards
  const statusCounts = useMemo(() => {
    return myApplications.reduce(
      (acc, app) => {
        const status = app?.status || 'Applied';
        acc.total += 1;
        if (acc[status] !== undefined) {
          acc[status] += 1;
        }
        return acc;
      },
      { total: 0, Applied: 0, 'In Review': 0, Accepted: 0, Rejected: 0 }
    );
  }, [myApplications]);

  // Search & status filtering
  const filteredApplications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return myApplications.filter((app) => {
      const title = app?.job?.title?.toLowerCase() || '';
      const location = app?.job?.location?.toLowerCase() || '';
      const type = app?.job?.type?.toLowerCase() || '';
      const companyName =
        typeof app?.job?.company === 'object'
          ? (
              app.job.company?.companyName ||
              app.job.company?.name ||
              ''
            ).toLowerCase()
          : '';
      const status = app?.status || 'Applied';

      const matchesSearch =
        !query ||
        title.includes(query) ||
        location.includes(query) ||
        type.includes(query) ||
        companyName.includes(query);

      const matchesStatus = statusFilter === 'All' || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [myApplications, searchTerm, statusFilter]);

  const summaryCards = [
    {
      label: 'All',
      title: 'Total Applied',
      value: statusCounts.total,
      accent: 'text-[#F2F6F3]',
      activeRing: 'border-[#34D399]/60 bg-[#10B981]/15',
    },
    {
      label: 'Applied',
      title: 'Applied',
      value: statusCounts.Applied,
      accent: 'text-[#34D399]',
      activeRing: 'border-[#34D399]/60 bg-[#10B981]/15',
    },
    {
      label: 'In Review',
      title: 'In Review',
      value: statusCounts['In Review'],
      accent: 'text-[#FACC15]',
      activeRing: 'border-[#FACC15]/60 bg-amber-400/15',
    },
    {
      label: 'Accepted',
      title: 'Accepted',
      value: statusCounts.Accepted,
      accent: 'text-[#4ADE80]',
      activeRing: 'border-[#4ADE80]/60 bg-[#22C55E]/15',
    },
    {
      label: 'Rejected',
      title: 'Rejected',
      value: statusCounts.Rejected,
      accent: 'text-red-400',
      activeRing: 'border-red-500/60 bg-red-500/15',
    },
  ];

  return (
    <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Header Card */}
          <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex flex-col justify-between gap-4 rounded-[15px] bg-[#091510]/95 px-6 py-5 backdrop-blur-xl sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/find-jobs')}
                  aria-label="Back to jobs"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/20 bg-white/[0.04] text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div>
                  <h1 className="text-xl font-bold tracking-tight text-[#F2F6F3] sm:text-2xl">
                    Application{' '}
                    <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                      Status
                    </span>
                  </h1>
                  <p className="mt-0.5 text-xs text-emerald-100/60 sm:text-sm">
                    Track progress and updates across every job you&apos;ve
                    applied to.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/find-jobs')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-2.5 text-xs font-semibold text-[#06130D] shadow-[0_4px_16px_rgba(16,185,129,0.28)] transition hover:shadow-[0_6px_22px_rgba(74,222,128,0.45)] sm:self-auto sm:text-sm"
              >
                <Briefcase className="h-4 w-4" />
                <span>Browse More Jobs</span>
              </button>
            </div>
          </div>

          {/* Clickable Summary Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {summaryCards.map((card) => {
              const isSelected = statusFilter === card.label;
              return (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setStatusFilter(card.label)}
                  className={`cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? card.activeRing
                      : 'border-emerald-500/15 bg-[#091510]/85 hover:border-emerald-500/35'
                  }`}
                >
                  <p className="text-xs font-medium text-emerald-100/60">
                    {card.title}
                  </p>
                  <p className={`mt-1.5 text-2xl font-bold ${card.accent}`}>
                    {card.value}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Search & Filter Toolbar */}
          <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-4 backdrop-blur-xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-200/50" />
                <input
                  type="text"
                  placeholder="Search by job title, location, or type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-emerald-500/20 bg-[#060F0B]/85 py-2.5 pl-10 pr-4 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition focus:border-[#34D399] focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
                />
              </div>

              <span className="text-xs font-medium text-emerald-100/55 sm:text-sm">
                Showing {filteredApplications.length} of {myApplications.length}{' '}
                {myApplications.length === 1 ? 'application' : 'applications'}
              </span>
            </div>
          </div>

          {/* Content */}
          {loading ? (
            <LoadingSpinner message="Loading your applications..." />
          ) : error ? (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-12 text-center">
              <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-400" />
              <h2 className="text-base font-semibold text-[#F2F6F3]">
                {error}
              </h2>
              <button
                type="button"
                onClick={getMyApplications}
                className="mt-4 cursor-pointer rounded-xl bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
              >
                Try Again
              </button>
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 px-6 py-16 text-center backdrop-blur-xl">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#34D399]/25 bg-[#10B981]/10 text-[#34D399]">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-[#F2F6F3]">
                {myApplications.length === 0
                  ? "You haven't applied to any jobs yet"
                  : 'No matching applications found'}
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-emerald-100/60">
                {myApplications.length === 0
                  ? 'Start exploring open roles and track all your applications right here.'
                  : 'Try clearing your search or selecting a different status filter.'}
              </p>
              {myApplications.length === 0 ? (
                <button
                  type="button"
                  onClick={() => navigate('/find-jobs')}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-6 py-2.5 text-sm font-semibold text-[#06130D]"
                >
                  <Briefcase className="h-4 w-4" />
                  <span>Explore Jobs</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('All');
                  }}
                  className="mt-5 cursor-pointer rounded-xl border border-emerald-500/25 bg-white/[0.04] px-5 py-2 text-sm font-medium text-[#34D399] transition hover:border-[#34D399]/50"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredApplications.map((app) => {
                const job = app?.job;
                const status = app?.status || 'Applied';
                const config = STATUS_CONFIG[status] || STATUS_CONFIG.Applied;
                const StatusIcon = config.icon;
                const isRejected = status === 'Rejected';

                // Safely handle populated company object vs raw ObjectId string
                const companyObj =
                  job?.company && typeof job.company === 'object'
                    ? job.company
                    : null;
                const companyName =
                  companyObj?.companyName || companyObj?.name || '';
                const companyLogo = companyObj?.companyLogo || '';

                return (
                  <div
                    key={app._id}
                    onClick={() => job?._id && navigate(`/job/${job._id}`)}
                    className="group cursor-pointer rounded-2xl bg-gradient-to-b from-[#10B981]/20 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="rounded-[15px] bg-[#091510]/95 p-5 backdrop-blur-xl sm:p-6">
                      {/* Top Row */}
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex min-w-0 items-start gap-4">
                          {companyLogo ? (
                            <img
                              src={companyLogo}
                              alt={companyName || job?.title}
                              className="h-12 w-12 shrink-0 rounded-xl border border-emerald-500/25 object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399]">
                              <Briefcase className="h-5 w-5" />
                            </div>
                          )}

                          <div className="min-w-0">
                            <h3 className="truncate text-base font-bold text-[#F2F6F3] transition-colors group-hover:text-[#34D399] sm:text-lg">
                              {job?.title || 'Job Position Removed'}
                            </h3>

                            {companyName && (
                              <p className="mt-0.5 truncate text-sm font-medium text-[#34D399]/90">
                                {companyName}
                              </p>
                            )}

                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              {job?.location && (
                                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/15 bg-white/[0.03] px-2.5 py-1 text-xs capitalize text-emerald-100/75">
                                  <MapPin className="h-3 w-3 text-[#34D399]" />
                                  {job.location}
                                </span>
                              )}
                              {job?.type && (
                                <span className="rounded-lg border border-[#34D399]/25 bg-[#10B981]/10 px-2.5 py-1 text-xs font-medium text-[#34D399]">
                                  {job.type}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-3.5 py-1.5 text-xs font-semibold ${config.badge}`}
                        >
                          <StatusIcon className="h-3.5 w-3.5" />
                          <span>{status}</span>
                        </span>
                      </div>

                      {/* Stage Progress Bar */}
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {['Applied', 'In Review', isRejected ? 'Rejected' : 'Accepted'].map(
                          (stageLabel, index) => {
                            const stageNumber = index + 1;
                            const isActive = stageNumber <= config.step;
                            const barColor = isRejected && stageNumber === 3
                              ? 'bg-red-500'
                              : stageNumber === 2 && status === 'In Review'
                              ? 'bg-[#FACC15]'
                              : 'bg-gradient-to-r from-[#10B981] to-[#4ADE80]';

                            return (
                              <div key={stageLabel}>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                                  <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                      isActive ? barColor : 'w-0'
                                    }`}
                                    style={{ width: isActive ? '100%' : '0%' }}
                                  />
                                </div>
                                <p
                                  className={`mt-1.5 text-[11px] font-medium ${
                                    isActive
                                      ? isRejected && stageNumber === 3
                                        ? 'text-red-400'
                                        : stageNumber === 2 && status === 'In Review'
                                        ? 'text-[#FACC15]'
                                        : 'text-[#34D399]'
                                      : 'text-emerald-100/35'
                                  }`}
                                >
                                  {stageLabel}
                                </p>
                              </div>
                            );
                          }
                        )}
                      </div>

                      {/* Bottom Metadata & Action */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/15 pt-4">
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-emerald-100/60">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#34D399]/80" />
                            Applied {moment(app.createdAt).format('Do MMM YYYY')}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#FACC15]/80" />
                            Updated {moment(app.updatedAt).fromNow()}
                          </span>
                        </div>

                        {job?._id && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/job/${job._id}`);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#34D399] transition-colors group-hover:text-[#FACC15]"
                          >
                            <span>View Job</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ApplicationsStatus;