import { useEffect, useState } from 'react';
import {
  Save,
  X,
  Trash2,
  User,
  Upload,
  FileText,
  ExternalLink,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';
import uploadImage from '../../utils/uploadImage';
import Navbar from '../../components/layout/Navbar';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const { user, updateUser } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
    resume: user?.resume || '',
  });

  const [formData, setFormData] = useState({ ...profileData });
  const [uploading, setUploading] = useState({ avatar: false, resume: false });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleImageUpload = async (file, type) => {
    setUploading((prev) => ({ ...prev, [type]: true }));

    try {
      const uploadRes = await uploadImage(file);
      const uploadedUrl =
        uploadRes?.imageUrl || uploadRes?.url || uploadRes || '';

      if (uploadedUrl) {
        handleInputChange(type, uploadedUrl);
        toast.success(
          `${type === 'avatar' ? 'Profile photo' : 'Resume'} uploaded!`
        );
      }
    } catch (error) {
      console.error(`${type} upload failed:`, error);
      toast.error(`Failed to upload ${type}. Please try again.`);
    } finally {
      setUploading((prev) => ({ ...prev, [type]: false }));
    }
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB.');
      return;
    }

    if (type === 'avatar') {
      const allowedImageTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
      ];
      if (!allowedImageTypes.includes(file.type)) {
        toast.error('Please upload a JPG, PNG, or WEBP image.');
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      handleInputChange('avatar', previewUrl);
    }

    handleImageUpload(file, type);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    try {
      const payload = {
        ...formData,
        name: formData.name.trim(),
      };

      const response = await axiosInstance.put(
        API_PATHS.AUTH.UPDATE_PROFILE,
        payload
      );

      if (response.status === 200) {
        const updatedUser = response.data?.user || response.data || payload;
        const nextData = {
          name: updatedUser.name ?? payload.name,
          email: updatedUser.email ?? payload.email,
          avatar: updatedUser.avatar ?? payload.avatar,
          resume: updatedUser.resume ?? payload.resume,
        };

        toast.success('Profile Details Updated Successfully!');
        setProfileData(nextData);
        setFormData(nextData);
        updateUser?.(updatedUser);
      }
    } catch (error) {
      console.error('Profile update failed:', error);
      toast.error(
        error.response?.data?.message || 'Failed to update profile.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setErrors({});
  };

  const DeleteResume = async () => {
    setSaving(true);

    try {
      const response = await axiosInstance.post(
        API_PATHS.AUTH.DELETE_RESUME,
        {
          resumeUrl: formData.resume || user?.resume || '',
        }
      );

      if (response.status === 200) {
        toast.success('Resume Deleted Successfully!');
        const cleared = { ...formData, resume: '' };
        setFormData(cleared);
        setProfileData(cleared);
        updateUser?.(cleared);
      }
    } catch (error) {
      console.error('Resume delete failed:', error);
      toast.error(
        error.response?.data?.message || 'Failed to delete resume.'
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    const userData = {
      name: user?.name || '',
      email: user?.email || '',
      avatar: user?.avatar || '',
      resume: user?.resume || '',
    };

    setProfileData({ ...userData });
    setFormData({ ...userData });
  }, [user]);

  const userInitial = (formData.name || 'U').charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      <Navbar />

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back to Find Jobs */}
        <Link
          to="/find-jobs"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-[#091510]/85 px-4 py-2 text-sm font-medium text-emerald-100/80 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Jobs</span>
        </Link>

        {/* Main Card */}
        <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)]">
          <div className="overflow-hidden rounded-[15px] bg-[#091510]/95 backdrop-blur-xl">
            {/* Header Banner */}
            <div className="border-b border-emerald-500/15 bg-gradient-to-r from-[#0B2219] via-[#10B981]/15 to-[#EAB308]/15 px-6 py-6 sm:px-8">
              <h1 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                Profile{' '}
                <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                  Settings
                </span>
              </h1>
              <p className="mt-1 text-sm text-emerald-100/65">
                Manage your personal information, avatar, and resume.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-7 p-6 sm:p-8">
              {/* Profile Picture */}
              <div className="flex flex-col items-start gap-5 rounded-2xl border border-emerald-500/15 bg-white/[0.02] p-5 sm:flex-row sm:items-center">
                <div className="relative h-20 w-20 shrink-0">
                  {formData.avatar ? (
                    <img
                      src={formData.avatar}
                      alt={formData.name || 'Profile avatar'}
                      className="h-20 w-20 rounded-2xl border-2 border-[#34D399]/50 object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-2xl font-bold text-[#06130D]">
                      {userInitial}
                    </div>
                  )}

                  {uploading.avatar && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/65">
                      <Loader2 className="h-6 w-6 animate-spin text-[#34D399]" />
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-semibold text-[#F2F6F3]">
                    Profile Photo
                  </h2>
                  <p className="mt-0.5 text-xs text-emerald-100/55">
                    JPG, PNG, or WEBP up to 5MB
                  </p>

                  <label
                    htmlFor="user-avatar-upload"
                    className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/25 bg-[#060F0B]/85 px-4 py-2 text-xs font-semibold text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>
                      {uploading.avatar ? 'Uploading...' : 'Change Photo'}
                    </span>
                  </label>
                  <input
                    id="user-avatar-upload"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={(e) => handleImageChange(e, 'avatar')}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Personal Info Fields */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-emerald-50"
                  >
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <User
                      className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                        errors.name ? 'text-red-400' : 'text-emerald-200/50'
                      }`}
                    />
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange('name', e.target.value)
                      }
                      placeholder="Enter your full name"
                      className={`w-full rounded-xl border bg-[#060F0B]/85 py-2.5 pl-10 pr-3.5 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
                          : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email (Read-Only) */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-emerald-50"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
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

              {/* Resume Section */}
              <div className="space-y-3 rounded-2xl border border-emerald-500/15 bg-white/[0.02] p-5">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-base font-semibold text-[#FACC15]">
                      Resume / CV
                    </h2>
                    <p className="text-xs text-emerald-100/55">
                      Upload your latest resume (PDF, DOC, DOCX up to 5MB)
                    </p>
                  </div>

                  <label
                    htmlFor="resume-upload"
                    className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border border-amber-400/25 bg-[#060F0B]/85 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:border-[#FACC15]/60 hover:text-[#FACC15] sm:self-auto"
                  >
                    {uploading.resume ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FACC15]" />
                    ) : (
                      <Upload className="h-3.5 w-3.5 text-[#FACC15]" />
                    )}
                    <span>
                      {uploading.resume
                        ? 'Uploading...'
                        : formData.resume
                        ? 'Replace Resume'
                        : 'Upload Resume'}
                    </span>
                  </label>
                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={(e) => handleImageChange(e, 'resume')}
                    className="hidden"
                  />
                </div>

                {formData.resume ? (
                  <div className="mt-3 flex flex-col justify-between gap-3 rounded-xl border border-[#34D399]/25 bg-[#060F0B]/80 p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/30 bg-[#10B981]/15 text-[#34D399]">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#F2F6F3]">
                          Uploaded Resume
                        </p>
                        <a
                          href={formData.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#34D399] hover:text-[#FACC15]"
                        >
                          <span>View Resume</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={DeleteResume}
                      disabled={saving}
                      className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-400 transition hover:border-red-500/50 hover:bg-red-500/20 disabled:opacity-50 sm:self-center"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ) : (
                  <p className="pt-1 text-xs text-emerald-100/45">
                    No resume uploaded yet.
                  </p>
                )}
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
                  disabled={saving || uploading.avatar || uploading.resume}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;