import React from 'react';
import { motion } from 'framer-motion';
import { jobSeekerFeatures, employerFeatures } from '../../../utils/data';

function Features() {

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18 },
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

      {/* Ambient corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#10B981]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#FACC15]/10 blur-3xl"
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
            Everything You Need to{' '}
            <span className="mt-1 block bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] bg-clip-text text-transparent">
              Succeed
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-100/70 sm:text-lg">
            Whether you&apos;re looking for your next opportunity or the perfect
            candidate, we have the tools and features to make it happen.
          </p>
        </motion.div>

        {/* Two-Column Feature Tracks */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Column 1: For Job Seekers (Emerald Jade Track) */}
          <div className="rounded-3xl bg-gradient-to-b from-[#10B981]/20 via-white/5 to-transparent p-[1px]">
            <div className="h-full rounded-[23px] bg-[#091510]/85 p-6 backdrop-blur-xl sm:p-8">
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                  For Job Seekers
                </h3>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#10B981] to-[#4ADE80]" />
              </div>

              <motion.div
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="space-y-4"
              >
                {jobSeekerFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      variants={cardVariants}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="group flex items-start gap-4 rounded-2xl border border-emerald-500/10 bg-white/[0.02] p-4 transition-colors duration-200 hover:border-[#34D399]/35 hover:bg-emerald-500/[0.05] sm:p-5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#34D399]/25 bg-gradient-to-br from-[#10B981]/20 to-[#34D399]/5 text-[#34D399] shadow-[0_4px_16px_rgba(16,185,129,0.12)] transition-transform duration-300 group-hover:scale-105">
                        <Icon size={21} strokeWidth={2} />
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-[#F2F6F3] transition-colors group-hover:text-emerald-200">
                          {feature.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/65">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Column 2: For Employers (Champagne Gold Track) */}
          <div className="rounded-3xl bg-gradient-to-b from-[#FACC15]/20 via-white/5 to-transparent p-[1px]">
            <div className="h-full rounded-[23px] bg-[#091510]/85 p-6 backdrop-blur-xl sm:p-8">
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold tracking-tight text-[#F2F6F3]">
                  For Employers
                </h3>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FACC15]" />
              </div>

              <motion.div
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="space-y-4"
              >
                {employerFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      variants={cardVariants}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="group flex items-start gap-4 rounded-2xl border border-amber-400/10 bg-white/[0.02] p-4 transition-colors duration-200 hover:border-[#FACC15]/35 hover:bg-amber-400/[0.05] sm:p-5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FACC15]/25 bg-gradient-to-br from-[#FACC15]/20 to-[#EAB308]/5 text-[#FACC15] shadow-[0_4px_16px_rgba(250,204,21,0.12)] transition-transform duration-300 group-hover:scale-105">
                        <Icon size={21} strokeWidth={2} />
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-[#F2F6F3] transition-colors group-hover:text-amber-200">
                          {feature.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/65">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;