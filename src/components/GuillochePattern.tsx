import React from 'react';

interface GuillochePatternProps {
  variant?: 'gold-on-mint' | 'tone-on-mint' | 'champagne-on-white';
  className?: string;
}

export const GuillochePattern: React.FC<GuillochePatternProps> = ({
  variant = 'gold-on-mint',
  className = '',
}) => {
  const palette = {
    'gold-on-mint': {
      bg: '#99E1DA',
      strokePrimary: '#C9A465',
      strokeSecondary: '#E5CE9E',
      strokeSubtle: 'rgba(255,255,255,0.35)',
    },
    'tone-on-mint': {
      bg: '#E7F8F6',
      strokePrimary: '#7ACBC3',
      strokeSecondary: '#99E1DA',
      strokeSubtle: '#BFECE7',
    },
    'champagne-on-white': {
      bg: '#FFFFFF',
      strokePrimary: '#C9A465',
      strokeSecondary: '#F0DABC',
      strokeSubtle: '#F4E6D2',
    },
  }[variant];

  const rings = [18, 26, 34, 42, 50, 58, 66, 74];
  const centers = [0, 120, 240, 360, 480, 600];

  return (
    <svg
      viewBox="0 0 600 220"
      className={className}
      style={{ backgroundColor: palette.bg, display: 'block', width: '100%', height: '100%' }}
      preserveAspectRatio="xMidYMid slice"
      aria-label="Baran Gold Gallery Anti-Counterfeit Guilloché Pattern"
    >
      {/* Top & bottom braided security ribbon */}
      <g fill="none" strokeWidth="0.9" opacity="0.9">
        {[0, 4, 8].map((offset) => (
          <path
            key={`top-${offset}`}
            d={`M -40 ${28 + offset} Q 20 ${12 + offset}, 80 ${28 + offset} T 200 ${28 + offset} T 320 ${28 + offset} T 440 ${28 + offset} T 560 ${28 + offset} T 680 ${28 + offset}`}
            stroke={offset === 4 ? palette.strokePrimary : palette.strokeSecondary}
          />
        ))}
        {[0, 4, 8].map((offset) => (
          <path
            key={`bot-${offset}`}
            d={`M -40 ${184 + offset} Q 20 ${200 + offset}, 80 ${184 + offset} T 200 ${184 + offset} T 320 ${184 + offset} T 440 ${184 + offset} T 560 ${184 + offset} T 680 ${184 + offset}`}
            stroke={offset === 4 ? palette.strokePrimary : palette.strokeSecondary}
          />
        ))}
      </g>

      {/* Concentric overlapping guilloché scalloped arches */}
      <g fill="none" strokeWidth="0.75">
        {centers.map((cx) =>
          rings.map((r, idx) => (
            <circle
              key={`c1-${cx}-${r}`}
              cx={cx}
              cy={110}
              r={r}
              stroke={idx % 3 === 0 ? palette.strokePrimary : palette.strokeSubtle}
              opacity={idx % 2 === 0 ? 0.85 : 0.55}
            />
          ))
        )}
        {centers.map((cx) =>
          rings.slice(0, 6).map((r, idx) => (
            <circle
              key={`c2-${cx}-${r}`}
              cx={cx + 60}
              cy={110}
              r={r}
              stroke={idx % 2 === 0 ? palette.strokeSecondary : palette.strokePrimary}
              opacity={0.65}
            />
          ))
        )}
      </g>

      {/* Hairline framing borders */}
      <line x1="0" y1="12" x2="600" y2="12" stroke={palette.strokePrimary} strokeWidth="0.75" opacity="0.7" />
      <line x1="0" y1="208" x2="600" y2="208" stroke={palette.strokePrimary} strokeWidth="0.75" opacity="0.7" />
    </svg>
  );
};
