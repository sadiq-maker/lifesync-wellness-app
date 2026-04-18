interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export function Logo({
  size = 40,
  showText = true,
  className = "",
}: LogoProps) {
  const iconSize = size;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Background circle — sky blue */}
        <circle cx="20" cy="20" r="20" fill="oklch(0.72 0.1 215)" />

        {/* Circular sync arrows */}
        <path
          d="M20 6C13.373 6 8 11.373 8 18"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M8 18C8 24.627 13.373 30 20 30"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M20 30C26.627 30 32 24.627 32 18"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M32 18C32 11.373 26.627 6 20 6"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        {/* Arrow tip */}
        <path
          d="M17.5 5.5L20 8L22.5 5.5"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.75"
        />
        {/* Heartbeat line */}
        <path
          d="M8 18h4l2 -4 3 8 2 -8 2 5 2 -1 4 0"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {showText && (
        <span className="font-display font-bold text-xl tracking-tight text-foreground select-none">
          LifeSync
        </span>
      )}
    </div>
  );
}

/** Compact icon-only variant for sidebar/header use */
export function LogoIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="20" fill="oklch(0.72 0.1 215)" />
      <path
        d="M20 6C13.373 6 8 11.373 8 18"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M8 18C8 24.627 13.373 30 20 30"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M20 30C26.627 30 32 24.627 32 18"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M32 18C32 11.373 26.627 6 20 6"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M17.5 5.5L20 8L22.5 5.5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M8 18h4l2 -4 3 8 2 -8 2 5 2 -1 4 0"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
