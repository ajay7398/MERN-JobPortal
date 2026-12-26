import React from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Target, TrendingUp, ArrowUpRight } from 'lucide-react';

function Analytics() {
  const metrics = [
    {
      icon: Users,
      growth: '+15%',
      value: '2.4M+',
      label: 'Active Users',
      iconStyle:
        'border-[#34D399]/30 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399]',
      barGradient: 'from-[#10B981] to-[#34D399]',
    },
    {
      icon: Briefcase,
      growth: '+22%',
      value: '150K+',
      label: 'Jobs Posted',
      iconStyle:
        'border-[#4ADE80]/30 bg-gradient-to-br from-[#22C55E]/20 to-[#84CC16]/5 text-[#4ADE80]',
      barGradient: 'from-[#22C55E] to-[#A3E635]',
    },
    {
      icon: Target,
      growth: '+18%',
      value: '89K+',
      label: 'Successful Hires',
      iconStyle:
        'border-[#A3E635]/30 bg-gradient-to-br from-[#84CC16]/20 to-[#EAB308]/5 text-[#A3E635]',
      barGradient: 'from-[#84CC16] to-[#FACC15]',
    },
    {
      icon: TrendingUp,
      growth: '+8%',
      value: '94%',
      label: 'Match Rate',
      iconStyle:
        'border-[#FACC15]/30 bg-gradient-to-br from-[#EAB308]/20 to-[#FACC15]/5 text-[#FACC15]',
      barGradient: 'from-[#F59E0B] to-[#FDE047]',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#060F0B] px-4 py-20 sm:px-6 sm:py-28">
      {/* Subtle section divider hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent"
      />

      {/* Ambient central glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#10B981]/10 via-[#34D399]/5 to-[#FACC15]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#F2F6F3] sm:text-5xl">
            Platform{' '}
            <span className="bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] bg-clip-text text-transparent">
              Analytics
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-emerald-100/70 sm:text-lg">
            Real-time insights and data-driven results that showcase the power of
            our platform in connecting talent with opportunities.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group relative rounded-2xl bg-gradient-to-b from-emerald-500/20 via-white/5 to-amber-400/15 p-[1px] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)]"
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#091510]/90 p-6 backdrop-blur-xl">
                  {/* Top Row: Icon + Growth Badge */}
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${item.iconStyle}`}
                    >
                      <Icon size={22} strokeWidth={2} />
                    </div>

                    <span className="inline-flex items-center gap-0.5 rounded-lg border border-[#34D399]/25 bg-[#10B981]/10 px-2.5 py-1 text-xs font-semibold text-[#34D399]">
                      {item.growth}
                      <ArrowUpRight size={13} strokeWidth={2.5} />
                    </span>
                  </div>

                  {/* Bottom Row: Value + Label */}
                  <div className="mt-7">
                    <div className="bg-gradient-to-r from-[#F2F6F3] via-[#D1FAE5] to-[#FDE047] bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                      {item.value}
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-emerald-100/65">
                      {item.label}
                    </p>
                  </div>

                  {/* Subtle Bottom Accent Bar */}
                  <div
                    className={`mt-5 h-0.5 w-10 rounded-full bg-gradient-to-r ${item.barGradient} opacity-50 transition-all duration-300 group-hover:w-full group-hover:opacity-100`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Analytics;