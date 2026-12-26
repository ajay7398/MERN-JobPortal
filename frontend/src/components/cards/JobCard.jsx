import {
  Briefcase,
  MapPin,
  DollarSign,
  Bookmark,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import moment from 'moment';

function JobCard({
  job,
  onClick,
  onToggleSave,
  onApply,
  saved,
  hideApply = false,
}) {
  if (!job) return null;

  const companyName =
    job?.company?.companyName || job?.company?.name || 'Company';
  const companyLogo = job?.company?.companyLogo || '';
  const isSaved = saved !== undefined ? Boolean(saved) : Boolean(job?.isSaved);
  const isApplied = Boolean(job?.applicationStatus || job?.isApplied);

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-2xl bg-gradient-to-b from-[#10B981]/20 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#091510]/95 p-5 backdrop-blur-xl">
        <div>
          {/* Top Row: Logo + Title + Bookmark */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3.5">
              {companyLogo ? (
                <img
                  src={companyLogo}
                  alt={companyName}
                  className="h-12 w-12 shrink-0 rounded-xl border border-emerald-500/25 object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399] transition-transform duration-200 group-hover:scale-105">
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

            {onToggleSave && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave();
                }}
                aria-label={isSaved ? 'Remove from saved' : 'Save job'}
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
            )}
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

        {/* Bottom Row: Salary + Posted Date + Action */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-500/15 pt-4">
          <div>
            <div className="flex items-center gap-1 text-sm font-bold text-[#F2F6F3]">
              <DollarSign className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>
                {job.salaryMin && job.salaryMax
                  ? `${Number(job.salaryMin).toLocaleString()} - ${Number(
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
              <span>{job.applicationStatus || 'Applied'}</span>
            </span>
          ) : !hideApply && onApply ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onApply();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-2 text-xs font-semibold text-[#06130D] transition hover:shadow-[0_4px_16px_rgba(74,222,128,0.4)]"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399] transition-colors group-hover:text-[#FACC15]">
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobCard;