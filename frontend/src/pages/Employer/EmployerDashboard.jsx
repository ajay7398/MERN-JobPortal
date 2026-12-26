import { useEffect, useState } from 'react';
import {
  Plus,
  Briefcase,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Building2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import JobDashboardCard from '../../components/cards/JobDashboardCard';
import ApplicantDashboardCard from '../../components/cards/ApplicantDashboardCard';
import moment from 'moment';


const Card = ({ title, subtitle, headerAction, className = '', children }) => {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-b from-[#10B981]/25 via-white/10 to-[#FACC15]/15 p-[1px] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] ${className}`}
    >
      <div className="h-full rounded-[15px] bg-[#091510]/90 backdrop-blur-xl">
        {(title || headerAction) && (
          <div className="flex items-center justify-between gap-4 border-b border-emerald-500/15 px-6 py-4">
            <div>
              {title && (
                <h3 className="text-lg font-semibold tracking-tight text-[#F2F6F3]">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="mt-0.5 text-xs text-emerald-100/60 sm:text-sm">
                  {subtitle}
                </p>
              )}
            </div>
            {headerAction}
          </div>
        )}

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  color = 'blue',
}) => {
  const colorVariants = {
    blue: {
      iconBox:
        'border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/25 to-[#34D399]/5 text-[#34D399]',
      badge: 'border-[#34D399]/30 bg-[#10B981]/15 text-[#34D399]',
      bar: 'from-[#10B981] to-[#34D399]',
    },
    green: {
      iconBox:
        'border-[#4ADE80]/30 bg-gradient-to-br from-[#22C55E]/25 to-[#84CC16]/5 text-[#4ADE80]',
      badge: 'border-[#4ADE80]/30 bg-[#22C55E]/15 text-[#4ADE80]',
      bar: 'from-[#22C55E] to-[#A3E635]',
    },
    purple: {
      iconBox:
        'border-[#FACC15]/30 bg-gradient-to-br from-[#EAB308]/25 to-[#FACC15]/5 text-[#FACC15]',
      badge: 'border-[#FACC15]/30 bg-[#EAB308]/15 text-[#FACC15]',
      bar: 'from-[#F59E0B] to-[#FDE047]',
    },
    orange: {
      iconBox:
        'border-[#A3E635]/30 bg-gradient-to-br from-[#84CC16]/25 to-[#EAB308]/5 text-[#A3E635]',
      badge: 'border-[#A3E635]/30 bg-[#84CC16]/15 text-[#A3E635]',
      bar: 'from-[#84CC16] to-[#FACC15]',
    },
  };

  const theme = colorVariants[color] || colorVariants.blue;

  return (
    <Card className="group transition-transform duration-200 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-100/65">{title}</p>
          <p className="mt-2 bg-gradient-to-r from-[#F2F6F3] via-[#D1FAE5] to-[#FDE047] bg-clip-text text-3xl font-bold tracking-tight text-transparent">
            {value}
          </p>

          {trend && (
            <div
              className={`mt-3 inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-semibold ${theme.badge}`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+{trendValue}</span>
            </div>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${theme.iconBox}`}
        >
          {Icon && <Icon className="h-6 w-6" strokeWidth={2} />}
        </div>
      </div>

      {/* Subtle Bottom Accent Hairline */}
      <div
        className={`mt-5 h-0.5 w-12 rounded-full bg-gradient-to-r ${theme.bar} opacity-60 transition-all duration-300 group-hover:w-full group-hover:opacity-100`}
      />
    </Card>
  );
};

const EmployerDashboard = () => {
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getDashboardOverView = async () => {
    try {

      setIsLoading(true);
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.OVERVIEW);
      if (response.status === 200 && response.data) {
        const payload = response?.data;
        setDashboardData(payload);

      }
    } catch (error) {
      // Keeps dummy data visible while backend endpoint is not yet connected
      console.error('Failed to fetch dashboard overview:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDashboardOverView();
  }, []);


  return (
    <DashboardLayout activeMenu="employer-dashboard">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Top Action Bar */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                Dashboard{' '}
                <span className="bg-gradient-to-r from-[#34D399] to-[#FACC15] bg-clip-text text-transparent">
                  Overview
                </span>
              </h2>
              <p className="mt-1 text-sm text-emerald-100/60">
                Track active listings, applicants, and hiring momentum.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/post-job')}
              className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-5 py-2.5 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.28)] transition-all hover:shadow-[0_8px_28px_rgba(74,222,128,0.45)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Plus className="relative h-4 w-4" strokeWidth={2.5} />
              <span className="relative">Post New Job</span>
            </button>
          </div>

          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Active Jobs"
              value={dashboardData?.counts?.totalActiveJobs || 0}
              icon={Briefcase}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.activeJobs || 0}%`}
              color="blue"
            />
            <StatCard
              title="Total Applicants"
              value={dashboardData?.counts?.totalApplications || 0}
              icon={Users}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.totalApplicants || 0}%`}
              color="green"
            />
            <StatCard
              title="Hired"
              value={dashboardData?.counts?.totalHired || 0}
              icon={CheckCircle2}
              trend={true}
              trendValue={`${dashboardData?.counts?.trends?.totalHired || 0}%`}
              color="purple"
            />
          </div>


          {/* Recent Activity */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card
              title="Recent Job Posts"
              subtitle="Your latest job postings"
              headerAction={
                <button
                  type="button"
                  onClick={() => navigate('/manage-jobs')}
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-[#34D399] transition-colors hover:border-[#34D399]/50 hover:bg-emerald-500/10 sm:text-sm"
                >
                  <span>View all</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              }
            >
              {dashboardData?.data?.recentJobs?.length > 0 ? (
                <div className="space-y-3">
                  {dashboardData.data.recentJobs.slice(0, 3).map((job, index) => (
                    <JobDashboardCard key={job._id || index} job={job} />
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-sm text-emerald-100/55">
                  No job posts yet. Click &ldquo;Post New Job&rdquo; to create your first listing.
                </div>
              )}
            </Card>

            <Card
              title="Recent Applications"
              subtitle="Latest candidate applications"
              headerAction={
                <button
                  type="button"
                  onClick={() => navigate('/manage-jobs')}
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/20 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors hover:border-[#FACC15]/50 hover:bg-amber-400/10 sm:text-sm"
                >
                  <span>View all</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              }
            >
              {(dashboardData?.data?.recentApplications?.length || 0) > 0 ? (
                <div className="space-y-3">
                  {dashboardData.data.recentApplications
                    .slice(0, 3)
                    .map((data, index) => (
                      <ApplicantDashboardCard
                        key={data._id || index}
                        applicant={data?.applicant || ''}
                        position={data?.job?.title || 'Role'}
                        time={moment(data?.updatedAt).fromNow()}
                      />
                    ))}
                </div>
              ) : (
                <div className="py-8 text-center text-sm text-emerald-100/55">
                  No applications received yet.
                </div>
              )}
            </Card>
          </div>

       
          {/* Quick Actions */}
          <Card
            title="Quick Actions"
            subtitle="Common tasks to get you started"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  title: 'Post New Job',
                  icon: Plus,
                  color:
                    'border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/25 to-[#34D399]/5 text-[#34D399]',
                  hoverBorder: 'hover:border-[#34D399]/45',
                  path: '/post-job',
                },
                {
                  title: 'Review Applications',
                  icon: Users,
                  color:
                    'border-[#4ADE80]/30 bg-gradient-to-br from-[#22C55E]/25 to-[#84CC16]/5 text-[#4ADE80]',
                  hoverBorder: 'hover:border-[#4ADE80]/45',
                  path: '/manage-jobs',
                },
                {
                  title: 'Company Settings',
                  icon: Building2,
                  color:
                    'border-[#FACC15]/30 bg-gradient-to-br from-[#EAB308]/25 to-[#FACC15]/5 text-[#FACC15]',
                  hoverBorder: 'hover:border-[#FACC15]/45',
                  path: '/company-profile',
                },
              ].map((action, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => navigate(action.path)}
                  className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-emerald-500/15 bg-white/[0.02] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500/[0.05] ${action.hoverBorder}`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${action.color}`}
                    >
                      <action.icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <span className="truncate text-sm font-semibold text-[#F2F6F3] transition-colors group-hover:text-white sm:text-base">
                      {action.title}
                    </span>
                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-emerald-100/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#34D399]" />
                </button>
              ))}
            </div>
          </Card>

        </div>
      )}
    </DashboardLayout>
  );
};

export default EmployerDashboard;