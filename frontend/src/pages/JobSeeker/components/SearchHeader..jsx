import { MapPin, Search } from 'lucide-react';

const SearchHeader = ({ filters, handleFilterChange, onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch();
  };

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
      <div className="relative overflow-hidden rounded-[15px] bg-[#091510]/95 px-6 py-8 backdrop-blur-xl sm:px-8 sm:py-10">
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#10B981]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-52 w-52 rounded-full bg-[#FACC15]/10 blur-3xl"
        />

        <div className="relative">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight text-[#F2F6F3] sm:text-4xl">
              Find Your{' '}
              <span className="bg-gradient-to-r from-[#34D399] via-[#A3E635] to-[#FACC15] bg-clip-text text-transparent">
                Dream Job
              </span>
            </h1>
            <p className="mt-2 text-sm text-emerald-100/70 sm:text-base">
              Discover opportunities that match your passion and skills.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-500/20 bg-[#060F0B]/90 p-2.5 lg:flex-row lg:items-center"
          >
            {/* Keyword Search */}
            <div className="relative flex flex-1 items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#34D399]" />
              <input
                type="text"
                placeholder="Job title, company, or keywords"
                value={filters.keyword}
                onChange={(e) => handleFilterChange('keyword', e.target.value)}
                className="w-full bg-transparent py-2.5 pl-10 pr-3 text-sm text-[#F2F6F3] placeholder:text-emerald-100/40 focus:outline-none"
              />
            </div>

            <div className="hidden h-7 w-px bg-emerald-500/20 lg:block" />

            {/* Location Search */}
            <div className="relative flex flex-1 items-center border-t border-emerald-500/15 pt-2 lg:border-t-0 lg:pt-0">
              <MapPin className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#FACC15]" />
              <input
                type="text"
                placeholder="City, state, or remote"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full bg-transparent py-2.5 pl-10 pr-3 text-sm text-[#F2F6F3] placeholder:text-emerald-100/40 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-6 py-3 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.28)] transition hover:shadow-[0_8px_26px_rgba(74,222,128,0.45)] lg:w-auto"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Search className="relative h-4 w-4" strokeWidth={2.3} />
              <span className="relative">Search Jobs</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SearchHeader;