import { Outlet } from 'react-router-dom';
import BhumiMark from '@/components/common/BhumiMark';
import { APP_NAME, APP_TAGLINE } from '@/utils/constants';

/**
 * AuthLayout
 * ----------
 * Reserved shell for future Login / Signup pages. No forms are rendered
 * here in Module 0 — this only establishes the visual frame so those
 * pages can be dropped in later without layout changes.
 */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 dark:bg-neutral-950">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <BhumiMark className="h-10 w-10" />
          <div>
            <p className="font-[var(--font-display)] text-lg font-bold text-neutral-900 dark:text-neutral-50">
              {APP_NAME}
            </p>
            <p className="text-sm text-neutral-400">{APP_TAGLINE}</p>
          </div>
        </div>
        <div className="card p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
