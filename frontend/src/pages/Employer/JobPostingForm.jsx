import { useState, useEffect } from 'react';
import {
  AlertCircle,
  MapPin,
  DollarSign,
  Briefcase,
  Users,
  Eye,
  Send,
  ArrowLeft,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import InputField from '../../components/input/InputField';
import SelectField from '../../components/input/SelectField';
import TextareaField from '../../components/input/TextareaField';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { CATEGORIES, JOB_TYPES } from '../../utils/data';
import JobPostingPreview from '../../components/cards/JobPostingPreview';


function JobPostingForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const jobId = location.state?.jobId || null;

  const [formData, setFormData] = useState({
    jobTitle: '',
    location: '',
    category: '',
    jobType: '',
    description: '',
    requirements: '',
    salaryMin: '',
    salaryMax: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  // Pre-fill form when editing an existing job
  useEffect(() => {
    if (!jobId) return;

    const fetchJobDetails = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.JOBS.GET_JOB_BY_ID(jobId));
        if (response.status === 200 && response.data) {
          const job = response.data.job || response.data;
          setFormData({
            jobTitle: job.title || '',
            location: job.location || '',
            category: job.category || '',
            jobType: job.type || '',
            description: job.description || '',
            requirements: job.requirements || '',
            salaryMin: job.salaryMin ?? '',
            salaryMax: job.salaryMax ?? '',
          });
        }
      } catch (error) {
        console.error('Failed to fetch job details for editing:', error);
      }
    };

    fetchJobDetails();
  }, [jobId]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => {
      const updated = { ...prev };
      if (updated[field]) updated[field] = '';
      if ((field === 'salaryMin' || field === 'salaryMax') && updated.salary) {
        updated.salary = '';
      }
      return updated;
    });
  };

  // Form validation helper
  const validateForm = (data) => {
    const validationErrors = {};

    if (!data.jobTitle.trim()) {
      validationErrors.jobTitle = 'Job title is required';
    }

    if (!data.category) {
      validationErrors.category = 'Please select a category';
    }

    if (!data.jobType) {
      validationErrors.jobType = 'Please select a job type';
    }

    if (!data.description.trim()) {
      validationErrors.description = 'Job description is required';
    }

    if (!data.requirements.trim()) {
      validationErrors.requirements = 'Job requirements are required';
    }

    if (!data.salaryMin || !data.salaryMax) {
      validationErrors.salary = 'Both minimum and maximum salary are required';
    } else if (Number(data.salaryMin) < 0 || Number(data.salaryMax) < 0) {
      validationErrors.salary = 'Salary values cannot be negative';
    } else if (Number(data.salaryMin) >= Number(data.salaryMax)) {
      validationErrors.salary = 'Maximum salary must be greater than minimum salary';
    }

    return validationErrors;
  };

  const isFormValid = () => {
    const validationErrors = validateForm(formData);
    return Object.keys(validationErrors).length === 0;
  };


  useEffect(() => {
  const fetchJobDetails = async () => {
    if (jobId) {
      try {
        const response = await axiosInstance.get(
          API_PATHS.JOBS.GET_JOB_BY_ID(jobId)
        );
        const jobData = response.data;
        if (jobData) {
          setFormData({
            jobTitle: jobData.title,
            location: jobData.location,
            category: jobData.category,
            jobType: jobData.type,
            description: jobData.description,
            requirements: jobData.requirements,
            salaryMin: jobData.salaryMin,
            salaryMax: jobData.salaryMax,
          });
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
      }
    }
  };

  fetchJobDetails();

  return () => {
    
  }
}, []);


  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    const jobPayload = {
      title: formData.jobTitle.trim(),
      description: formData.description.trim(),
      requirements: formData.requirements.trim(),
      location: formData.location.trim(),
      category: formData.category,
      type: formData.jobType,
      salaryMin: Number(formData.salaryMin),
      salaryMax: Number(formData.salaryMax),
    };

    try {
      const response = jobId
        ? await axiosInstance.put(API_PATHS.JOBS.UPDATE_JOB(jobId), jobPayload)
        : await axiosInstance.post(API_PATHS.JOBS.POST_JOB, jobPayload);

      if (response.status === 200 || response.status === 201) {
        toast.success(
          jobId ? 'Job Updated Successfully!' : 'Job Posted Successfully!'
        );
        setFormData({
          jobTitle: '',
          location: '',
          category: '',
          jobType: '',
          description: '',
          requirements: '',
          salaryMin: '',
          salaryMax: '',
        });
        navigate('/employer-dashboard');
        return;
      }

      console.error('Unexpected response:', response);
      toast.error('Something went wrong. Please try again.');
    } catch (error) {
      if (error.response?.data?.message) {
        console.error('API Error:', error.response.data.message);
        toast.error(error.response.data.message);
      } else {
        console.error('Unexpected error:', error);
        toast.error('Failed to post/update job. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPreview) {
    return (
      <DashboardLayout activeMenu="post-job">
        <JobPostingPreview
          formData={formData}
          setIsPreview={setIsPreview}
          onPublish={handleSubmit}
          isSubmitting={isSubmitting}
          isEditing={Boolean(jobId)}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="post-job">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.7)]">
          <div className="relative overflow-hidden rounded-[15px] bg-[#091510]/95 p-6 backdrop-blur-xl sm:p-8">
            {/* Top Emerald-to-Gold Accent Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/70 to-[#FDE047]/55"
            />

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-emerald-500/15 pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                  {jobId ? 'Edit ' : 'Post a New '}
                  <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                    Job
                  </span>
                </h2>
                <p className="mt-1 text-sm text-emerald-100/60">
                  Fill out the form below to {jobId ? 'update' : 'create'} your job posting
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPreview(true)}
                disabled={!isFormValid()}
                className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border border-emerald-500/25 bg-white/[0.04] px-4 py-2 text-sm font-medium text-emerald-100 transition hover:border-[#34D399]/50 hover:bg-emerald-500/10 hover:text-[#34D399] disabled:cursor-not-allowed disabled:opacity-45 sm:self-auto"
              >
                <Eye className="h-4 w-4 text-[#34D399]" />
                <span>Preview</span>
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="mt-7 space-y-6">
              {/* Job Title */}
              <InputField
                label="Job Title"
                id="jobTitle"
                placeholder="e.g., Senior Frontend Developer"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                error={errors?.jobTitle}
                required
                icon={Briefcase}
              />

              {/* Location */}
              <InputField
                label="Location"
                id="location"
                placeholder="e.g., New York, NY (or Remote)"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                error={errors?.location}
                icon={MapPin}
              />

              {/* Category & Job Type */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <SelectField
                  label="Category"
                  id="category"
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  options={CATEGORIES}
                  placeholder="Select a category"
                  error={errors?.category}
                  required
                  icon={Users}
                />

                <SelectField
                  label="Job Type"
                  id="jobType"
                  value={formData.jobType}
                  onChange={(e) => handleInputChange('jobType', e.target.value)}
                  options={JOB_TYPES}
                  placeholder="Select job type"
                  error={errors?.jobType}
                  required
                  icon={Briefcase}
                />
              </div>

              {/* Description */}
              <TextareaField
                label="Job Description"
                id="description"
                placeholder="Describe the role and responsibilities..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                error={errors.description}
                helperText="Include key responsibilities, day-to-day tasks, and what makes this role exciting."
                required
              />

              {/* Requirements */}
              <TextareaField
                label="Requirements"
                id="requirements"
                placeholder="List key qualifications and skills..."
                value={formData.requirements}
                onChange={(e) => handleInputChange('requirements', e.target.value)}
                error={errors.requirements}
                helperText="Include required skills, experience level, education, and preferred qualifications."
                required
              />

              {/* Salary Range */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-emerald-50">
                  Salary Range <span className="text-red-400">*</span>
                </label>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                      <DollarSign
                        className={`h-4 w-4 ${
                          errors.salary ? 'text-red-400' : 'text-[#FACC15]/75'
                        }`}
                      />
                    </div>
                    <input
                      type="number"
                      min="0"
                      placeholder="Min (e.g., 60000)"
                      value={formData.salaryMin}
                      onChange={(e) =>
                        handleInputChange('salaryMin', e.target.value)
                      }
                      className={`w-full rounded-xl border bg-[#060F0B]/85 py-2.5 pl-10 pr-3.5 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition-all duration-200 focus:outline-none focus:ring-2 ${
                        errors.salary
                          ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
                          : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
                      }`}
                    />
                  </div>

                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                      <DollarSign
                        className={`h-4 w-4 ${
                          errors.salary ? 'text-red-400' : 'text-[#FACC15]/75'
                        }`}
                      />
                    </div>
                    <input
                      type="number"
                      min="0"
                      placeholder="Max (e.g., 95000)"
                      value={formData.salaryMax}
                      onChange={(e) =>
                        handleInputChange('salaryMax', e.target.value)
                      }
                      className={`w-full rounded-xl border bg-[#060F0B]/85 py-2.5 pl-10 pr-3.5 text-sm text-[#F2F6F3] placeholder:text-emerald-100/35 transition-all duration-200 focus:outline-none focus:ring-2 ${
                        errors.salary
                          ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/20'
                          : 'border-emerald-500/20 focus:border-[#34D399] focus:ring-[#10B981]/20'
                      }`}
                    />
                  </div>
                </div>

                {errors.salary && (
                  <div className="flex items-center gap-1.5 text-xs font-medium text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.salary}</span>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end border-t border-emerald-500/15 pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-6 py-3 text-sm font-semibold text-[#06130D] shadow-[0_8px_24px_rgba(16,185,129,0.3)] transition-all hover:shadow-[0_10px_30px_rgba(74,222,128,0.45)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {!isSubmitting && (
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  )}

                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#06130D] border-t-transparent" />
                      <span>{jobId ? 'Updating Job...' : 'Publishing Job...'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="relative h-4 w-4" strokeWidth={2.2} />
                      <span className="relative">
                        {jobId ? 'Update Job' : 'Publish Job'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default JobPostingForm;