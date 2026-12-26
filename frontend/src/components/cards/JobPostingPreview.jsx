import { ArrowLeft, DollarSign, MapPin, Send } from 'lucide-react';

const JobPostingPreview = ({ formData, setIsPreview, onPublish, isSubmitting, isEditing }) => {


    
  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
        <div className="rounded-[15px] bg-[#091510]/95 p-6 backdrop-blur-xl sm:p-8">
          {/* Preview Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-6 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#34D399]/30 bg-[#10B981]/15 px-3 py-1 text-xs font-semibold text-[#34D399]">
                Job Preview
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#F2F6F3] sm:text-3xl">
                {formData.jobTitle}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-emerald-100/70">
                {formData.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#34D399]" />
                    {formData.location}
                  </span>
                )}
                {formData.category && (
                  <span className="rounded-lg border border-emerald-500/20 bg-white/[0.03] px-2.5 py-0.5 text-xs text-emerald-100">
                    {formData.category}
                  </span>
                )}
                {formData.jobType && (
                  <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-xs text-[#FACC15]">
                    {formData.jobType}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPreview(false)}
              className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border border-emerald-500/25 bg-white/[0.04] px-4 py-2 text-sm font-medium text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Edit</span>
            </button>
          </div>

          {/* Salary Highlight */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#FACC15]/25 bg-gradient-to-r from-[#10B981]/15 to-[#FACC15]/10 px-4 py-2.5">
            <DollarSign className="h-4 w-4 text-[#FACC15]" />
            <span className="text-sm font-semibold text-[#F2F6F3]">
              ${Number(formData.salaryMin).toLocaleString()} &ndash; $
              {Number(formData.salaryMax).toLocaleString()}
            </span>
            <span className="text-xs text-emerald-100/60">/ year</span>
          </div>

          {/* Details */}
          <div className="mt-7 space-y-6">
            <div>
              <h3 className="text-base font-semibold text-[#34D399]">
                Job Description
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-emerald-100/75">
                {formData.description}
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#FACC15]">
                Requirements
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-emerald-100/75">
                {formData.requirements}
              </p>
            </div>
          </div>

          {/* Publish Action */}
          <div className="mt-8 flex justify-end border-t border-emerald-500/15 pt-6">
            <button
              type="button"
              onClick={onPublish}
              disabled={isSubmitting}
              className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-6 py-2.5 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.3)] transition-all hover:shadow-[0_8px_28px_rgba(74,222,128,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#06130D] border-t-transparent" />
                  <span>{isEditing ? 'Updating Job...' : 'Publishing Job...'}</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>{isEditing ? 'Update Job' : 'Publish Job'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPostingPreview;