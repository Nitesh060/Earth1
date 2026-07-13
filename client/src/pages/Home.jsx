import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ServerCog, AlertTriangle, Sprout, ArrowRight } from 'lucide-react';
import healthService from '@/services/healthService';
import { useAuth } from '@/hooks/useAuth';

const FOUNDATION_CHECKLIST = [
  'React (Vite) client — Tailwind, Router, Axios, theming',
  'Express server — CORS, Helmet, Morgan, versioned API',
  'Prisma ORM configured against Neon PostgreSQL',
  'Auth — signup, login, silent refresh, logout, RBAC-ready',
  'Farmer & Farm records — search, filters, field-officer scoping',
  'GitHub · Render · Neon deployment scaffolding',
];

const FUTURE_LAYERS = [
  { code: 'L1', name: 'Rural Data Lake' },
  { code: 'L2', name: 'AI Intelligence Engine' },
  { code: 'L3', name: 'Farmer Copilot' },
  { code: 'L4', name: 'Photo-Based AI' },
  { code: 'L5', name: 'Underwriting Engine' },
  { code: 'L6', name: 'Insurance Platform' },
];

export default function Home() {
  const [status, setStatus] = useState('checking'); // checking | online | offline
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0];

  useEffect(() => {
    let cancelled = false;
    healthService
      .check()
      .then(() => {
        if (!cancelled) setStatus('online');
      })
      .catch(() => {
        if (!cancelled) setStatus('offline');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary-600 dark:text-primary-400">
          Module 2 — Farmer & Farm Management
        </p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
          {firstName ? `Welcome back, ${firstName}` : 'Welcome to Bhumi AI'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-neutral-500 dark:text-neutral-400">
          You're signed in as <span className="font-medium">{user?.email}</span>. Business
          modules — Farmers, Loans, Underwriting, Copilot, Diagnosis, Insurance — plug into this
          foundation one at a time, on request.
        </p>
      </div>

      {/* API connection status */}
      <div className="card flex items-center gap-4 p-5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            status === 'online'
              ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300'
              : status === 'offline'
                ? 'bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-300'
                : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-800'
          }`}
        >
          <ServerCog className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">API Connection</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            {status === 'checking' && 'Checking GET /api/v1/health …'}
            {status === 'online' && 'Server responded — client and server are wired correctly.'}
            {status === 'offline' &&
              'Could not reach the server. Start it with npm run dev in /server, and set VITE_API_BASE_URL in client/.env.'}
          </p>
        </div>
        {status === 'offline' && <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />}
        {status === 'online' && <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-600" />}
      </div>

      {/* Farmers quick link */}
      <Link
        to="/farmers"
        className="card flex items-center gap-4 p-5 transition-colors hover:border-primary-200 dark:hover:border-primary-800"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300">
          <Sprout className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Farmers & Farms</p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Register farmers, record their farms, and manage the field-officer book.
          </p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400" />
      </Link>

      {/* Checklist */}
      <div className="card p-5">
        <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
          What's built in this module
        </h2>
        <ul className="mt-3 space-y-2.5">
          {FOUNDATION_CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600 dark:text-primary-400" />
              <span className="text-neutral-600 dark:text-neutral-300">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Future layers teaser */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-neutral-700 dark:text-neutral-200">
          Reserved for future modules
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FUTURE_LAYERS.map((layer) => (
            <div key={layer.code} className="card flex flex-col gap-1 p-4 opacity-60">
              <span className="font-mono text-[11px] font-semibold text-secondary-600 dark:text-secondary-300">
                {layer.code}
              </span>
              <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                {layer.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
