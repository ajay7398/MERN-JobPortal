import { Briefcase } from 'lucide-react';

const LoadingSpinner = ({ message = 'Finding amazing opportunities...' }) => {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4">
      <div className="flex flex-col items-center text-center">
        {/* Dual Concentric Spinner + Center Icon */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          {/* Ambient glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#10B981]/25 to-[#FACC15]/25 blur-xl" />

          {/* Outer spinning ring */}
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-emerald-500/15 border-t-[#34D399] border-r-[#FACC15]" />

          {/* Center icon badge */}
          <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-[#06130D] shadow-[0_4px_18px_rgba(16,185,129,0.35)]">
            <Briefcase className="h-6 w-6" strokeWidth={2.2} />
          </div>
        </div>

        <p className="mt-5 bg-gradient-to-r from-[#F2F6F3] via-[#A7F3D0] to-[#FDE047] bg-clip-text text-sm font-medium tracking-wide text-transparent sm:text-base">
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;