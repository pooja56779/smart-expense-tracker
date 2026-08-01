import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  ChevronDown,
  LayoutDashboard,
  ListChecks,
  Menu,
  PlusCircle,
  ReceiptText,
  Search,
  Settings,
  Sparkles,
  Tags,
  X
} from 'lucide-react';
import { toastService } from '../services/toast.service';

type NavItem = {
  label: string;
  icon: typeof LayoutDashboard;
  path?: string;
  sectionId?: string;
  action?: 'toast';
};

type HeaderMenu = 'notifications' | 'profile' | null;

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Add Expense', icon: PlusCircle, path: '/expenses?create=1' },
  { label: 'All Expenses', icon: ListChecks, path: '/expenses' },
  { label: 'Categories', icon: Tags, sectionId: 'categories' },
  { label: 'Analytics', icon: BarChart3, sectionId: 'analytics' },
  { label: 'Reports', icon: ReceiptText, sectionId: 'reports' },
  { label: 'Settings', icon: Settings, action: 'toast' }
];

const shellVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' }
  }
};

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [headerMenu, setHeaderMenu] = useState<HeaderMenu>(null);
  const [searchValue, setSearchValue] = useState('');
  const notificationMenuRef = useRef<HTMLDivElement | null>(null);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q') ?? '';

    if (location.pathname === '/expenses' || query) {
      setSearchValue(query);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedNotificationMenu = notificationMenuRef.current?.contains(target) ?? false;
      const clickedProfileMenu = profileMenuRef.current?.contains(target) ?? false;

      if (!clickedNotificationMenu && !clickedProfileMenu) {
        setHeaderMenu(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHeaderMenu(null);
      }
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNav = (item: NavItem) => {
    setSidebarOpen(false);

    if (item.action === 'toast') {
      toastService.show('Settings panel coming soon', 'info');
      return;
    }

    if (item.path) {
      navigate(item.path);
      return;
    }

    if (item.sectionId) {
      setActiveSection(item.sectionId);

      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById(item.sectionId ?? '')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        return;
      }

      document.getElementById(item.sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchValue.trim();
    navigate(query ? `/expenses?q=${encodeURIComponent(query)}` : '/expenses');
    setHeaderMenu(null);
  };

  const handleNotificationClick = (action: 'view-expenses' | 'summary' | 'reminder') => {
    setHeaderMenu(null);

    if (action === 'view-expenses') {
      navigate('/expenses');
      return;
    }

    if (action === 'summary') {
      toastService.show('You have spending activity ready in the dashboard.', 'info');
      return;
    }

    toastService.show('Reminder: review your latest expense entries.', 'info');
  };

  const handleProfileAction = (action: 'profile' | 'settings' | 'signout') => {
    setHeaderMenu(null);

    if (action === 'profile') {
      toastService.show('Profile view is coming next. Your current profile is Aarav.', 'info');
      return;
    }

    if (action === 'settings') {
      toastService.show('Settings panel coming soon', 'info');
      return;
    }

    toastService.show('Sign out is not wired yet in this demo.', 'info');
  };

  const isActive = (item: NavItem) => {
    if (item.path) {
      return location.pathname === item.path || (item.path === '/expenses' && location.pathname.startsWith('/expenses'));
    }

    return location.pathname === '/' && activeSection === item.sectionId;
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <motion.aside
        initial={{ x: -16, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className={[
          'fixed left-0 top-0 z-40 h-screen w-[280px] bg-gradient-to-b from-[#4C1D95] to-[#6D28D9] text-white shadow-[0_24px_60px_rgba(76,29,149,0.35)]',
          'border-r border-white/10 backdrop-blur-xl',
          'transform transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        ].join(' ')}
      >
        <div className="flex h-full flex-col px-5 py-5">
          <div className="mb-8 flex items-center justify-between gap-4 lg:justify-start">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/70">Enterprise SaaS</p>
                <h1 className="text-xl font-semibold tracking-tight">Expense Tracker</h1>
              </div>
            </div>
            <button
              type="button"
              className="rounded-2xl border border-white/20 bg-white/10 p-2 text-white lg:hidden"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item)}
                  className={[
                    'group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold text-white/80 transition-all duration-200',
                    'hover:-translate-y-0.5 hover:bg-white/10 hover:text-white',
                    isActive(item) ? 'bg-white/20 text-white shadow-[0_12px_30px_rgba(255,255,255,0.12)]' : 'bg-transparent'
                  ].join(' ')}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition group-hover:bg-white/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <motion.div
            variants={shellVariants}
            initial="hidden"
            animate="visible"
            className="rounded-[20px] border border-white/20 bg-white/10 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl"
          >
            <p className="text-sm font-medium text-white/70">Total Balance</p>
            <div className="mt-2 text-2xl font-bold tracking-tight">₹15,200.00</div>
            <div className="mt-4 flex h-10 items-end gap-1.5">
              {[18, 28, 22, 34, 26, 42, 30].map((height, index) => (
                <span
                  key={height}
                  className="w-full rounded-full bg-gradient-to-t from-white/40 to-white"
                  style={{ height: `${height}px`, opacity: 0.42 + index * 0.06 }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-white/80">
              <span>This Month</span>
              <span className="font-semibold text-emerald-300">+12% from last month</span>
            </div>
          </motion.div>
        </div>
      </motion.aside>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar backdrop"
        />
      )}

      <div className="min-h-screen lg:pl-[280px]">
        <motion.header
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="fixed left-0 right-0 top-0 z-30 h-[70px] border-b border-white/20 bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] shadow-[0_14px_30px_rgba(91,33,182,0.28)] backdrop-blur-xl lg:left-[280px]"
        >
          <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg lg:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>

              <form onSubmit={handleSearchSubmit} className="hidden min-w-[280px] items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-white/70 shadow-inner backdrop-blur-md sm:flex">
                <Search className="h-4 w-4 shrink-0" />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search expenses..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-white/60"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25"
                >
                  Search
                </button>
              </form>
            </div>

            <div className="flex items-center gap-3 text-white">
              <div ref={notificationMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setHeaderMenu((current) => (current === 'notifications' ? null : 'notifications'))}
                  className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg transition hover:-translate-y-0.5 hover:bg-white/20"
                  aria-expanded={headerMenu === 'notifications'}
                  aria-haspopup="menu"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-400 ring-2 ring-[#6D28D9]" />
                </button>

                {headerMenu === 'notifications' ? (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[320px] overflow-hidden rounded-[20px] border border-slate-200 bg-white text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="text-sm font-semibold">Notifications</p>
                      <p className="text-xs text-slate-500">Recent activity and reminders</p>
                    </div>
                    <div className="space-y-1 p-2">
                      <button
                        type="button"
                        onClick={() => handleNotificationClick('summary')}
                        className="w-full rounded-2xl px-3 py-3 text-left transition hover:bg-slate-50"
                      >
                        <div className="text-sm font-semibold text-slate-900">Spending summary is ready</div>
                        <div className="mt-1 text-xs text-slate-500">Your dashboard has the latest totals.</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNotificationClick('reminder')}
                        className="w-full rounded-2xl px-3 py-3 text-left transition hover:bg-slate-50"
                      >
                        <div className="text-sm font-semibold text-slate-900">Reminder to review expenses</div>
                        <div className="mt-1 text-xs text-slate-500">Check today’s entries before closing out.</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNotificationClick('view-expenses')}
                        className="w-full rounded-2xl px-3 py-3 text-left transition hover:bg-slate-50"
                      >
                        <div className="text-sm font-semibold text-slate-900">Open All Expenses</div>
                        <div className="mt-1 text-xs text-slate-500">Jump straight to the management view.</div>
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg transition hover:-translate-y-0.5 hover:bg-white/20"
                aria-label="Settings"
                onClick={() => toastService.show('Settings panel coming soon', 'info')}
              >
                <Settings className="h-5 w-5" />
              </button>

              <div ref={profileMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setHeaderMenu((current) => (current === 'profile' ? null : 'profile'))}
                  className="flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-3 py-2 pr-4 shadow-lg transition hover:-translate-y-0.5 hover:bg-white/20"
                  aria-expanded={headerMenu === 'profile'}
                  aria-haspopup="menu"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-[#5B21B6]">
                    AT
                  </span>
                  <span className="hidden text-sm font-medium sm:block">Aarav</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {headerMenu === 'profile' ? (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[240px] overflow-hidden rounded-[20px] border border-slate-200 bg-white text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="text-sm font-semibold">Aarav</p>
                      <p className="text-xs text-slate-500">aarav@example.com</p>
                    </div>
                    <div className="space-y-1 p-2">
                      <button
                        type="button"
                        onClick={() => handleProfileAction('profile')}
                        className="w-full rounded-2xl px-3 py-3 text-left text-sm font-medium transition hover:bg-slate-50"
                      >
                        View profile
                      </button>
                      <button
                        type="button"
                        onClick={() => handleProfileAction('settings')}
                        className="w-full rounded-2xl px-3 py-3 text-left text-sm font-medium transition hover:bg-slate-50"
                      >
                        Settings
                      </button>
                      <button
                        type="button"
                        onClick={() => handleProfileAction('signout')}
                        className="w-full rounded-2xl px-3 py-3 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </motion.header>

        <main className="min-h-screen px-4 pb-6 pt-[86px] sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
