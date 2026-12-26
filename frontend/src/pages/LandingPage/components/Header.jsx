import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ArrowUpRight, Menu, X, Compass, Building2 } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const { user, isAuthenticated } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const employerPath =
    isAuthenticated && user?.role === 'employer' ? '/employer-dashboard' : '/login';

  const navLinks = [
    { label: 'Find Jobs', path: '/find-jobs', icon: Compass },
    { label: 'For Employers', path: employerPath, icon: Building2 },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6"
    >
      {/* Gradient Outer Frame */}
      <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-white/15 via-[#10B981]/45 to-[#EAB308]/30 p-[1px] shadow-[0_14px_40px_-10px_rgba(0,0,0,0.65),0_0_32px_-12px_rgba(16,185,129,0.28)]">
        <div className="relative overflow-hidden rounded-[15px] bg-[#091510]/95 backdrop-blur-xl">
          {/* Top Emerald-to-Gold Accent Hairline */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/75 to-[#FDE047]/60" />

          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            {/* Logo */}
            <motion.button
              type="button"
              onClick={() => handleNavigate('/')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex cursor-pointer items-center gap-3 focus:outline-none"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-[#06130D] shadow-[0_4px_18px_rgba(16,185,129,0.35)] transition-transform duration-300 group-hover:rotate-3">
                <Briefcase size={20} strokeWidth={2.2} />
              </div>

              <div className="flex flex-col text-left">
                <span className="text-lg font-bold tracking-tight text-[#F2F6F3]">
                  Job
                  <span className="bg-gradient-to-r from-[#34D399] via-[#A3E635] to-[#FACC15] bg-clip-text text-transparent">
                    Portal
                  </span>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-200/55">
                  Career Network
                </span>
              </div>
            </motion.button>

            {/* Navigation links (hidden on mobile) */}
            <nav className="hidden items-center gap-1 rounded-xl border border-emerald-500/15 bg-white/[0.03] p-1 md:flex">
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavigate(item.path)}
                    className={`relative flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-emerald-100'
                        : 'text-emerald-100/65 hover:text-[#F2F6F3]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavEmerald"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-lg border border-[#34D399]/40 bg-gradient-to-r from-[#10B981]/20 via-[#34D399]/15 to-[#EAB308]/15"
                      />
                    )}
                    <Icon
                      size={15}
                      className={`relative z-10 ${
                        isActive ? 'text-[#34D399]' : 'text-emerald-200/50'
                      }`}
                    />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Auth buttons (Desktop) */}
            <div className="hidden items-center gap-3 md:flex">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-white/[0.04] px-3 py-1.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#10B981] to-[#EAB308] text-xs font-bold text-[#06130D]">
                      {user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-emerald-50">
                      {user.fullName}
                    </span>
                  </div>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to={user.role === 'employer' ? '/employer-dashboard' : '/find-jobs'}
                      className="group inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-2 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.3)] transition-shadow hover:shadow-[0_8px_26px_rgba(74,222,128,0.45)]"
                    >
                      Dashboard
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.3}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </motion.div>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-xl px-4 py-2 text-sm font-medium text-emerald-100/75 transition-colors hover:bg-white/[0.06] hover:text-[#F2F6F3]"
                  >
                    Login
                  </Link>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/signup"
                      className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-5 py-2 text-sm font-semibold text-[#06130D] shadow-[0_6px_20px_rgba(16,185,129,0.32)] transition-shadow hover:shadow-[0_8px_28px_rgba(74,222,128,0.48)]"
                    >
                      {/* Sheen sweep on hover */}
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      <span className="relative">Sign Up</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.3}
                        className="relative transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </motion.div>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/20 bg-white/5 text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399] md:hidden"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile Dropdown Panel */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden border-t border-emerald-500/15 bg-[#091510] md:hidden"
              >
                <div className="flex flex-col gap-2 p-4">
                  {navLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleNavigate(item.path)}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          isActive
                            ? 'border-[#34D399]/40 bg-gradient-to-r from-[#10B981]/20 to-[#EAB308]/15 text-emerald-100'
                            : 'border-white/5 bg-white/[0.03] text-emerald-100/80 hover:border-[#34D399]/30'
                        }`}
                      >
                        <Icon size={16} className="text-[#34D399]" />
                        {item.label}
                      </button>
                    );
                  })}

                  <div className="mt-2 border-t border-emerald-500/15 pt-3">
                    {isAuthenticated ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleNavigate(
                            user.role === 'employer' ? '/employer-dashboard' : '/find-jobs'
                          )
                        }
                        className="flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-3 text-sm font-semibold text-[#06130D]"
                      >
                        <span>{user.fullName} — Dashboard</span>
                        <ArrowUpRight size={16} />
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleNavigate('/login')}
                          className="rounded-xl border border-emerald-500/20 bg-white/5 py-2.5 text-center text-sm font-medium text-emerald-100"
                        >
                          Login
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigate('/signup')}
                          className="rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] py-2.5 text-center text-sm font-semibold text-[#06130D]"
                        >
                          Sign Up
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}

export default Header;