interface WazeIconProps {
  className?: string;
}

export function WazeIcon({ className = 'h-5 w-5' }: WazeIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="6" fill="#33CCFF" />
      <path
        d="M12.35 5.2c4.05 0 7.15 2.86 7.15 6.45 0 3.07-2.28 5.55-5.5 6.08a1.95 1.95 0 0 1-3.54.39 1.95 1.95 0 0 1-3.4-.63c-1.56-.5-2.56-1.52-2.56-2.77 0-.5.28-.85.75-.98.58-.16.82-.53.88-1.2.34-4.15 2.91-7.34 6.22-7.34Z"
        fill="#FFFFFF"
        stroke="#1E2022"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10.4" cy="18.1" r="1.45" fill="#1E2022" />
      <circle cx="15.3" cy="17.65" r="1.45" fill="#1E2022" />
      <circle cx="11.15" cy="10.6" r="0.9" fill="#1E2022" />
      <circle cx="15.05" cy="10.6" r="0.9" fill="#1E2022" />
      <path
        d="M10.75 13.05c.58.95 1.65 1.4 2.75 1.3 1.05-.1 1.9-.65 2.25-1.5"
        stroke="#1E2022"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
