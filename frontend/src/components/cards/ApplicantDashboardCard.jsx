import { Clock } from 'lucide-react';

const ApplicantDashboardCard = ({ applicant, position, time }) => {
  const name = applicant?.name || 'Applicant';
  const initials = name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group flex flex-col justify-between gap-3 rounded-xl border border-emerald-500/15 bg-white/[0.02] p-4 transition-all duration-200 hover:border-[#FACC15]/35 hover:bg-emerald-500/[0.05] sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-3.5">
        {applicant?.avatar ? (
          <img
            src={applicant.avatar}
            alt={name}
            className="h-11 w-11 shrink-0 rounded-xl border border-[#34D399]/35 object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-sm font-bold text-[#06130D] shadow-[0_4px_14px_rgba(16,185,129,0.25)] transition-transform duration-200 group-hover:scale-105">
            <span>{initials}</span>
          </div>
        )}

        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-[#F2F6F3] transition-colors group-hover:text-[#FACC15] sm:text-base">
            {name}
          </h4>
          <p className="mt-0.5 truncate text-xs text-emerald-100/60 sm:text-sm">
            {position}
          </p>
        </div>
      </div>

      <div className="shrink-0 self-start sm:self-center">
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/15 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-emerald-100/65">
          <Clock className="h-3.5 w-3.5 text-[#FACC15]" />
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
};

export default ApplicantDashboardCard;