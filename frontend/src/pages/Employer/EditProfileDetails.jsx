
import React from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import {
  Building2, Save,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react'
function EditProfileDetails({
  formData,
  handleImageChange,
  handleInputChange,
  handleSave,
  handleCancel,
  saving,
  uploading,
  User,
  Upload,
  errors
}) {

  console.log("formdata: ",formData)
  return (
  
     formData &&  <form onSubmit={handleSave} className="space-y-8 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Personal Information Column */}
          <div className="space-y-5">
            <h3 className="border-b border-emerald-500/15 pb-3 text-sm font-semibold uppercase tracking-wider text-[#34D399]">
              Personal Information
            </h3>

            {/* Avatar Upload */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0">
                {formData.avatar ? (
                  <img
                    src={formData.avatar}
                    alt="Avatar preview"
                    className="h-16 w-16 rounded-2xl border-2 border-[#34D399]/50 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/25 bg-[#060F0B] text-emerald-200/50">
                    <User className="h-7 w-7" />
                  </div>
                )}
                {uploading.avatar && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/60">
                    <Loader2 className="h-5 w-5 animate-spin text-[#34D399]" />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="avatar-upload"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/25 bg-[#060F0B]/85 px-4 py-2 text-xs font-semibold text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
                >
                  <Upload className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>
                    {uploading.avatar ? 'Uploading...' : 'Change Avatar'}
                  </span>
                </label>
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleImageChange(e, 'avatar')}
                  className="hidden"
                />
                <p className="mt-1.5 text-xs text-emerald-100/50">
                  JPG, PNG, WEBP up to 5MB
                </p>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-emerald-50">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  handleInputChange('name', e.target.value)
                }
                placeholder="Enter your full name"
                className={`w-full rounded-xl border bg-[#060F0B]/85 px-3.5 py-2.5 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none focus:ring-2 ${errors.name
                  ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
                  : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
                  }`}
              />
              {errors.name && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            {/* Email (Read-only) */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-emerald-50">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-emerald-500/15 bg-[#060F0B]/50 px-3.5 py-2.5 text-sm text-emerald-100/50"
              />
              <p className="mt-1 text-xs text-emerald-100/45">
                Email address cannot be changed.
              </p>
            </div>
          </div>

          {/* Company Information Column */}
          <div className="space-y-5">
            <h3 className="border-b border-amber-400/15 pb-3 text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
              Company Information
            </h3>

            {/* Company Logo Upload */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0">
                {formData.companyLogo ? (
                  <img
                    src={formData.companyLogo}
                    alt="Company logo preview"
                    className="h-16 w-16 rounded-2xl border-2 border-[#FACC15]/50 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/25 bg-[#060F0B] text-[#FACC15]/60">
                    <Building2 className="h-7 w-7" />
                  </div>
                )}
                {uploading.logo && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/60">
                    <Loader2 className="h-5 w-5 animate-spin text-[#FACC15]" />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="logo-upload"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-400/25 bg-[#060F0B]/85 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                >
                  <Upload className="h-3.5 w-3.5 text-[#FACC15]" />
                  <span>
                    {uploading.logo ? 'Uploading...' : 'Upload Logo'}
                  </span>
                </label>
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => handleImageChange(e, 'logo')}
                  className="hidden"
                />
                <p className="mt-1.5 text-xs text-emerald-100/50">
                  JPG, PNG, WEBP up to 5MB
                </p>
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-emerald-50">
                Company Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  handleInputChange('companyName', e.target.value)
                }
                placeholder="Enter company name"
                className={`w-full rounded-xl border bg-[#060F0B]/85 px-3.5 py-2.5 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none focus:ring-2 ${errors.companyName
                  ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
                  : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
                  }`}
              />
              {errors.companyName && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errors.companyName}</span>
                </p>
              )}
            </div>

            {/* Company Description */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-emerald-50">
                Company Description
              </label>
              <textarea
                rows={4}
                value={formData.companyDescription}
                onChange={(e) =>
                  handleInputChange(
                    'companyDescription',
                    e.target.value
                  )
                }
                placeholder="Describe your company, mission, and work culture..."
                className="w-full resize-y rounded-xl border border-emerald-500/20 bg-[#060F0B]/85 px-3.5 py-2.5 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:border-[#34D399] focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-emerald-500/15 pt-6 sm:flex-row">
          <button
            type="button"
            onClick={handleCancel}
            disabled={saving}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-emerald-100 transition hover:bg-white/[0.08] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
            <span>Cancel</span>
          </button>

          <button
            type="submit"
            disabled={saving || uploading.avatar || uploading.logo}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-6 py-2.5 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.28)] transition hover:shadow-[0_8px_28px_rgba(74,222,128,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
   
  )
}

export default EditProfileDetails


