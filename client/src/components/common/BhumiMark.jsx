export default function BhumiMark({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="20" width="24" height="6" rx="2" className="fill-primary-200 dark:fill-primary-900" />
      <rect x="6" y="13" width="20" height="6" rx="2" className="fill-primary-400 dark:fill-primary-700" />
      <rect x="8" y="6" width="16" height="6" rx="2" className="fill-primary-600 dark:fill-primary-400" />
    </svg>
  );
}
