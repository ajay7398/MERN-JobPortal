import { useState, useEffect } from 'react';
import { Briefcase, Bookmark } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ProfileDropdown from './ProfileDropdown';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (profileDropdownOpen) {
        setProfileDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [profileDropdownOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-500/15 bg-[#091510]/90 backdrop-blur-xl">
      {/* Subtle top emerald-to-gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/65 to-[#FACC15]/45"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] via-[#34D399] to-[#EAB308] text-[#06130D] shadow-[0_4px_16px_rgba(16,185,129,0.3)] transition-transform duration-300 group-hover:rotate-3">
              <Briefcase className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#F2F6F3]">
              Job
              <span className="bg-gradient-to-r from-[#34D399] via-[#A3E635] to-[#FACC15] bg-clip-text text-transparent">
                Portal
              </span>
            </span>
          </Link>

          {/* Right Controls / Auth */}
          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={() => navigate('/saved-jobs')}
                title="Saved Jobs"
                aria-label="Saved Jobs"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/20 bg-white/[0.03] text-emerald-100/80 transition hover:border-[#FACC15]/50 hover:bg-amber-400/10 hover:text-[#FACC15]"
              >
                <Bookmark className="h-4 w-4" />
              </button>
            )}

            {isAuthenticated ? (
              <ProfileDropdown
                isOpen={profileDropdownOpen}
                onToggle={(e) => {
                  e.stopPropagation();
                  setProfileDropdownOpen((prev) => !prev);
                }}
                avatar={user?.avatar || ''}
                companyName={user?.name || 'User'}
                email={user?.email || ''}
                userRole={user?.role || 'jobseeker'}
                onLogout={logout}
              />
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-medium text-emerald-100/80 transition hover:bg-white/[0.06] hover:text-[#F2F6F3]"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl bg-gradient-to-r from-[#10B981] via-[#4ADE80] to-[#FACC15] px-4 py-2 text-sm font-semibold text-[#06130D] shadow-[0_4px_16px_rgba(16,185,129,0.28)] transition hover:shadow-[0_6px_22px_rgba(74,222,128,0.45)]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;