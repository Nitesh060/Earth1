const SIZES = {
  sm: 'h-4 w-4 border-2',
  md: 'h-7 w-7 border-2',
  lg: 'h-11 w-11 border-[3px]',
};

export default function LoadingSpinner({ size = 'md', label = 'Loading', fullScreen = false }) {
  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-live="polite">
      <span
        className={`inline-block animate-spin rounded-full border-primary-200 border-t-primary-600 dark:border-neutral-700 dark:border-t-primary-400 ${SIZES[size]}`}
      />
      {label ? <span className="text-sm text-neutral-500 dark:text-neutral-400">{label}</span> : null}
      <span className="sr-only">{label}</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        {spinner}
      </div>
    );
  }

  return spinner;
}
