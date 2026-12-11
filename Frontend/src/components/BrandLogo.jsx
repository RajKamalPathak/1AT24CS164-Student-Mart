import React from 'react';

/**
 * Warm geometric compass-sun & academic arch mark for Student Mart,
 * crafted in the Nayi Disha editorial visual language.
 */
export default function BrandLogo({ theme = 'light', size = 'md', subtitle = null }) {
  const isDark = theme === 'dark';
  const iconSize = size === 'lg' ? 30 : size === 'sm' ? 22 : 26;

  return (
    <div className={`nd-brand-logo nd-brand-${size}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="14" cy="15.5" r="8" stroke="#E89B1E" strokeWidth="2.1" />
        <path
          d="M7.5 21.5L14 6.5L20.5 21.5"
          stroke={isDark ? '#FF8A65' : '#E86343'}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="6.5" r="2" fill="#1B998B" />
      </svg>

      <div className="nd-brand-text-group">
        <span className={`nd-brand-wordmark ${isDark ? 'dark' : 'light'}`}>
          Student Mart
        </span>
        {subtitle && (
          <span className={`nd-brand-subtitle ${isDark ? 'dark' : 'light'}`}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
