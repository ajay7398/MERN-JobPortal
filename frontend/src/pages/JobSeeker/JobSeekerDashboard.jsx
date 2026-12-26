import { useState, useEffect } from 'react';
import {
  Filter,
  Grid,
  List,
  X,
  Briefcase,
  MapPin,
  DollarSign,
  Bookmark,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import moment from 'moment';
import LoadingSpinner from '../../components/LoadingSpinner';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import FilterContent from './components/FilterContent';
import SearchHeader from './components/SearchHeader.';
import Navbar from '../../components/layout/Navbar';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    category: '',
    type: '',
    minSalary: '',
    maxSalary: '',
  });

  // Sidebar collapse states
  const [expandedSections, setExpandedSections] = useState({
    jobType: true,
    salary: true,
    categories: true,
  });

  // Fetch jobs from API
  const fetchJobs = async (filterParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (filterParams.keyword) params.append('keyword', filterParams.keyword);
      if (filterParams.location) params.append('location', filterParams.location);
      if (filterParams.minSalary) params.append('minSalary', filterParams.minSalary);
      if (filterParams.maxSalary) params.append('maxSalary', filterParams.maxSalary);
      if (filterParams.type) params.append('type', filterParams.type);
      if (filterParams.category) params.append('category', filterParams.category);
      if (user?._id) params.append('userId', user._id);

      const response = await axiosInstance.get(
        `${API_PATHS.JOBS.GET_ALL_JOBS}?${params.toString()}`
      );

      const jobsData = Array.isArray(response.data)
        ? response.data
        : response.data?.jobs || [];

      setJobs(jobsData);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError('Failed to fetch jobs. Please try again later.');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs when filters change (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const hasFilters = Object.values(filters).some(
        (value) => value !== '' && value !== false && value !== null && value !== undefined
      );

      fetchJobs(hasFilters ? filters : {});
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [filters, user]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const clearAllFilters = () => {
    setFilters({
      keyword: '',
      location: '',
      category: '',
      type: '',
      minSalary: '',
      maxSalary: '',
    });
  };

  const toggleSaveJob = async (e, jobId, isSaved) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to save jobs.');
      navigate('/login');
      return;
    }

    try {
      if (isSaved) {
        await axiosInstance.delete(API_PATHS.JOBS.UNSAVE_JOB(jobId));
        toast.success('Job removed from saved list!');
      } else {
        await axiosInstance.post(API_PATHS.JOBS.SAVE_JOB(jobId));
        toast.success('Job saved successfully!');
      }

      fetchJobs(filters);
    } catch (err) {
      console.error('Save job error:', err);
      toast.error('Something went wrong! Try again later.');
    }
  };

  const applyToJob = async (e, jobId) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to apply for jobs.');
      navigate('/login');
      return;
    }

    try {
      if (jobId) {
        await axiosInstance.post(API_PATHS.APPLICATIONS.APPLY_TO_JOB(jobId));
        toast.success('Applied to job successfully!');
      }
      fetchJobs(filters);
    } catch (err) {
      console.error('Apply job error:', err);
      const errorMsg = err?.response?.data?.message;
      toast.error(errorMsg || 'Something went wrong! Try again later.');
    }
  };

  const MobileFilterOverlay = () => (
    <div
      className={`fixed inset-0 z-50 lg:hidden ${
        showMobileFilters ? 'block' : 'hidden'
      }`}
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setShowMobileFilters(false)}
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-emerald-500/20 bg-[#091510] shadow-2xl">
        <div className="flex items-center justify-between border-b border-emerald-500/15 px-5 py-4">
          <h3 className="text-base font-bold text-[#F2F6F3]">Filters</h3>
          <button
            type="button"
            onClick={() => setShowMobileFilters(false)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-500/20 bg-white/[0.04] text-emerald-100 hover:text-[#34D399]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <FilterContent
            toggleSection={toggleSection}
            clearAllFilters={clearAllFilters}
            expandedSections={expandedSections}
            filters={filters}
            handleFilterChange={handleFilterChange}
          />
        </div>
      </div>
    </div>
  );

  if (jobs.length === 0 && loading) {
    return (
      <div className="min-h-screen bg-[#060F0B]">
        <Navbar />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Search Header */}
          <SearchHeader
            filters={filters}
            handleFilterChange={handleFilterChange}
            onSearch={() => fetchJobs(filters)}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24 rounded-2xl bg-gradient-to-b from-[#10B981]/20 via-white/10 to-[#FACC15]/15 p-[1px]">
                <div className="rounded-[15px] bg-[#091510]/95 p-5 backdrop-blur-xl">
                  <div className="mb-2 flex items-center justify-between border-b border-emerald-500/15 pb-3">
                    <h3 className="text-base font-bold text-[#F2F6F3]">
                      Filter Jobs
                    </h3>
                    <Filter className="h-4 w-4 text-[#34D399]" />
                  </div>

                  <FilterContent
                    toggleSection={toggleSection}
                    clearAllFilters={clearAllFilters}
                    expandedSections={expandedSections}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                  />
                </div>
              </div>
            </aside>

            {/* Main Jobs Content */}
            <main className="lg:col-span-9">
              {/* Results Toolbar */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/15 bg-[#091510]/85 px-5 py-3.5">
                <p className="text-sm text-emerald-100/75">
                  Showing{' '}
                  <span className="font-bold text-[#34D399]">{jobs.length}</span>{' '}
                  {jobs.length === 1 ? 'opportunity' : 'opportunities'}
                </p>

                <div className="flex items-center gap-2.5">
                  {/* Mobile Filter Button */}
                  <button
                    type="button"
                    onClick={() => setShowMobileFilters(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/20 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399] lg:hidden"
                  >
                    <Filter className="h-3.5 w-3.5" />
                    <span>Filters</span>
                  </button>

                  {/* View Mode Toggle */}
                  <div className="inline-flex rounded-xl border border-emerald-500/20 bg-[#060F0B]/85 p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`cursor-pointer rounded-lg p-1.5 transition ${
                        viewMode === 'grid'
                          ? 'bg-gradient-to-r from-[#10B981]/25 to-[#FACC15]/15 text-[#34D399]'
                          : 'text-emerald-100/50 hover:text-[#F2F6F3]'
                      }`}
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`cursor-pointer rounded-lg p-1.5 transition ${
                        viewMode === 'list'
                          ? 'bg-gradient-to-r from-[#10B981]/25 to-[#FACC15]/15 text-[#34D399]'
                          : 'text-emerald-100/50 hover:text-[#F2F6F3]'
                      }`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Error State */}
              {error ? (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-12 text-center">
                  <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-400" />
                  <h3 className="text-base font-semibold text-[#F2F6F3]">
                    {error}
                  </h3>
                  <button
                    type="button"
                    onClick={() => fetchJobs(filters)}
                    className="mt-4 cursor-pointer rounded-xl bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-400"
                  >
                    Try Again
                  </button>
                </div>
              ) : jobs.length === 0 ? (
                /* Empty State */
                <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 px-6 py-16 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#34D399]/25 bg-[#10B981]/10 text-[#34D399]">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F2F6F3]">
                    No matching jobs found
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-md text-sm text-emerald-100/60">
                    Try adjusting your search keywords, location, or filters to
                    discover more roles.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-[#10B981] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#06130D]"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                /* Job Cards Grid / List */
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 gap-5 md:grid-cols-2'
                      : 'space-y-4'
                  }
                >
                  {jobs.map((job) => {
                    const companyName =
                      job?.company?.companyName ||
                      job?.company?.name ||
                      'Company';
                    const companyLogo = job?.company?.companyLogo || '';
                    const isSaved = Boolean(job?.isSaved);
                    const isApplied = Boolean(
                      job?.applicationStatus || job?.isApplied
                    );

                    return (
                      <div
                        key={job._id}
                        onClick={() => navigate(`/job/${job._id}`)}
                        className="group cursor-pointer rounded-2xl bg-gradient-to-b from-[#10B981]/20 via-white/10 to-[#FACC15]/15 p-[1px] transition-transform duration-200 hover:-translate-y-1"
                      >
                        <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#091510]/95 p-5 backdrop-blur-xl">
                          <div>
                            {/* Top Row: Company Logo + Title + Bookmark */}
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3.5">
                                {companyLogo ? (
                                  <img
                                    src={companyLogo}
                                    alt={companyName}
                                    className="h-12 w-12 shrink-0 rounded-xl border border-emerald-500/25 object-cover"
                                  />
                                ) : (
                                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399]">
                                    <Briefcase className="h-5 w-5" />
                                  </div>
                                )}

                                <div className="min-w-0">
                                  <h3 className="truncate text-base font-bold text-[#F2F6F3] transition-colors group-hover:text-[#34D399]">
                                    {job.title}
                                  </h3>
                                  <p className="mt-0.5 truncate text-xs font-medium text-emerald-100/65">
                                    {companyName}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={(e) =>
                                  toggleSaveJob(e, job._id, isSaved)
                                }
                                aria-label={
                                  isSaved ? 'Remove from saved' : 'Save job'
                                }
                                className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition ${
                                  isSaved
                                    ? 'border-[#FACC15]/50 bg-amber-400/15 text-[#FACC15]'
                                    : 'border-emerald-500/20 bg-white/[0.03] text-emerald-100/55 hover:border-[#FACC15]/40 hover:text-[#FACC15]'
                                }`}
                              >
                                <Bookmark
                                  className="h-4 w-4"
                                  fill={isSaved ? 'currentColor' : 'none'}
                                />
                              </button>
                            </div>

                            {/* Tags */}
                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              {job.location && (
                                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/15 bg-white/[0.03] px-2.5 py-1 text-xs text-emerald-100/75">
                                  <MapPin className="h-3 w-3 text-[#34D399]" />
                                  {job.location}
                                </span>
                              )}
                              {job.type && (
                                <span className="rounded-lg border border-[#34D399]/25 bg-[#10B981]/10 px-2.5 py-1 text-xs font-medium text-[#34D399]">
                                  {job.type}
                                </span>
                              )}
                              {job.category && (
                                <span className="rounded-lg border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 text-xs font-medium text-[#FACC15]">
                                  {job.category}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Bottom Row: Salary + Date + Apply CTA */}
                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/15 pt-4">
                            <div>
                              <div className="flex items-center gap-1 text-sm font-bold text-[#F2F6F3]">
                                <DollarSign className="h-3.5 w-3.5 text-[#FACC15]" />
                                <span>
                                  {job.salaryMin && job.salaryMax
                                    ? `${Number(
                                        job.salaryMin
                                      ).toLocaleString()} - ${Number(
                                        job.salaryMax
                                      ).toLocaleString()}`
                                    : 'Competitive'}
                                </span>
                              </div>
                              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-emerald-100/50">
                                <Clock className="h-3 w-3" />
                                {moment(job.createdAt).fromNow()}
                              </p>
                            </div>

                            {isApplied ? (
                              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#34D399]/35 bg-[#10B981]/15 px-3.5 py-2 text-xs font-semibold text-[#34D399]">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>
                                  {job.applicationStatus || 'Applied'}
                                </span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => applyToJob(e, job._id)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-2 text-xs font-semibold text-[#06130D] transition hover:shadow-[0_4px_16px_rgba(74,222,128,0.4)]"
                              >
                                <span>Apply Now</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </main>
          </div>

          {/* Mobile Filter Overlay */}
          <MobileFilterOverlay />
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;