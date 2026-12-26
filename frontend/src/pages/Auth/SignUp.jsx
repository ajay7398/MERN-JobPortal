import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import uploadImage from '../../utils/uploadImage';
import { useAuth } from '../../context/AuthContext.jsx';
import { API_PATHS} from '../../utils/apiPaths.js';
import axiosInstance from '../../utils/axiosInstance';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Upload,
  X,
  UserCheck,
  Building2,
  AlertCircle,
  Loader2,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function SignUp() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'jobseeker',
    avatar: null,
  });

  const [avatarPreview, setAvatarPreview] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [errors, setErrors] = useState({
    fullName: '',
    email: '',
    password: '',
    avatar: '',
    role: '',
    submit: '',
  });

  // Cleanup object URL to avoid memory leaks
  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  // Field validators
  const validateFullName = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return 'Full name is required.';
    if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
    return '';
  };

  const validateEmail = (email) => {
    const trimmed = email.trim();
    if (!trimmed) return 'Email address is required.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    return '';
  };

  const validateForm = () => {
    const fullNameError = validateFullName(formData.fullName);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    const roleError = !formData.role ? 'Please select your account type.' : '';

    setErrors((prev) => ({
      ...prev,
      fullName: fullNameError,
      email: emailError,
      password: passwordError,
      role: roleError,
      submit: '',
    }));

    return !fullNameError && !emailError && !passwordError && !roleError && !errors.avatar;
  };

  // Text input change handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name] || errors.submit) {
      setErrors((prev) => ({ ...prev, [name]: '', submit: '' }));
    }
  };

  // Blur validation
  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'fullName') {
      setErrors((prev) => ({ ...prev, fullName: validateFullName(value) }));
    } else if (name === 'email') {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    } else if (name === 'password') {
      setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
    }
  };

  // Profile image upload & validation (JPG/PNG up to 5MB)
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Only JPG and PNG images are allowed.',
      }));
      return;
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Image size must be less than 5MB.',
      }));
      return;
    }

    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }

    setFormData((prev) => ({ ...prev, avatar: file }));
    setAvatarPreview(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, avatar: '' }));
  };

  const handleRemoveAvatar = () => {
    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }
    setFormData((prev) => ({ ...prev, avatar: null }));
    setAvatarPreview('');
    setErrors((prev) => ({ ...prev, avatar: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Role selection handler
  const handleRoleChange = (role) => {
    setFormData((prev) => ({ ...prev, role }));
    if (errors.role) {
      setErrors((prev) => ({ ...prev, role: '' }));
    }
  };

  // Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors((prev) => ({ ...prev, submit: '' }));

    try {
      const { fullName, email, password, role } = formData;
      let avatarUrl = '';
      if (formData.avatar) {
        const imageUploadResponse = await uploadImage(formData.avatar);
        avatarUrl = imageUploadResponse.imageUrl || "";
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        avatar: avatarUrl || "",
      });

      if (response.data) {
        login(response.data, token);
      }
      setTimeout(() => {
        if (formData.role === 'employer') {
          navigate('/employer-dashboard');
        } else {
          navigate('/find-jobs');
        }
      }, 2000);

      toast.success('Account created successfully!');


    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        'Registration failed. Please check your details and try again.';

      setErrors((prev) => ({
        ...prev,
        submit: errorMessage,
      }));
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060F0B] px-4 py-12 sm:px-6">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(52,211,153,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(52,211,153,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_55%,transparent_100%)]"
      />

      {/* Ambient emerald & champagne gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#10B981]/15 via-[#34D399]/10 to-[#FACC15]/15 blur-3xl"
      />

      {/* Sign Up Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-[#10B981]/30 via-white/10 to-[#FACC15]/20 p-[1px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]"
      >
        <div className="relative overflow-hidden rounded-[15px] bg-[#091510]/95 p-7 backdrop-blur-xl sm:p-9">
          {/* Top Emerald-to-Gold Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/75 to-[#FDE047]/60"
          />

          {/* Header */}
          <div className="text-center">
            <Link
              to="/"
              className="mx-auto mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-[#06130D] shadow-[0_4px_18px_rgba(16,185,129,0.3)] transition-transform duration-300 hover:rotate-3"
              aria-label="Back to JobPortal home"
            >
              <Briefcase size={20} strokeWidth={2.2} />
            </Link>

            <h1 className="text-2xl font-bold tracking-tight text-[#F2F6F3] sm:text-3xl">
              Create Account
            </h1>
            <p className="mt-2 text-sm text-emerald-100/65">
              Join thousands of professionals finding their dream jobs
            </p>
          </div>

          {/* API / Server Error Banner */}
          <AnimatePresence>
            {errors.submit && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                role="alert"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0 text-red-400" />
                <span>{errors.submit}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-emerald-50"
              >
                Full Name <span className="text-red-400">*</span>
              </label>
              <div
                className={`flex items-center rounded-xl border bg-[#060F0B]/80 px-3.5 transition-all duration-200 ${errors.fullName
                    ? 'border-red-500/80 ring-2 ring-red-500/20'
                    : 'border-emerald-500/20 focus-within:border-[#34D399] focus-within:ring-2 focus-within:ring-[#10B981]/20'
                  }`}
              >
                <User
                  size={18}
                  className={`shrink-0 ${errors.fullName ? 'text-red-400' : 'text-emerald-200/50'
                    }`}
                />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none"
                />
              </div>

              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle size={13} className="shrink-0" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-emerald-50"
              >
                Email Address <span className="text-red-400">*</span>
              </label>
              <div
                className={`flex items-center rounded-xl border bg-[#060F0B]/80 px-3.5 transition-all duration-200 ${errors.email
                    ? 'border-red-500/80 ring-2 ring-red-500/20'
                    : 'border-emerald-500/20 focus-within:border-[#34D399] focus-within:ring-2 focus-within:ring-[#10B981]/20'
                  }`}
              >
                <Mail
                  size={18}
                  className={`shrink-0 ${errors.email ? 'text-red-400' : 'text-emerald-200/50'
                    }`}
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="Enter your email"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none"
                />
              </div>

              {errors.email && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle size={13} className="shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-emerald-50"
              >
                Password <span className="text-red-400">*</span>
              </label>
              <div
                className={`flex items-center rounded-xl border bg-[#060F0B]/80 px-3.5 transition-all duration-200 ${errors.password
                    ? 'border-red-500/80 ring-2 ring-red-500/20'
                    : 'border-emerald-500/20 focus-within:border-[#34D399] focus-within:ring-2 focus-within:ring-[#10B981]/20'
                  }`}
              >
                <Lock
                  size={18}
                  className={`shrink-0 ${errors.password ? 'text-red-400' : 'text-emerald-200/50'
                    }`}
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="Create a strong password"
                  aria-invalid={Boolean(errors.password)}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="cursor-pointer rounded-md p-1 text-emerald-200/50 transition-colors hover:text-[#34D399] focus:outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle size={13} className="shrink-0" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            {/* Profile Picture (Optional) */}
            <div>
              <label className="mb-2 block text-sm font-medium text-emerald-50">
                Profile Picture{' '}
                <span className="text-xs font-normal text-emerald-100/50">
                  (Optional)
                </span>
              </label>

              <div className="flex items-center gap-4">
                {/* Avatar Preview */}
                <div className="relative shrink-0">
                  {avatarPreview ? (
                    <>
                      <img
                        src={avatarPreview}
                        alt="Profile preview"
                        className="h-14 w-14 rounded-full border-2 border-[#34D399]/60 object-cover"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveAvatar}
                        aria-label="Remove profile picture"
                        className="absolute -right-1 -top-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white shadow transition hover:bg-red-400"
                      >
                        <X size={12} strokeWidth={2.5} />
                      </button>
                    </>
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/25 bg-[#060F0B]/80 text-emerald-200/45">
                      <User size={22} />
                    </div>
                  )}
                </div>

                {/* Upload Button & Hint */}
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    id="avatar"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="avatar"
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${errors.avatar
                        ? 'border-red-500/70 bg-red-500/5 text-red-300'
                        : 'border-emerald-500/20 bg-[#060F0B]/80 text-emerald-100 hover:border-[#34D399]/50 hover:bg-emerald-500/10'
                      }`}
                  >
                    <Upload size={16} className="text-[#34D399]" />
                    <span>{avatarPreview ? 'Change Photo' : 'Upload Photo'}</span>
                  </label>
                  <p className="mt-1.5 text-xs text-emerald-100/50">
                    JPG, PNG up to 5MB
                  </p>
                </div>
              </div>

              {errors.avatar && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle size={13} className="shrink-0" />
                  <span>{errors.avatar}</span>
                </p>
              )}
            </div>

            {/* Role Selection ("I am a *") */}
            <div>
              <label className="mb-2.5 block text-sm font-medium text-emerald-50">
                I am a <span className="text-red-400">*</span>
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Job Seeker Card */}
                <button
                  type="button"
                  onClick={() => handleRoleChange('jobseeker')}
                  className={`flex cursor-pointer flex-col items-center rounded-xl border p-4 text-center transition-all duration-200 ${formData.role === 'jobseeker'
                      ? 'border-[#34D399] bg-gradient-to-b from-[#10B981]/20 to-[#34D399]/5 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
                      : 'border-emerald-500/20 bg-[#060F0B]/70 hover:border-emerald-500/40'
                    }`}
                >
                  <UserCheck
                    size={22}
                    className={`mb-2 ${formData.role === 'jobseeker'
                        ? 'text-[#34D399]'
                        : 'text-emerald-200/55'
                      }`}
                  />
                  <span
                    className={`text-sm font-semibold ${formData.role === 'jobseeker'
                        ? 'text-[#34D399]'
                        : 'text-[#F2F6F3]'
                      }`}
                  >
                    Job Seeker
                  </span>
                  <span className="mt-0.5 text-xs text-emerald-100/55">
                    Looking for opportunities
                  </span>
                </button>

                {/* Employer Card */}
                <button
                  type="button"
                  onClick={() => handleRoleChange('employer')}
                  className={`flex cursor-pointer flex-col items-center rounded-xl border p-4 text-center transition-all duration-200 ${formData.role === 'employer'
                      ? 'border-[#FACC15] bg-gradient-to-b from-[#FACC15]/20 to-[#EAB308]/5 shadow-[0_0_20px_rgba(250,204,21,0.16)]'
                      : 'border-emerald-500/20 bg-[#060F0B]/70 hover:border-amber-400/40'
                    }`}
                >
                  <Building2
                    size={22}
                    className={`mb-2 ${formData.role === 'employer'
                        ? 'text-[#FACC15]'
                        : 'text-emerald-200/55'
                      }`}
                  />
                  <span
                    className={`text-sm font-semibold ${formData.role === 'employer'
                        ? 'text-[#FACC15]'
                        : 'text-[#F2F6F3]'
                      }`}
                  >
                    Employer
                  </span>
                  <span className="mt-0.5 text-xs text-emerald-100/55">
                    Hiring talent
                  </span>
                </button>
              </div>

              {errors.role && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-400">
                  <AlertCircle size={13} className="shrink-0" />
                  <span>{errors.role}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={!isLoading ? { scale: 1.015 } : {}}
              whileTap={!isLoading ? { scale: 0.985 } : {}}
              className="group relative mt-2 flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-5 py-3 text-sm font-semibold text-[#06130D] shadow-[0_8px_24px_rgba(16,185,129,0.3)] transition-shadow hover:shadow-[0_10px_30px_rgba(74,222,128,0.45)] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {!isLoading && (
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              )}

              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span className="relative">Create Account</span>
                  <ArrowRight
                    size={17}
                    strokeWidth={2.3}
                    className="relative transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </motion.button>
          </form>

          {/* Footer Link */}
          <p className="mt-7 text-center text-sm text-emerald-100/65">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#34D399] transition-colors hover:text-[#FACC15]"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default SignUp;