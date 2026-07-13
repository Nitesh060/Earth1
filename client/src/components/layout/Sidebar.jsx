import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Sprout,
  Landmark,
  ShieldCheck,
  MessagesSquare,
  Camera,
  BarChart3,
  X,
} from 'lucide-react';
import BhumiMark from '@/components/common/BhumiMark';
import { APP_NAME } from '@/utils/constants';

// Future-module links are declared now so the shell never needs to change
// shape again — each is disabled until its module ships.
const NAV_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, disabled: false },
  { label: 'Farmers & Farms', to: '/farmers', icon: Sprout, disabled: false },
  { label: 'Loan Book', to: '/loans', icon: Landmark, disabled: true },
  { label: 'Underwriting (BCIS)', to: '/underwriting', icon: ShieldCheck, disabled: true },
  { label: 'Farmer Copilot', to: '/copilot', icon: MessagesSquare, disabled: true },
  { label: 'Photo Diagnosis', to: '/diagnosis', icon: Camera, disabled: true },
  { label: 'Analytics', to: '/analytics', icon: BarChart3, disabled: true },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile scrim */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-neutral-900/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-neutral-200 bg-white transition-transform duration-200 dark:border-neutral-800 dark:bg-neutral-900 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-2 px-5">
          <div className="flex items-center gap-2.5">
            <BhumiMark />
            <div className="leading-tight">
              <p className="font-[var(--font-display)] text-[15px] font-bold text-neutral-900 dark:text-neutral-50">
                {APP_NAME}
              </p>
              <p className="text-[11px] font-medium text-neutral-400">Rural Intelligence</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost !p-1.5 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {NAV_ITEMS.map(({ label, to, icon: Icon, disabled }) =>
            disabled ? (
              <span
                key={label}
                className="nav-link cursor-not-allowed justify-between opacity-50"
                title="Ships in a future module"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-400 dark:bg-neutral-800">
                  Soon
                </span>
              </span>
            ) : (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            )
          )}
        </nav>

        <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
          <p className="text-[11px] leading-relaxed text-neutral-400">
            Module 2 · Farmer & Farm Management
          </p>
        </div>
      </aside>
    </>
  );
}
