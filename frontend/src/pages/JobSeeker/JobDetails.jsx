import { useEffect, useState } from 'react';
import {
  MapPin,
  DollarSign,
  Building2,
  Clock,
  Users,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import Navbar from '../../components/layout/Navbar';
import LoadingSpinner from '../../components/LoadingSpinner';
import moment from 'moment';
import toast from 'react-hot-toast';

function JobDetails() {
  const { user } = useAuth();
  const { jobId ,id} = useParams();
  const currentJobId = jobId || id;
  const navigate = useNavigate();

  const [jobDetails, setJobDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

const getJobDetailsById = async () => {
  try {
    setLoading(true);
    const response = await axiosInstance.get(
      API_PATHS.JOBS.GET_JOB_BY_ID(currentJobId),
      {
        params: { userId: user?._id || null },
      }
    );
    setJobDetails(response.data?.job || response.data);
  } catch (error) {
    console.error('Error fetching job details:', error);
    setJobDetails(null);
  } finally {
    setLoading(false);
  }
};

const applyToJob = async () => {
  if (!user) {
    toast.error('Please login to apply for this job.');
    navigate('/login');
    return;
  }

  try {
    setApplying(true);
    if (currentJobId) {
      await axiosInstance.post(
        API_PATHS.APPLICATIONS.APPLY_TO_JOB(currentJobId)
      );
      toast.success('Applied to job successfully!');
    }
    await getJobDetailsById();
  } catch (err) {
    console.error('Error applying to job:', err);
    const errorMsg = err?.response?.data?.message;
    toast.error(errorMsg || 'Something went wrong! Try again later');
  } finally {
    setApplying(false);
  }
};

useEffect(() => {
  if (currentJobId) {
    getJobDetailsById();
  } else {
    setLoading(false);
  }
}, [currentJobId, user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060F0B]">
        <Navbar />
        <LoadingSpinner message="Loading job details..." />
      </div>
    );
  }

  if (!jobDetails) {
    return (
      <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
        <Navbar />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-10">
            <Briefcase className="mx-auto mb-4 h-10 w-10 text-[#34D399]" />
            <h2 className="text-xl font-bold text-[#F2F6F3]">
              Job Listing Not Found
            </h2>
            <p className="mt-2 text-sm text-emerald-100/65">
              This position may have been removed or the link is invalid.
            </p>
            <button
              type="button"
              onClick={() => navigate('/find-jobs')}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#06130D]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Browse All Jobs</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const companyName =
    jobDetails?.company?.companyName ||
    jobDetails?.company?.name ||
    'Company';
  const companyLogo = jobDetails?.company?.companyLogo || '';
  const companyDescription = jobDetails?.company?.companyDescription || '';
  const isApplied = Boolean(
    jobDetails?.applicationStatus || jobDetails?.isApplied
  );
  const isClosed = Boolean(jobDetails?.isClosed);

  return (
    <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => navigate('/find-jobs')}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/20 bg-[#091510]/85 px-4 py-2 text-sm font-medium text-emerald-100/80 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Jobs</span>
        </button>

        {/* Job Header Card */}
        <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/30 via-white/10 to-[#FACC15]/20 p-[1px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)]">
          <div className="relative overflow-hidden rounded-[15px] bg-[#091510]/95 p-6 backdrop-blur-xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#10B981]/15 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4 sm:gap-5">
                {companyLogo ? (
                  <img
                    src={companyLogo}
                    alt={companyName}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-[#34D399]/35 object-cover sm:h-20 sm:w-20"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/20 via-[#34D399]/10 to-[#EAB308]/15 text-[#34D399] sm:h-20 sm:w-20">
                    <Building2 className="h-8 w-8" />
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {jobDetails?.category && (
                      <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-0.5 text-xs font-semibold text-[#FACC15]">
                        {jobDetails.category}
                      </span>
                    )}
                    {isClosed && (
                      <span className="rounded-full border border-red-500/30 bg-red-500/15 px-3 py-0.5 text-xs font-semibold text-red-400">
                        Position Closed
                      </span>
                    )}
                  </div>

                  <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#F2F6F3] sm:text-3xl">
                    {jobDetails.title}
                  </h1>

                  <p className="mt-1 text-base font-medium text-[#34D399]">
                    {companyName}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-emerald-100/65 sm:text-sm">
                    {jobDetails.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#34D399]" />
                        {jobDetails.location}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#FACC15]" />
                      Posted {moment(jobDetails.createdAt).fromNow()}
                    </span>
                    {typeof jobDetails.applicationCount === 'number' && (
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-[#34D399]" />
                        {jobDetails.applicationCount} Applicants
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Apply CTA / Status */}
              <div className="shrink-0">
                {isApplied ? (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-[#34D399]/40 bg-[#10B981]/15 px-5 py-3 text-sm font-semibold text-[#34D399]">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>
                      {jobDetails.applicationStatus || 'Already Applied'}
                    </span>
                  </div>
                ) : isClosed ? (
                  <div className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-emerald-100/50">
                    Applications Closed
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={applyToJob}
                    disabled={applying}
                    className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-7 py-3.5 text-sm font-semibold text-[#06130D] shadow-[0_8px_24px_rgba(16,185,129,0.3)] transition hover:shadow-[0_10px_30px_rgba(74,222,128,0.45)] disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto"
                  >
                    {!applying && (
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    )}
                    {applying ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#06130D] border-t-transparent" />
                        <span className="relative">Applying...</span>
                      </>
                    ) : (
                      <>
                        <Send className="relative h-4 w-4" />
                        <span className="relative">Apply Now</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Key Job Highlights Bar */}
            <div className="mt-7 grid grid-cols-1 gap-4 border-t border-emerald-500/15 pt-6 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-500/15 bg-[#060F0B]/70 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-100/50">
                  Compensation
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-base font-bold text-[#F2F6F3]">
                  <DollarSign className="h-4 w-4 text-[#FACC15]" />
                  {jobDetails.salaryMin && jobDetails.salaryMax
                    ? `${Number(jobDetails.salaryMin).toLocaleString()} - ${Number(
                        jobDetails.salaryMax
                      ).toLocaleString()} / yr`
                    : 'Competitive Salary'}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/15 bg-[#060F0B]/70 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-100/50">
                  Employment Type
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-base font-bold text-[#34D399]">
                  <Briefcase className="h-4 w-4" />
                  {jobDetails.type || 'Full-Time'}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/15 bg-[#060F0B]/70 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-100/50">
                  Department
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-base font-bold text-[#FACC15]">
                  <Building2 className="h-4 w-4" />
                  {jobDetails.category || 'General'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Body Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Description & Requirements */}
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-lg font-bold text-[#34D399]">
                About This Role
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-emerald-100/75 sm:text-base">
                {jobDetails.description || 'No job description provided.'}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-lg font-bold text-[#FACC15]">
                What We&apos;re Looking For
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-emerald-100/75 sm:text-base">
                {jobDetails.requirements || 'No specific requirements listed.'}
              </p>
            </div>
          </div>

          {/* Right: Company Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-emerald-500/20 bg-[#091510]/90 p-6 backdrop-blur-xl">
              <h3 className="border-b border-emerald-500/15 pb-3 text-sm font-semibold uppercase tracking-wider text-emerald-100/80">
                About {companyName}
              </h3>

              <div className="mt-4 flex items-center gap-3.5">
                {companyLogo ? (
                  <img
                    src={companyLogo}
                    alt={companyName}
                    className="h-12 w-12 shrink-0 rounded-xl border border-[#34D399]/35 object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FACC15]/30 bg-amber-400/10 text-[#FACC15]">
                    <Building2 className="h-6 w-6" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-bold text-[#F2F6F3]">
                    {companyName}
                  </p>
                  {jobDetails.location && (
                    <p className="truncate text-xs text-emerald-100/60">
                      {jobDetails.location}
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-emerald-100/65">
                {companyDescription ||
                  'Innovative organization actively hiring talented professionals through JobPortal.'}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;