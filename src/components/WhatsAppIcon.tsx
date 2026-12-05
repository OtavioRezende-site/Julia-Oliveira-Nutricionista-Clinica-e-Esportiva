interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7.8 19.94L2.6 21.4l1.41-5.32A9.15 9.15 0 1 1 7.8 19.94Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M16.95 15.56c-.2.57-1.19 1.1-1.65 1.16-.42.06-.95.09-1.53-.1-.35-.11-.8-.26-1.38-.51-2.43-1.05-4.01-3.51-4.14-3.68-.12-.16-.98-1.3-.98-2.49 0-1.19.62-1.77.84-2.01.22-.24.48-.3.64-.3.16 0 .32 0 .46.01.15.01.35-.06.54.42.2.49.69 1.68.75 1.8.06.13.1.27.02.43-.08.16-.12.26-.24.41-.12.14-.26.32-.37.43-.12.12-.24.25-.1.49.14.24.63 1.03 1.35 1.67.92.82 1.7 1.08 1.95 1.2.24.12.39.1.53-.06.14-.16.61-.71.77-.95.16-.24.32-.2.54-.12.22.08 1.41.66 1.65.78.24.12.4.18.46.28.06.1.06.58-.14 1.16Z"
      />
    </svg>
  );
}
