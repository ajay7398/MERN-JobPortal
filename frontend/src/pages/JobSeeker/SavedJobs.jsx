import { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, Grid, List, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Navbar from '../../components/layout/Navbar';
import JobCard from '../../components/cards/JobCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';

function SavedJobs() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [savedJobList, setSavedJobList] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);

  const getSavedJobs = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.JOBS.GET_SAVED_JOBS);
      const list = Array.isArray(response.data)
        ? response.data
        : response.data?.savedJobs || [];
      setSavedJobList(list);
    } catch (error) {
      console.error('Error fetching saved jobs:', error);
      toast.error('Failed to load saved jobs.');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsaveJob = async (jobId) => {
    try {
      await axiosInstance.delete(API_PATHS.JOBS.UNSAVE_JOB(jobId));
      toast.success('Job removed from saved list!');
      setSavedJobList((prev) =>
        prev.filter((item) => (item?.job?._id || item?._id) !== jobId)
      );
    } catch (err) {
      console.error('Error removing saved job:', err);
      toast.error('Something went wrong! Try again later.');
    }
  };

  useEffect(() => {
    if (user) {
      getSavedJobs();
    } else {
      setLoading(false);
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header Card */}
          <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
            <div className="flex flex-col justify-between gap-4 rounded-[15px] bg-[#091510]/95 px-6 py-5 backdrop-blur-xl sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/20 bg-white/[0.04] text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div>
                  <h1 className="text-xl font-bold tracking-tight text-[#F2F6F3] sm:text-2xl">
                    Saved{' '}
                    <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                      Jobs
                    </span>
                  </h1>
                  <p className="mt-0.5 text-xs text-emerald-100/60 sm:text-sm">
                    {savedJobList.length > 0
                      ? `You have ${savedJobList.length} saved ${
                          savedJobList.length === 1
                            ? 'opportunity'
                            : 'opportunities'
                        }`
                      : 'Keep track of roles you want to revisit and apply to.'}
                  </p>
                </div>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-3 self-start sm:self-auto">
                <div className="inline-flex rounded-xl border border-emerald-500/20 bg-[#060F0B]/85 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`cursor-pointer rounded-lg p-2 transition ${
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
                    className={`cursor-pointer rounded-lg p-2 transition ${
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
          </div>

          {/* Content */}
          {loading ? (
            <LoadingSpinner message="Loading your saved jobs..." />
          ) : savedJobList.length === 0 ? (
            /* Empty State */
            <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 px-6 py-16 text-center backdrop-blur-xl">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FACC15]/30 bg-amber-400/10 text-[#FACC15]">
                <Bookmark className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-[#F2F6F3]">
                You haven&apos;t saved any jobs yet
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-emerald-100/60">
                Explore open roles and tap the bookmark icon on any listing to
                save it for later.
              </p>
              <button
                type="button"
                onClick={() => navigate('/find-jobs')}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-6 py-2.5 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.28)] transition hover:shadow-[0_8px_26px_rgba(74,222,128,0.45)]"
              >
                <Briefcase className="h-4 w-4" />
                <span>Browse Jobs</span>
              </button>
            </div>
          ) : (
            /* Saved Job Cards */
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
                  : 'space-y-4'
              }
            >
              {savedJobList.map((savedItem) => {
                const job = savedItem?.job || savedItem;
                if (!job?._id) return null;

                return (
                  <JobCard
                    key={savedItem._id || job._id}
                    job={job}
                    onClick={() => navigate(`/job/${job._id}`)}
                    onToggleSave={() => handleUnsaveJob(job._id)}
                    saved={true}
                    hideApply={true}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SavedJobs;