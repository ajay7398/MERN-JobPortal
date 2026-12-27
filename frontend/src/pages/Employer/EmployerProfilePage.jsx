import { useState } from 'react';
import {
  Building2,
  Mail,
  Edit3,
  User,
  Upload,
 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';
import uploadImage from '../../utils/uploadImage';
import DashboardLayout from '../../components/layout/DashboardLayout';
import EditProfileDetails from './EditProfileDetails';
const EmployerProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
    companyName: user?.companyName || '',
    companyDescription: user?.companyDescription || '',
    companyLogo: user?.companyLogo || '',
  });

  console.log("profile: ",profileData)

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...profileData });
  const [previews, setPreviews] = useState({ avatar: '', logo: '' });
  const [uploading, setUploading] = useState({ avatar: false, logo: false });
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
  const uploadKey = type === 'avatar' ? 'avatar' : 'logo';
  const fieldName = type === 'avatar' ? 'avatar' : 'companyLogo';

  try {
    setUploading((prev) => ({ ...prev, [uploadKey]: true }));
    const imgUploadRes = await uploadImage(file);
    const imageUrl =
      imgUploadRes?.imageUrl ||
      imgUploadRes?.url ||
      imgUploadRes?.secure_url ||
      (typeof imgUploadRes === 'string' ? imgUploadRes : '');

    if (!imageUrl || imageUrl.startsWith('blob:')) {
      throw new Error('Upload did not return a valid URL');
    }

    setFormData((prev) => ({
      ...prev,
      [fieldName]: imageUrl,
    }));
    toast.success(
      `${type === 'avatar' ? 'Profile photo' : 'Company logo'} uploaded!`
    );
  } catch (error) {
    console.error('Image upload failed:', error);
    toast.error('Failed to upload image. Please try again.');
  } finally {
    // Clear local preview once finished (success uses Cloudinary URL; failure reverts)
    setPreviews((prev) => ({ ...prev, [uploadKey]: '' }));
    setUploading((prev) => ({ ...prev, [uploadKey]: false }));
  }
};


  const handleImageChange = (e, type) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const allowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/svg+xml',
  ];
  if (!allowedTypes.includes(file.type)) {
    toast.error('Please upload a JPG, PNG, WEBP, or SVG image.');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    toast.error('Image size must be less than 5MB.');
    return;
  }

  const uploadKey = type === 'avatar' ? 'avatar' : 'logo';
  const previewUrl = URL.createObjectURL(file);
  setPreviews((prev) => ({ ...prev, [uploadKey]: previewUrl }));

  handleImageUpload(file, type);
};


  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (e) => {
  if (e) e.preventDefault();

  // Wait until both image uploads finish
  if (uploading.avatar || uploading.logo) {
    toast.error('Please wait for image upload to finish.');
    return;
  }

  // Never allow temporary blob: URLs to be saved to MongoDB
  if (
    formData.avatar?.startsWith('blob:') ||
    formData.companyLogo?.startsWith('blob:')
  ) {
    toast.error('Image is not uploaded yet. Please re-upload and try again.');
    return;
  }

  if (!validateForm()) return;

  setSaving(true);
  try {
    const endpoint =
      API_PATHS?.AUTH?.UPDATE_PROFILE || '/api/user/profile';

    const payload = {
      name: formData.name.trim(),
      avatar: formData.avatar || '',
      companyName: formData.companyName.trim(),
      companyDescription: (formData.companyDescription || '').trim(),
      companyLogo: formData.companyLogo || '',
    };

    const response = await axiosInstance.put(endpoint, payload);

    if (response.status === 200) {
      const updated = response.data?.user || response.data || payload;
      const nextProfile = {
        name: updated.name ?? payload.name,
        email: updated.email ?? formData.email,
        avatar: updated.avatar ?? payload.avatar,
        companyName: updated.companyName ?? payload.companyName,
        companyDescription:
          updated.companyDescription ?? payload.companyDescription,
        companyLogo: updated.companyLogo ?? payload.companyLogo,
      };

      setProfileData(nextProfile);
      setFormData(nextProfile);
      setPreviews({ avatar: '', logo: '' });
      updateUser?.(updated);
      setEditMode(false);
      toast.success('Profile updated successfully!');
    }
  } catch (error) {
    console.error('Failed to update profile:', error);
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
    setEditMode(false);
  };

  const userInitial = (profileData.name || 'E').charAt(0).toUpperCase();

  return (
    <DashboardLayout activeMenu="company-profile">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
          <div className="overflow-hidden rounded-[15px] bg-[#091510]/95 backdrop-blur-xl">
            {/* Top Header Banner */}
            <div className="relative flex flex-col justify-between gap-4 border-b border-emerald-500/15 bg-gradient-to-r from-[#0B2219] via-[#10B981]/15 to-[#EAB308]/15 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                  {editMode ? 'Edit ' : 'Company '}
                  <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                    Profile
                  </span>
                </h2>
                <p className="mt-1 text-sm text-emerald-100/65">
                  {editMode
                    ? 'Update your personal and company details.'
                    : 'Manage your recruiter profile and company brand.'}
                </p>
              </div>

              {!editMode && (
                <button
                  type="button"
                    
                  onClick={() =>{ setEditMode(true), setFormData({ ...profileData })}}
                  className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-2.5 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.28)] transition hover:shadow-[0_8px_26px_rgba(74,222,128,0.45)] sm:self-auto"
                >
                  <Edit3 className="h-4 w-4" strokeWidth={2.2} />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            {!editMode ? (
              /* VIEW MODE */
              <div className="space-y-8 p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Personal Information */}
                  <div className="rounded-2xl border border-emerald-500/15 bg-white/[0.02] p-6">
                    <h3 className="border-b border-emerald-500/15 pb-3 text-sm font-semibold uppercase tracking-wider text-[#34D399]">
                      Personal Information
                    </h3>

                    <div className="mt-5 flex items-center gap-4">
                      {profileData.avatar ? (
                        <img
                          src={profileData.avatar}
                          alt={profileData.name}
                          className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#34D399]/50 object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-xl font-bold text-[#06130D]">
                          {userInitial}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h4 className="truncate text-lg font-bold text-[#F2F6F3]">
                          {profileData.name || 'Employer Name'}
                        </h4>
                        <p className="mt-1 flex items-center gap-2 truncate text-sm text-emerald-100/65">
                          <Mail className="h-4 w-4 shrink-0 text-[#34D399]" />
                          <span className="truncate">
                            {profileData.email || 'No email provided'}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Company Information */}
                  <div className="rounded-2xl border border-amber-400/15 bg-white/[0.02] p-6">
                    <h3 className="border-b border-amber-400/15 pb-3 text-sm font-semibold uppercase tracking-wider text-[#FACC15]">
                      Company Information
                    </h3>

                    <div className="mt-5 flex items-center gap-4">
                      {profileData.companyLogo ? (
                        <img
                          src={profileData.companyLogo}
                          alt={profileData.companyName}
                          className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#FACC15]/50 object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#FACC15]/30 bg-gradient-to-br from-[#EAB308]/20 to-[#FACC15]/5 text-[#FACC15]">
                          <Building2 className="h-7 w-7" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <h4 className="truncate text-lg font-bold text-[#F2F6F3]">
                          {profileData.companyName || 'Company Name Not Set'}
                        </h4>
                        <p className="mt-1 flex items-center gap-2 text-sm text-emerald-100/65">
                          <Building2 className="h-4 w-4 shrink-0 text-[#FACC15]" />
                          <span>Verified Employer Account</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* About Company */}
                <div className="rounded-2xl border border-emerald-500/15 bg-white/[0.02] p-6">
                  <h3 className="border-b border-emerald-500/15 pb-3 text-sm font-semibold uppercase tracking-wider text-emerald-100/80">
                    About Company
                  </h3>
                  <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-emerald-100/75">
                    {profileData.companyDescription ||
                      'No company description added yet. Click "Edit Profile" to tell candidates about your mission, culture, and team.'}
                  </p>
                </div>
              </div>
            ) : (
              /* EDIT MODE */
              <EditProfileDetails
                formData={formData}
                handleImageChange={handleImageChange}
                handleInputChange={handleInputChange}
                handleSave={handleSave}
                handleCancel={handleCancel}
                saving={saving}
                uploading={uploading}
                User={User}
                Upload={Upload}
                errors={errors}
              />

            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EmployerProfilePage;