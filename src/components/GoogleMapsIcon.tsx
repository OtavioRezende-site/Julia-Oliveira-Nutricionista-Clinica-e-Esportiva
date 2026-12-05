interface GoogleMapsIconProps {
  className?: string;
}

export function GoogleMapsIcon({ className = 'h-5 w-5' }: GoogleMapsIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14.45 2.48A7.46 7.46 0 0 0 12 2.06c-2.38 0-4.51 1.12-5.88 2.86l3.31 2.78 5.02-5.22Z"
        fill="#EA4335"
      />
      <path
        d="M6.12 4.92A7.46 7.46 0 0 0 4.5 9.56c0 1.48.43 2.85 1.16 4l3.77-5.86-3.31-2.78Z"
        fill="#FBBC04"
      />
      <path
        d="M12 13.31a3.75 3.75 0 1 1 0-7.5 3.75 3.75 0 0 1 0 7.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M12 5.81a3.75 3.75 0 0 1 2.45-3.33l5.03 5.22a7.47 7.47 0 0 0-5.03-5.22L9.43 7.7A3.74 3.74 0 0 1 12 5.81Z"
        fill="#4285F4"
      />
      <path
        d="M18.34 13.56c.73-1.15 1.16-2.52 1.16-4 0-1.63-.52-3.13-1.4-4.36l-3.65 3.81a3.75 3.75 0 0 1-4.88 3.63l-3.91 3.92c1.1 1.72 2.52 3.16 3.78 4.95.88 1.25 1.45 2.49 2.56 2.49s1.68-1.24 2.56-2.49c1.29-1.83 2.74-3.28 3.78-4.95Z"
        fill="#34A853"
      />
      <path
        d="M14.45 2.48A7.51 7.51 0 0 1 19.5 9.56c0 1.48-.43 2.85-1.16 4l-3.89-4.55a3.75 3.75 0 0 0 0-6.53Z"
        fill="#1A73E8"
      />
      <circle cx="12" cy="9.56" r="2.25" fill="#FFFFFF" />
    </svg>
  );
}
