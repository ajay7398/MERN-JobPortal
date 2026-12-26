import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, User, Building2, LogOut,Grid } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = ({
  isOpen,
  onToggle,
  avatar,
  companyName = '',
  email = '',
  userRole = 'employer',
  onLogout,
}) => {
  const navigate = useNavigate();
  const initial = (companyName || 'U').trim().charAt(0).toUpperCase();
  const isJobSeeker = userRole === 'jobseeker';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-white/[0.03] px-2.5 py-1.5 transition-all duration-200 hover:border-[#34D399]/45 hover:bg-emerald-500/[0.06] focus:outline-none"
      >
        {avatar ? (
          <img
            src={avatar}
            alt={companyName || 'Avatar'}
            className="h-8 w-8 rounded-lg border border-[#34D399]/40 object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-xs font-bold text-[#06130D] shadow-[0_2px_10px_rgba(16,185,129,0.25)]">
            <span>{initial}</span>
          </div>
        )}

        <div className="hidden text-left sm:block">
          <p className="max-w-[140px] truncate text-sm font-semibold leading-tight text-[#F2F6F3]">
            {companyName || 'Account'}
          </p>
          <p
            className={`text-[11px] font-medium capitalize ${
              isJobSeeker ? 'text-[#34D399]' : 'text-[#FACC15]'
            }`}
          >
            {isJobSeeker ? 'Job Seeker' : 'Employer'}
          </p>
        </div>

        <ChevronDown
          className={`h-4 w-4 text-emerald-100/60 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#34D399]' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 z-50 mt-2.5 w-60 rounded-2xl bg-gradient-to-b from-[#10B981]/30 via-white/10 to-[#FACC15]/20 p-[1px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)]"
          >
            <div className="overflow-hidden rounded-[15px] bg-[#091510]/95 backdrop-blur-xl">
              {/* User Info Header */}
              <div className="border-b border-emerald-500/15 px-4 py-3">
                <p className="truncate text-sm font-semibold text-[#F2F6F3]">
                  {companyName || 'Account'}
                </p>
                {email && (
                  <p className="mt-0.5 truncate text-xs text-emerald-100/55">
                    {email}
                  </p>
                )}
              </div>

              {/* Menu Links */}
              <div className="p-1.5">
                <button
                  type="button"
                  onClick={() =>
                    navigate(isJobSeeker ? '/profile' : '/company-profile')
                  }
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-emerald-100/80 transition-colors hover:bg-emerald-500/10 hover:text-[#34D399]"
                >
                  {isJobSeeker ? (
                    <User className="h-4 w-4 text-[#34D399]" />
                  ) : (
                    <Building2 className="h-4 w-4 text-[#FACC15]" />
                  )}
                  <span>View Profile</span>
                </button>
              </div>

              {isJobSeeker &&   <div className="p-1.5">
                <button
                  type="button"
                  onClick={() =>
                    navigate(isJobSeeker && '/user/application-status')
                  }
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-emerald-100/80 transition-colors hover:bg-emerald-500/10 hover:text-[#34D399]"
                >
                    <Grid className="h-4 w-4 text-[#FACC15]" />
                  <span>My Applications</span>
                </button>
              </div>}

              {/* Sign Out */}
              <div className="border-t border-emerald-500/15 p-1.5">
                <button
                  type="button"
                  onClick={onLogout}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;