import { ChevronDown, ChevronUp, RotateCcw, DollarSign, Check } from 'lucide-react';
import { CATEGORIES, JOB_TYPES } from '../../../utils/data';

const FilterSection = ({ title, isExpanded, onToggle, count, children }) => ( 
  <div className="border-b border-emerald-500/15 py-4 last:border-b-0">
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full cursor-pointer items-center justify-between text-left text-sm font-semibold text-[#F2F6F3] transition hover:text-[#34D399]"
    >
      <span className="flex items-center gap-2">
        {title}
        {count > 0 && (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#10B981]/20 px-1.5 text-[11px] font-bold text-[#34D399]">
            {count}
          </span>
        )}
      </span>
      {isExpanded ? (
        <ChevronUp className="h-4 w-4 text-emerald-200/60" />
      ) : (
        <ChevronDown className="h-4 w-4 text-emerald-200/60" />
      )}
    </button>

    {isExpanded && <div className="mt-3.5 space-y-2">{children}</div>}
  </div>
);

function FilterContent({
  toggleSection,
  clearAllFilters,
  expandedSections,
  filters,
  handleFilterChange,
}) {
  const hasActiveFilters = Boolean(
    filters.type ||
      filters.category ||
      filters.minSalary ||
      filters.maxSalary ||
      filters.keyword ||
      filters.location
  );

  const salaryCount =
    filters.minSalary || filters.maxSalary ? 1 : 0;

  return (
    <div className="space-y-1">
      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="mb-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs font-semibold text-[#FACC15] transition hover:border-[#FACC15]/60 hover:bg-amber-400/15"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear All Filters</span>
        </button>
      )}

      {/* Job Type (Emerald Highlight) */}
      <FilterSection
        title="Job Type"
        isExpanded={expandedSections?.jobType}
        onToggle={() => toggleSection('jobType')}
        count={filters.type ? 1 : 0}
      >
        <div className="space-y-1.5">
          {JOB_TYPES.map((item) => {
            const val = typeof item === 'string' ? item : item.value;
            const label = typeof item === 'string' ? item : item.label;
            const isSelected = filters.type === val;

            return (
              <button
                key={val}
                type="button"
                onClick={() =>
                  handleFilterChange('type', isSelected ? '' : val)
                }
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition-all duration-200 ${
                  isSelected
                    ? 'border-[#34D399]/60 bg-gradient-to-r from-[#10B981]/25 to-[#34D399]/10 font-semibold text-[#34D399] shadow-[0_0_16px_rgba(16,185,129,0.18)]'
                    : 'border-transparent bg-white/[0.02] text-emerald-100/70 hover:border-emerald-500/20 hover:bg-white/[0.05] hover:text-[#F2F6F3]'
                }`}
              >
                <span className="truncate">{label}</span>
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#34D399] bg-[#34D399] text-[#06130D]'
                      : 'border-emerald-500/30 bg-transparent'
                  }`}
                >
                  {isSelected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Salary Range */}
      <FilterSection
        title="Salary Range"
        isExpanded={expandedSections?.salary}
        onToggle={() => toggleSection('salary')}
        count={salaryCount}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <div className="relative">
            <DollarSign className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#FACC15]/75" />
            <input
              type="number"
              min="0"
              placeholder="Min"
              value={filters.minSalary}
              onChange={(e) => handleFilterChange('minSalary', e.target.value)}
              className={`w-full rounded-xl border bg-[#060F0B]/85 py-2 pl-7 pr-2.5 text-xs text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none transition ${
                filters.minSalary
                  ? 'border-[#FACC15]/55 ring-1 ring-[#FACC15]/20'
                  : 'border-emerald-500/20 focus:border-[#34D399]'
              }`}
            />
          </div>

          <div className="relative">
            <DollarSign className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#FACC15]/75" />
            <input
              type="number"
              min="0"
              placeholder="Max"
              value={filters.maxSalary}
              onChange={(e) => handleFilterChange('maxSalary', e.target.value)}
              className={`w-full rounded-xl border bg-[#060F0B]/85 py-2 pl-7 pr-2.5 text-xs text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none transition ${
                filters.maxSalary
                  ? 'border-[#FACC15]/55 ring-1 ring-[#FACC15]/20'
                  : 'border-emerald-500/20 focus:border-[#34D399]'
              }`}
            />
          </div>
        </div>
      </FilterSection>

      {/* Categories (Champagne Gold Highlight) */}
      <FilterSection
        title="Categories"
        isExpanded={expandedSections?.categories}
        onToggle={() => toggleSection('categories')}
        count={filters.category ? 1 : 0}
      >
        <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
          {CATEGORIES.map((item) => {
            const val = typeof item === 'string' ? item : item.value;
            const label = typeof item === 'string' ? item : item.label;
            const isSelected = filters.category === val;

            return (
              <button
                key={val}
                type="button"
                onClick={() =>
                  handleFilterChange('category', isSelected ? '' : val)
                }
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition-all duration-200 ${
                  isSelected
                    ? 'border-[#FACC15]/60 bg-gradient-to-r from-[#EAB308]/25 to-[#FACC15]/10 font-semibold text-[#FACC15] shadow-[0_0_16px_rgba(250,204,21,0.16)]'
                    : 'border-transparent bg-white/[0.02] text-emerald-100/70 hover:border-amber-400/20 hover:bg-white/[0.05] hover:text-[#F2F6F3]'
                }`}
              >
                <span className="truncate">{label}</span>
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#FACC15] bg-[#FACC15] text-[#06130D]'
                      : 'border-emerald-500/30 bg-transparent'
                  }`}
                >
                  {isSelected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
      </FilterSection>
    </div>
  );
}

export default FilterContent;