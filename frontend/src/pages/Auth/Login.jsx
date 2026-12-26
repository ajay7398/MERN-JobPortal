import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { API_PATHS } from '../../utils/apiPaths';
import { useAuth } from '../../context/AuthContext';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axiosInstance from '../../utils/axiosInstance';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
    submit: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Field validators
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

  // Validate entire form before submit
  const validateForm = () => {
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    setErrors({
      email: emailError,
      password: passwordError,
      submit: '',
    });

    return !emailError && !passwordError;
  };

  // Handle input changes & clear field error as user types
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name] || errors.submit) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
        submit: '',
      }));
    }
  };

  // Validate individual field on blur
  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'email') {
      setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    } else if (name === 'password') {
      setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
    }
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors((prev) => ({ ...prev, submit: '' }));

    try {


      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email: formData.email.trim(),
        password: formData.password,
      });

      if (response.data) {
        login(response.data);

        setTimeout(() => {
          if (response.data?.role === 'employer') {
            navigate('/employer-dashboard');
          } else {
            navigate('/find-jobs');
          }
        }, 2000);
      }

      toast.success('Welcome back! Signed in successfully.');
      setTimeout(() => {
        if (response.data?.role === 'employer') {
          navigate('/employer-dashboard');
        } else {
          navigate('/find-jobs');
        }
      }, 1500);

    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        'Invalid email or password. Please try again.';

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
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(52,211,153,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(52,211,153,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_55%,transparent_100%)]"
      />

      {/* Ambient emerald & champagne gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#10B981]/15 via-[#34D399]/10 to-[#FACC15]/15 blur-3xl"
      />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-2xl bg-gradient-to-b from-[#10B981]/30 via-white/10 to-[#FACC15]/20 p-[1px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]"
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
              Welcome Back
            </h1>
            <p className="mt-2 text-sm text-emerald-100/65">
              Sign in to your JobPortal account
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
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-emerald-50"
              >
                Email Address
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

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-emerald-50"
              >
                Password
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
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="Enter your password"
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
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span className="relative">Sign In</span>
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
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              className="font-semibold text-[#34D399] transition-colors hover:text-[#FACC15]"
            >
              Create one here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;