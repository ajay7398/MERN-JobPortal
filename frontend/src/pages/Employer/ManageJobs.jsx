import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Plus,
  Edit,
  X,
  Trash2,
  ChevronUp,
  ChevronDown,
  Users,
  CheckCircle2,
  Briefcase,
} from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';

const ManageJobs = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('title');
  const [sortDirection, setSortDirection] = useState('asc');
  const [isLoading, setIsLoading] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const itemsPerPage = 8;

  // Job data (pre-populated with sample data until backend responds)
  const [jobs, setJobs] = useState([]);

  // Filter and sort jobs
  const filteredAndSortedJobs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
      const matchesSearch =
        !query ||
        job.title?.toLowerCase().includes(query) ||
        job.company?.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'All' || job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      let comparison = 0;

      if (sortField === 'applicants') {
        comparison = (a.applicants || 0) - (b.applicants || 0);
      } else if (sortField === 'datePosted') {
        comparison =
          (a.createdAtTimestamp || 0) - (b.createdAtTimestamp || 0);
      } else {
        const valA = (a[sortField] || '').toString().toLowerCase();
        const valB = (b[sortField] || '').toString().toLowerCase();
        comparison = valA.localeCompare(valB);
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [jobs, searchTerm, statusFilter, sortField, sortDirection]);

  // Reset to page 1 when search or status filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedJobs.length / itemsPerPage)
  );
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredAndSortedJobs.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Toggle the status of a job (Active <-> Closed)
  const handleStatusChange = async (jobId) => {
    try {
      await axiosInstance.put(API_PATHS.JOBS.TOGGLE_CLOSE(jobId));
      setJobs((prev) =>
        prev.map((job) =>
          job.id === jobId
            ? {
                ...job,
                status: job.status === 'Active' ? 'Closed' : 'Active',
              }
            : job
        )
      );
      toast.success('Job status updated successfully!');
    } catch (error) {
      console.error('Failed to update job status:', error);
      toast.error(
        error.response?.data?.message || 'Failed to update job status.'
      );
    }
  };

  // Delete a specific job
  const handleDeleteJob = async (jobId) => {
    try {
      await axiosInstance.delete(API_PATHS.JOBS.DELETE_JOB(jobId));
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
      setDeleteConfirmId(null);
      toast.success('Job deleted successfully!');
    } catch (error) {
      console.error('Failed to delete job:', error);
      toast.error(error.response?.data?.message || 'Failed to delete job.');
    }
  };

  // Decide which sort icon to display based on current sort field and direction
  const SortIcon = ({ field }) => {
    if (sortField !== field) {
      return (
        <ChevronUp className="h-3.5 w-3.5 text-emerald-100/25 transition-colors group-hover:text-emerald-100/60" />
      );
    }
    return sortDirection === 'asc' ? (
      <ChevronUp className="h-3.5 w-3.5 text-[#34D399]" />
    ) : (
      <ChevronDown className="h-3.5 w-3.5 text-[#34D399]" />
    );
  };

  // Loading state skeleton row
  const LoadingRow = () => (
    <tr className="animate-pulse border-b border-emerald-500/10">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10" />
          <div className="space-y-2">
            <div className="h-3.5 w-40 rounded bg-emerald-500/15" />
            <div className="h-2.5 w-24 rounded bg-emerald-500/10" />
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-16 rounded-full bg-emerald-500/10" />
      </td>
      <td className="px-6 py-4">
        <div className="h-6 w-12 rounded-lg bg-emerald-500/10" />
      </td>
      <td className="px-6 py-4">
        <div className="h-3.5 w-24 rounded bg-emerald-500/10" />
      </td>
      <td className="px-6 py-4">
        <div className="flex justify-end gap-2">
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10" />
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10" />
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10" />
        </div>
      </td>
    </tr>
  );

  const getPostedJobs = async (disableLoader = false) => {
    setIsLoading(!disableLoader);
    try {
      const response = await axiosInstance.get(
        API_PATHS.JOBS.GET_JOBS_EMPLOYER
      );

      if (response.status === 200 && Array.isArray(response.data)) {
        const formattedJobs = response.data.map((job) => ({
          id: job._id,
          title: job?.title,
          company: job?.company?.name || 'Company',
          status: job?.isClosed ? 'Closed' : 'Active',
          applicants: job?.applicationCount || 0,
          datePosted: moment(job?.createdAt).format('DD-MM-YYYY'),
          createdAtTimestamp: new Date(job?.createdAt).getTime(),
          logo: job?.company?.companyLogo,
        }));
        setJobs(formattedJobs);
      }
    } catch (error) {
      if (error.response) {
        console.error(error.response.data.message);
      } else {
        console.error('Error fetching posted jobs. Showing sample data.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPostedJobs();
  }, []);

  return (
    <DashboardLayout activeMenu="manage-jobs">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
              Manage{' '}
              <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                Jobs
              </span>
            </h2>
            <p className="mt-1 text-sm text-emerald-100/60">
              Manage your job postings and track candidate applications.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/post-job')}
            className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.28)] transition-all hover:shadow-[0_8px_28px_rgba(74,222,128,0.45)]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Plus className="relative h-4 w-4" strokeWidth={2.5} />
            <span className="relative">Add New Job</span>
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-4 backdrop-blur-xl sm:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search Box */}
            <div className="relative flex-1 md:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-200/50" />
              <input
                type="text"
                placeholder="Search jobs by title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-emerald-500/20 bg-[#060F0B]/85 py-2.5 pl-10 pr-4 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition-all focus:border-[#34D399] focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>

            {/* Status Filter Buttons & Count */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-emerald-500/20 bg-[#060F0B]/80 p-1">
                {['All', 'Active', 'Closed'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                      statusFilter === status
                        ? 'bg-gradient-to-r from-[#10B981]/25 to-[#FACC15]/15 text-[#34D399] shadow-sm'
                        : 'text-emerald-100/60 hover:text-[#F2F6F3]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <span className="text-xs font-medium text-emerald-100/55 sm:text-sm">
                Showing {paginatedJobs.length} of {filteredAndSortedJobs.length}{' '}
                jobs
              </span>
            </div>
          </div>
        </div>

        {/* Jobs Table Card */}
        <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
          <div className="overflow-hidden rounded-[15px] bg-[#091510]/95 backdrop-blur-xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead>
                  <tr className="border-b border-emerald-500/15 bg-white/[0.02]">
                    <th className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleSort('title')}
                        className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100/70 hover:text-[#F2F6F3]"
                      >
                        <span>Job Title</span>
                        <SortIcon field="title" />
                      </button>
                    </th>

                    <th className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleSort('status')}
                        className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100/70 hover:text-[#F2F6F3]"
                      >
                        <span>Status</span>
                        <SortIcon field="status" />
                      </button>
                    </th>

                    <th className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleSort('applicants')}
                        className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100/70 hover:text-[#F2F6F3]"
                      >
                        <span>Applicants</span>
                        <SortIcon field="applicants" />
                      </button>
                    </th>

                    <th className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleSort('datePosted')}
                        className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100/70 hover:text-[#F2F6F3]"
                      >
                        <span>Date Posted</span>
                        <SortIcon field="datePosted" />
                      </button>
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-emerald-100/70">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-emerald-500/10">
                  {isLoading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                      <LoadingRow key={i} />
                    ))
                  ) : paginatedJobs.length > 0 ? (
                    paginatedJobs.map((job) => (
                      <tr
                        key={job.id}
                        className="group transition-colors duration-150 hover:bg-emerald-500/[0.04]"
                      >
                        {/* Job Title & Company */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3.5">
                            {job.logo ? (
                              <img
                                src={job.logo}
                                alt={job.company}
                                className="h-10 w-10 shrink-0 rounded-xl border border-emerald-500/25 object-cover"
                              />
                            ) : (
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/25 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399]">
                                <Briefcase className="h-4 w-4" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#F2F6F3] transition-colors group-hover:text-[#34D399]">
                                {job.title}
                              </p>
                              <p className="mt-0.5 truncate text-xs text-emerald-100/55">
                                {job.company}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                              job.status === 'Active'
                                ? 'border-[#34D399]/30 bg-[#10B981]/15 text-[#34D399]'
                                : 'border-white/10 bg-white/[0.05] text-emerald-100/55'
                            }`}
                          >
                            {job.status === 'Active' && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                            )}
                            {job.status}
                          </span>
                        </td>

                        {/* Applicants */}
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              navigate('/applicants', {
                                state: { jobId: job.id },
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-[#FACC15] transition hover:border-[#FACC15]/50 hover:bg-amber-400/20"
                          >
                            <Users className="h-3.5 w-3.5" />
                            <span>{job.applicants}</span>
                          </button>
                        </td>

                        {/* Date Posted */}
                        <td className="px-6 py-4 text-sm text-emerald-100/65">
                          {job.datePosted}
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                navigate('/post-job', {
                                  state: { jobId: job.id },
                                })
                              }
                              title="Edit job"
                              aria-label="Edit job"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-500/20 bg-white/[0.03] text-emerald-100/70 transition hover:border-[#34D399]/50 hover:bg-emerald-500/15 hover:text-[#34D399]"
                            >
                              <Edit className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleStatusChange(job.id)}
                              title={
                                job.status === 'Active'
                                  ? 'Close job'
                                  : 'Reopen job'
                              }
                              aria-label={
                                job.status === 'Active'
                                  ? 'Close job'
                                  : 'Reopen job'
                              }
                              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border bg-white/[0.03] transition ${
                                job.status === 'Active'
                                  ? 'border-amber-400/25 text-[#FACC15] hover:border-[#FACC15]/60 hover:bg-amber-400/15'
                                  : 'border-emerald-500/25 text-[#34D399] hover:border-[#34D399]/60 hover:bg-emerald-500/15'
                              }`}
                            >
                              {job.status === 'Active' ? (
                                <X className="h-4 w-4" />
                              ) : (
                                <CheckCircle2 className="h-4 w-4" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(job.id)}
                              title="Delete job"
                              aria-label="Delete job"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-500/20 bg-white/[0.03] text-red-400/80 transition hover:border-red-500/50 hover:bg-red-500/15 hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-14 text-center">
                        <div className="mx-auto flex max-w-sm flex-col items-center">
                          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-[#34D399]">
                            <Briefcase className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-semibold text-[#F2F6F3]">
                            No jobs found
                          </p>
                          <p className="mt-1 text-xs text-emerald-100/55">
                            Try adjusting your search or filter, or post a new
                            job listing.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col items-center justify-between gap-3 border-t border-emerald-500/15 px-6 py-4 sm:flex-row">
                <p className="text-xs text-emerald-100/60">
                  Page <span className="font-semibold text-[#F2F6F3]">{currentPage}</span> of{' '}
                  <span className="font-semibold text-[#F2F6F3]">{totalPages}</span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="cursor-pointer rounded-lg border border-emerald-500/20 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-emerald-100/80 transition hover:border-[#34D399]/50 hover:text-[#34D399] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`h-8 w-8 cursor-pointer rounded-lg text-xs font-semibold transition ${
                          currentPage === page
                            ? 'bg-gradient-to-r from-[#10B981] to-[#FACC15] text-[#06130D]'
                            : 'border border-emerald-500/15 bg-white/[0.03] text-emerald-100/70 hover:border-[#34D399]/40'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="cursor-pointer rounded-lg border border-emerald-500/20 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-emerald-100/80 transition hover:border-[#34D399]/50 hover:text-[#34D399] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          onClick={() => setDeleteConfirmId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-red-500/30 bg-[#091510] p-6 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-[#F2F6F3]">
              Delete Job Posting?
            </h3>
            <p className="mt-2 text-sm text-emerald-100/65">
              This action cannot be undone. All associated job details will be
              permanently removed.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="cursor-pointer rounded-xl border border-emerald-500/20 bg-white/[0.04] px-4 py-2 text-sm font-medium text-emerald-100 transition hover:bg-white/[0.08]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDeleteJob(deleteConfirmId)}
                className="cursor-pointer rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManageJobs;