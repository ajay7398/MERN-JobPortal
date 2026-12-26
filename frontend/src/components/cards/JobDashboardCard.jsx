import { Briefcase } from 'lucide-react';
import moment from 'moment';

const JobDashboardCard = ({ job }) => {
  return (
    <div className="group flex flex-col justify-between gap-3 rounded-xl border border-emerald-500/15 bg-white/[0.02] p-4 transition-all duration-200 hover:border-[#34D399]/35 hover:bg-emerald-500/[0.05] sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/25 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399] transition-transform duration-200 group-hover:scale-105">
          <Briefcase className="h-5 w-5" strokeWidth={2} />
        </div>

        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-[#F2F6F3] transition-colors group-hover:text-[#34D399] sm:text-base">
            {job.title}
          </h4>
          <p className="mt-0.5 truncate text-xs text-emerald-100/60 sm:text-sm">
            {job.location} &bull; {moment(job.createdAt)?.format('Do MMM YYYY')}
          </p>
        </div>
      </div>

      <div className="shrink-0 self-start sm:self-center">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
            !job.isClosed
              ? 'border-[#34D399]/30 bg-[#10B981]/15 text-[#34D399]'
              : 'border-white/10 bg-white/[0.05] text-emerald-100/50'
          }`}
        >
          {!job.isClosed && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          )}
          {job.isClosed ? 'Closed' : 'Active'}
        </span>
      </div>
    </div>
  );
};

export default JobDashboardCard;