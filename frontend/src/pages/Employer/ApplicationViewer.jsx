import { useState, useEffect, useMemo } from 'react';
import {Users, Calendar,MapPin,Briefcase,Download,Eye,ArrowLeft,Search,Mail,X, FileText,} from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import toast from 'react-hot-toast';
import { getInitials } from '../../utils/helper';
import DashboardLayout from '../../components/layout/DashboardLayout';


const STATUS_STYLES = {
  Applied: 'border-emerald-400/30 bg-emerald-500/15 text-[#34D399]',
  'In Review': 'border-[#FACC15]/35 bg-amber-400/15 text-[#FACC15]',
  Accepted: 'border-[#4ADE80]/40 bg-[#22C55E]/20 text-[#4ADE80]',
  Rejected: 'border-red-500/35 bg-red-500/15 text-red-400',
};

const ApplicationViewer = () => {
  const location = useLocation();
  const jobId = location.state?.jobId || null;
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_ALL_APPLICATIONS(jobId)
      );
      if (response.status === 200 && Array.isArray(response.data)) {
        setApplications(response.data);
      }
    } catch (err) {
      console.error('Failed to fetch applications, showing sample data:', err);
    
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (jobId) {
      fetchApplications();
    } else {
      navigate('/manage-jobs');
    }
  }, [jobId]);

  // Filter & group applications by job
  const groupedApplications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = applications.filter((app) => {
      const name = app?.applicant?.name?.toLowerCase() || '';
      const email = app?.applicant?.email?.toLowerCase() || '';
      const jobTitle = app?.job?.title?.toLowerCase() || '';
      const status = app?.status || 'Applied';

      const matchesSearch =
        !query ||
        name.includes(query) ||
        email.includes(query) ||
        jobTitle.includes(query);

      const matchesStatus = statusFilter === 'All' || status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    return filtered.reduce((acc, app) => {
      const currentJobId = app?.job?._id || 'unknown-job';
      if (!acc[currentJobId]) {
        acc[currentJobId] = {
          job: app?.job || { title: 'Job Listing', location: '', type: '' },
          applications: [],
        };
      }
      acc[currentJobId].applications.push(app);
      return acc;
    }, {});
  }, [applications, searchTerm, statusFilter]);

  const handleDownloadResume = (resumeUrl) => {
    if (!resumeUrl) {
      toast.error('No resume uploaded for this candidate.');
      return;
    }
    window.open(resumeUrl, '_blank', 'noopener,noreferrer');
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      if (API_PATHS.APPLICATIONS?.UPDATE_STATUS) {
        await axiosInstance.put(
          API_PATHS.APPLICATIONS.UPDATE_STATUS(applicationId),
          { status: newStatus }
        );
      }

      setApplications((prev) =>
        prev.map((app) =>
          app._id === applicationId ? { ...app, status: newStatus } : app
        )
      );

      setSelectedApplicant((prev) =>
        prev && prev._id === applicationId ? { ...prev, status: newStatus } : prev
      );

      toast.success(`Status updated to ${newStatus}`);
    } catch (error) {
      console.error('Failed to update status:', error);
      toast.error(
        error.response?.data?.message || 'Failed to update application status.'
      );
    }
  };

  const groupedList = Object.values(groupedApplications);

  return (
    <DashboardLayout activeMenu="manage-jobs">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/manage-jobs')}
              aria-label="Back to Manage Jobs"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/20 bg-[#091510]/90 text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                Application{' '}
                <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                  Viewer
                </span>
              </h2>
              <p className="mt-0.5 text-sm text-emerald-100/60">
                Review candidates, inspect resumes, and update hiring status.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-emerald-500/20 bg-[#091510]/90 px-4 py-2 text-sm font-medium text-emerald-100 sm:self-auto">
            <Users className="h-4 w-4 text-[#FACC15]" />
            <span>
              {applications.length}{' '}
              {applications.length === 1 ? 'Applicant' : 'Applicants'}
            </span>
          </div>
        </div>

        {/* Search & Status Filter Bar */}
        <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-4 backdrop-blur-xl sm:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-200/50" />
              <input
                type="text"
                placeholder="Search by applicant name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-emerald-500/20 bg-[#060F0B]/85 py-2.5 pl-10 pr-4 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition-all focus:border-[#34D399] focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-emerald-500/20 bg-[#060F0B]/80 p-1">
              {['All', 'Applied', 'In Review', 'Accepted', 'Rejected'].map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      statusFilter === status
                        ? 'bg-gradient-to-r from-[#10B981]/25 to-[#FACC15]/15 text-[#34D399]'
                        : 'text-emerald-100/60 hover:text-[#F2F6F3]'
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-2xl border border-emerald-500/15 bg-[#091510]/80 p-5"
              />
            ))}
          </div>
        ) : groupedList.length > 0 ? (
          <div className="space-y-6">
            {groupedList.map(({ job, applications: jobApps }) => (
              <div
                key={job._id || job.title}
                className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]"
              >
                <div className="overflow-hidden rounded-[15px] bg-[#091510]/95 backdrop-blur-xl">
                  {/* Job Group Header */}
                  <div className="flex flex-col justify-between gap-4 border-b border-emerald-500/15 bg-white/[0.02] px-6 py-5 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-[#F2F6F3] sm:text-xl">
                        {job.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-emerald-100/65 sm:text-sm">
                        {job.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#34D399]" />
                            {job.location}
                          </span>
                        )}
                        {job.type && (
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5 text-[#FACC15]" />
                            {job.type}
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#34D399]/30 bg-[#10B981]/15 px-3.5 py-1 text-xs font-semibold text-[#34D399] sm:self-center">
                      <Users className="h-3.5 w-3.5" />
                      {jobApps.length}{' '}
                      {jobApps.length === 1 ? 'Application' : 'Applications'}
                    </span>
                  </div>

                  {/* Applicant Rows */}
                  <div className="divide-y divide-emerald-500/10">
                    {jobApps.map((app) => {
                      const applicantName = app?.applicant?.name || 'Candidate';
                      const applicantEmail = app?.applicant?.email || '';
                      const applicantAvatar = app?.applicant?.avatar || '';
                      const resumeUrl = app?.resume || app?.applicant?.resume || '';
                      const status = app?.status || 'Applied';
                      const statusClass =
                        STATUS_STYLES[status] || STATUS_STYLES.Applied;

                      return (
                        <div
                          key={app._id}
                          className="group flex flex-col justify-between gap-4 px-6 py-4 transition-colors hover:bg-emerald-500/[0.04] md:flex-row md:items-center"
                        >
                          {/* Candidate Info */}
                          <div className="flex min-w-0 items-center gap-4">
                            {applicantAvatar ? (
                              <img
                                src={applicantAvatar}
                                alt={applicantName}
                                className="h-12 w-12 shrink-0 rounded-xl border border-[#34D399]/35 object-cover"
                              />
                            ) : (
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-sm font-bold text-[#06130D] shadow-[0_4px_14px_rgba(16,185,129,0.25)]">
                                {getInitials(applicantName)}
                              </div>
                            )}

                            <div className="min-w-0">
                              <h4 className="truncate text-base font-semibold text-[#F2F6F3] transition-colors group-hover:text-[#34D399]">
                                {applicantName}
                              </h4>
                              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-emerald-100/60">
                                {applicantEmail && (
                                  <span className="inline-flex items-center gap-1 truncate">
                                    <Mail className="h-3.5 w-3.5 text-[#34D399]/80" />
                                    {applicantEmail}
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="h-3.5 w-3.5 text-[#FACC15]/80" />
                                  Applied{' '}
                                  {moment(app.createdAt).format('Do MMM YYYY')}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Status & Actions */}
                          <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
                            <span
                              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusClass}`}
                            >
                              {status}
                            </span>

                            <button
                              type="button"
                              onClick={() => handleDownloadResume(resumeUrl)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/20 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-emerald-100 transition hover:border-[#34D399]/50 hover:bg-emerald-500/10 hover:text-[#34D399]"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>Resume</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSelectedApplicant(app)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-3.5 py-2 text-xs font-semibold text-[#06130D] shadow-sm transition hover:shadow-[0_4px_16px_rgba(74,222,128,0.35)]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>View Details</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#34D399]/25 bg-[#10B981]/10 text-[#34D399]">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-[#F2F6F3]">
              No applications found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-emerald-100/60">
              {searchTerm || statusFilter !== 'All'
                ? 'Try clearing your search or changing the status filter.'
                : 'No candidates have applied to this job posting yet.'}
            </p>
          </div>
        )}
      </div>

      {/* Applicant Details Modal */}
      {selectedApplicant && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          onClick={() => setSelectedApplicant(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-gradient-to-b from-[#10B981]/30 via-white/10 to-[#FACC15]/20 p-[1px] shadow-2xl"
          >
            <div className="relative rounded-[15px] bg-[#091510] p-6 sm:p-7">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedApplicant(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-500/20 bg-white/[0.04] text-emerald-100/70 transition hover:border-red-400/50 hover:text-red-400"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Candidate Header */}
              <div className="flex items-center gap-4 border-b border-emerald-500/15 pb-5">
                {selectedApplicant?.applicant?.avatar ? (
                  <img
                    src={selectedApplicant.applicant.avatar}
                    alt={selectedApplicant.applicant.name}
                    className="h-14 w-14 rounded-xl border border-[#34D399]/40 object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-base font-bold text-[#06130D]">
                    {getInitials(selectedApplicant?.applicant?.name || 'C')}
                  </div>
                )}

                <div className="min-w-0 pr-6">
                  <h3 className="truncate text-xl font-bold text-[#F2F6F3]">
                    {selectedApplicant?.applicant?.name || 'Candidate'}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-emerald-100/65">
                    {selectedApplicant?.applicant?.email}
                  </p>
                </div>
              </div>

              {/* Job & Application Info */}
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-emerald-500/15 bg-[#060F0B]/80 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-100/50">
                    Applied Position
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F2F6F3]">
                    {selectedApplicant?.job?.title}
                  </p>
                  <p className="mt-1 text-xs text-emerald-100/60">
                    Submitted on{' '}
                    {moment(selectedApplicant?.createdAt).format(
                      'MMMM Do YYYY, h:mm a'
                    )}
                  </p>
                </div>

                {/* Status Control */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-emerald-100/60">
                    Application Status
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {['Applied', 'In Review', 'Accepted', 'Rejected'].map(
                      (statusOption) => {
                        const isSelected =
                          (selectedApplicant.status || 'Applied') ===
                          statusOption;
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() =>
                              handleStatusChange(
                                selectedApplicant._id,
                                statusOption
                              )
                            }
                            className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                              isSelected
                                ? STATUS_STYLES[statusOption]
                                : 'border-emerald-500/15 bg-white/[0.02] text-emerald-100/60 hover:border-emerald-500/35 hover:text-[#F2F6F3]'
                            }`}
                          >
                            {statusOption}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-6 flex flex-col gap-3 border-t border-emerald-500/15 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    handleDownloadResume(
                      selectedApplicant?.resume ||
                        selectedApplicant?.applicant?.resume
                    )
                  }
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#06130D] transition hover:shadow-[0_6px_20px_rgba(74,222,128,0.35)]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ApplicationViewer;