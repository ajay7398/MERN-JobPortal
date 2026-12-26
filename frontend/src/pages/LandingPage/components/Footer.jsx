import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Find Jobs', to: '/find-jobs' },
    { label: 'For Employers', to: '/login' },
    { label: 'Login', to: '/login' },
    { label: 'Sign Up', to: '/signup' },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#050C09] px-4 pb-10 pt-16 sm:px-6">
      {/* Top Emerald-to-Gold Gradient Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/40 to-transparent"
      />

      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#10B981]/12 via-[#34D399]/8 to-[#FACC15]/10 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Brand Logo (matches Header) */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group inline-flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-[#06130D] shadow-[0_4px_18px_rgba(16,185,129,0.3)] transition-transform duration-300 group-hover:rotate-3">
            <Briefcase size={20} strokeWidth={2.2} />
          </div>

          <span className="text-xl font-bold tracking-tight text-[#F2F6F3]">
            Job
            <span className="bg-gradient-to-r from-[#34D399] via-[#A3E635] to-[#FACC15] bg-clip-text text-transparent">
              Portal
            </span>
          </span>
        </Link>

        {/* Tagline */}
        <p className="mt-5 max-w-md text-sm leading-relaxed text-emerald-100/65 sm:text-base">
          Connecting talented professionals with innovative companies worldwide.
          <span className="block">Your career success is our mission.</span>
        </p>

        {/* Quick Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-emerald-100/60 transition-colors duration-200 hover:text-[#34D399]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Divider & Copyright */}
        <div className="mt-8 w-full max-w-md border-t border-emerald-500/15 pt-6">
          <p className="text-xs font-medium tracking-wide text-emerald-100/45 sm:text-sm">
            &copy; {currentYear} JobPortal. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;