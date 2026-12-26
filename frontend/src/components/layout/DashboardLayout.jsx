import { useState, useEffect } from 'react';
import { Briefcase, Building2, LogOut, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { NAVIGATION_MENU } from '../../utils/data';
import ProfileDropdown from './ProfileDropdown';

const NavigationItem = ({ item, isActive, onClick, isCollapsed }) => {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={() => onClick(item.id)}
      title={isCollapsed ? item.name : undefined}
      className={`group relative flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
        isCollapsed ? 'justify-center px-2' : ''
      } ${
        isActive
          ? 'border-[#34D399]/35 bg-gradient-to-r from-[#10B981]/20 via-[#34D399]/10 to-[#EAB308]/10 text-[#F2F6F3] shadow-[0_4px_20px_rgba(16,185,129,0.12)]'
          : 'border-transparent text-emerald-100/65 hover:border-emerald-500/15 hover:bg-white/[0.04] hover:text-[#F2F6F3]'
      }`}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-[#34D399] to-[#FACC15]" />
      )}

      <Icon
        className={`h-5 w-5 shrink-0 transition-colors ${
          isActive
            ? 'text-[#34D399]'
            : 'text-emerald-200/45 group-hover:text-[#34D399]'
        }`}
      />

      {!isCollapsed && <span className="truncate">{item.name}</span>}
    </button>
  );
};

const DashboardLayout = ({ activeMenu, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState(activeMenu || 'dashboard');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Keep active menu synced with route/prop changes
  useEffect(() => {
    if (activeMenu) {
      setActiveNavItem(activeMenu);
    }
  }, [activeMenu]);

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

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

  const handleNavigation = (itemId) => {
    setActiveNavItem(itemId);
    navigate(`/${itemId}`);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const sidebarCollapsed = !isMobile && false;

  return (
    <div className="flex min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-emerald-500/15 bg-[#091510]/95 backdrop-blur-xl transition-transform duration-300 ${
          isMobile
            ? sidebarOpen
              ? 'translate-x-0'
              : '-translate-x-full'
            : 'translate-x-0'
        } ${sidebarCollapsed ? 'w-16' : 'w-64'}`}
      >
        {/* Top subtle emerald-to-gold edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#34D399]/60 via-[#FACC15]/40 to-transparent"
        />

        {/* Company Logo */}
        <div className="flex h-16 items-center border-b border-emerald-500/15 px-5">
          {!sidebarCollapsed ? (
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
          ) : (
            <Link
              to="/"
              className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] to-[#EAB308] text-[#06130D]"
            >
              <Building2 className="h-5 w-5" />
            </Link>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
          {NAVIGATION_MENU.map((item) => (
            <NavigationItem
              key={item.id}
              item={item}
              isActive={activeNavItem === item.id}
              onClick={handleNavigation}
              isCollapsed={sidebarCollapsed}
            />
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-emerald-500/15 p-3">
          <button
            type="button"
            onClick={logout}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3.5 py-2.5 text-sm font-medium text-emerald-100/70 transition-all duration-200 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 ${
              sidebarCollapsed ? 'justify-center px-2' : ''
            }`}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div
        className={`flex min-w-0 flex-1 flex-col transition-all duration-300 ${
          isMobile ? 'ml-0' : sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}
      >
        {/* Top navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-emerald-500/15 bg-[#091510]/85 px-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3.5">
            {isMobile && (
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Toggle sidebar"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-emerald-500/20 bg-white/[0.04] text-emerald-100 transition hover:border-[#34D399]/50 hover:text-[#34D399]"
              >
                {sidebarOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            )}

            <div>
              <h1 className="text-base font-bold tracking-tight text-[#F2F6F3] sm:text-lg">
                Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!
              </h1>
              <p className="hidden text-xs text-emerald-100/60 sm:block">
                Here&apos;s what&apos;s happening with your jobs today.
              </p>
            </div>
          </div>

          {/* Profile dropdown */}
          <ProfileDropdown
            isOpen={profileDropdownOpen}
            onToggle={(e) => {
              e.stopPropagation();
              setProfileDropdownOpen((prev) => !prev);
            }}
            avatar={user?.avatar || ''}
            companyName={user?.name || 'User'}
            email={user?.email || ''}
            userRole={user?.role || 'employer'}
            onLogout={logout}
          />
        </header>

        {/* Main content area */}
        <main className="relative flex-1 bg-[#060F0B] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;