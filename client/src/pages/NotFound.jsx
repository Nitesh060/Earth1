import { Link } from 'react-router-dom';
import { CompassIcon } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300">
        <CompassIcon className="h-7 w-7" />
      </div>
      <p className="font-mono text-sm font-medium text-neutral-400">404</p>
      <h1 className="mt-1 text-2xl font-bold">This field hasn't been mapped yet</h1>
      <p className="mt-2 max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
        The page you're looking for doesn't exist, or lives in a module that hasn't been built.
      </p>
      <Link to="/" className="btn btn-primary mt-6">
        Back to Overview
      </Link>
    </div>
  );
}
