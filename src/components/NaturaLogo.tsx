interface NaturaLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function NaturaLogo({ variant = 'light', size = 'md' }: NaturaLogoProps) {
  const isDarkBg = variant === 'dark';
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="naturaSkyGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="55%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="naturaSunGrad" x1="20" y1="7" x2="31" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Rounded tropical emblem backdrop */}
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#naturaSkyGrad)" />

        {/* Radiant tropical sun */}
        <circle cx="26.5" cy="12.5" r="4.5" fill="url(#naturaSunGrad)" />

        {/* Lush Batam island leaf / hill */}
        <path
          d="M8 24.5C11.5 16.5 19.5 14 25.5 21.5C21.5 22 18.5 24 16.5 26C13.5 25 10.5 24.5 8 24.5Z"
          fill="#ECFDF5"
          fillOpacity="0.95"
        />

        {/* Sparkling ocean wave curves */}
        <path
          d="M7 27.5C11 25 15 25 19.5 27.5C24 30 28.5 29.5 33 26.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M10 32C13.5 30.2 17 30.2 21 32C24.5 33.6 28 33.2 31.5 31"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-display font-bold tracking-tight ${
          size === 'sm' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
        } ${isDarkBg ? 'text-white' : 'text-sky-900'}`}
      >
        Natura{' '}
        <span className={isDarkBg ? 'text-emerald-200' : 'text-emerald-600'}>
          Tour &amp; Travel
        </span>
      </span>
    </span>
  );
}
