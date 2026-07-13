import { useState } from 'react';
import { Menu, Sun, Moon, Bell, Search, LogOut, ChevronDown } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || '?';
}

function formatRole(role = '') {
  return role
    .split('_')
    .map((word) => word[0] + word.slice(1).toLowerCase())
    .join(' ');
}

export default function Navbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-neutral-200 bg-white/80 px-4 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/80 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="btn btn-ghost !p-2 lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden max-w-sm flex-1 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-neutral-400 sm:flex dark:border-neutral-800 dark:bg-neutral-800/60">
        <Search className="h-4 w-4" />
        <span className="text-sm">Search — coming soon</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          className="btn btn-ghost !p-2"
          aria-label="Notifications"
          title="Notifications — coming soon"
        >
          <Bell className="h-4.5 w-4.5" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="btn btn-ghost !p-2"
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        <div className="relative ml-1">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            aria-haspopup="true"
            aria-expanded={menuOpen}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-100 text-xs font-semibold text-secondary-700 dark:bg-secondary-900/50 dark:text-secondary-200">
              {getInitials(user?.name)}
            </div>
            <ChevronDown className="hidden h-4 w-4 text-neutral-400 sm:block" />
          </button>

          {menuOpen ? (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="card absolute right-0 z-20 mt-2 w-56 overflow-hidden p-1.5">
                <div className="px-2.5 py-2">
                  <p className="truncate text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                    {user?.name}
                  </p>
                  <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">{user?.email}</p>
                  <span className="mt-1.5 inline-block rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                    {formatRole(user?.role)}
                  </span>
                </div>
                <div className="my-1 border-t border-neutral-100 dark:border-neutral-800" />
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
