import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Users, Building2, TrendingUp, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  const isAuthenticated = false; // Replace with actual authentication logic
  const user = { fullName: 'John Doe', role: 'employer' }; // Replace with actual user data

  const stats = [
    {
      icon: Users,
      value: '2.4M+',
      label: 'Active Users',
    },
    {
      icon: Building2,
      value: '50K+',
      label: 'Companies',
    },
    {
      icon: TrendingUp,
      value: '150K+',
      label: 'Jobs Posted',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#060F0B] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(52,211,153,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(52,211,153,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,#000_60%,transparent_100%)]"
      />

      {/* Ambient emerald & champagne gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#10B981]/15 via-[#34D399]/10 to-[#EAB308]/15 blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-5xl text-center"
      >
        {/* Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="mx-auto max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight text-[#F2F6F3] sm:text-6xl lg:text-7xl"
        >
          Find Your Dream Job or{' '}
          <span className="mt-1 block bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] bg-clip-text text-transparent">
            Perfect Hire
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-emerald-100/70 sm:text-lg"
        >
          Connect talented professionals with innovative companies. Your next career
          move or perfect candidate is just one click away.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {/* Primary CTA */}
          <motion.button
            type="button"
            onClick={() => navigate('/find-jobs')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-7 py-3.5 text-base font-semibold text-[#06130D] shadow-[0_8px_28px_rgba(16,185,129,0.32)] transition-shadow hover:shadow-[0_12px_36px_rgba(74,222,128,0.48)] sm:w-auto"
          >
            {/* Hover sheen sweep */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Search size={18} strokeWidth={2.3} className="relative" />
            <span className="relative">Find Jobs</span>
            <ArrowRight
              size={18}
              strokeWidth={2.3}
              className="relative transition-transform duration-200 group-hover:translate-x-1"
            />
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            type="button"
            onClick={() =>
              navigate(
                isAuthenticated && user.role === 'employer'
                  ? '/employer-dashboard'
                  : '/login'
              )
            }
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-[#091510]/80 px-7 py-3.5 text-base font-semibold text-[#F2F6F3] backdrop-blur-md transition-all hover:border-[#34D399]/60 hover:bg-emerald-500/10 hover:text-emerald-100 sm:w-auto"
          >
            <Briefcase
              size={18}
              className="text-[#34D399] transition-transform duration-200 group-hover:-rotate-6"
            />
            <span>Post a Job</span>
          </motion.button>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={itemVariants}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-3 sm:gap-6"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group relative rounded-2xl bg-gradient-to-b from-emerald-500/20 via-white/5 to-amber-400/15 p-[1px] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)]"
              >
                <div className="relative flex flex-col items-center rounded-[15px] bg-[#091510]/90 px-6 py-6 backdrop-blur-xl">
                  {/* Subtle top highlight */}
                  <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/50 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

                  <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/20 via-[#34D399]/10 to-[#EAB308]/20 text-[#34D399] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={22} strokeWidth={2} />
                  </div>

                  <div className="bg-gradient-to-r from-[#F2F6F3] via-[#D1FAE5] to-[#FDE047] bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                    {stat.value}
                  </div>

                  <div className="mt-1 text-sm font-medium text-emerald-100/60">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;