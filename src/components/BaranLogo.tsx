import React from 'react';
import { LOGO_VECTORS } from '../data/logoPaths';

export type LogoVariant = 'singleSign' | 'typefaceEn' | 'typefaceFa' | 'together' | 'involved';

interface BaranLogoProps {
  variant: LogoVariant;
  color?: string;
  secondaryColor?: string;
  goldFoil?: boolean;
  showGrid?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const BaranLogo: React.FC<BaranLogoProps> = ({
  variant,
  color = '#1C1C1C',
  secondaryColor,
  goldFoil = false,
  showGrid = false,
  className = '',
  style,
}) => {
  const gradId = `baran-gold-foil-${variant}`;

  const renderGoldDef = () =>
    goldFoil ? (
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C98F" />
          <stop offset="45%" stopColor="#C49A52" />
          <stop offset="75%" stopColor="#E9D19E" />
          <stop offset="100%" stopColor="#A87E38" />
        </linearGradient>
      </defs>
    ) : null;

  const resolveFill = (defaultColor: string) => (goldFoil ? `url(#${gradId})` : defaultColor);

  if (variant === 'involved') {
    const en = LOGO_VECTORS.typefaceEn;
    const fa = LOGO_VECTORS.typefaceFa;
    const enFill = resolveFill(color);
    const faFill = resolveFill(secondaryColor || '#F0DABC');

    return (
      <svg
        viewBox="0 0 440 220"
        className={className}
        style={style}
        fill="none"
        role="img"
        aria-label="Baran Gold Gallery Involved Bilingual Lockup"
      >
        {renderGoldDef()}
        {showGrid && (
          <g stroke="currentColor" opacity="0.22" strokeWidth="0.75">
            <rect x="20" y="16" width="400" height="188" strokeDasharray="4 4" />
            <line x1="220" y1="0" x2="220" y2="220" strokeDasharray="3 3" />
            <line x1="0" y1="110" x2="440" y2="110" strokeDasharray="3 3" />
            <circle cx="170" cy="110" r="68" strokeDasharray="3 3" />
            <circle cx="245" cy="110" r="56" strokeDasharray="3 3" />
          </g>
        )}
        <g transform="translate(0, 26)">
          {en.paths.map((p, i) => (
            <path key={`en-${i}`} d={p.d} fill={enFill} fillRule={p.fillRule} />
          ))}
        </g>
        <g transform="translate(115, 16) scale(1.26)">
          {fa.paths.map((p, i) => (
            <path key={`fa-${i}`} d={p.d} fill={faFill} fillRule={p.fillRule} opacity="0.92" />
          ))}
        </g>
      </svg>
    );
  }

  const data = LOGO_VECTORS[variant];
  const primaryFill = resolveFill(color);
  const secondaryFill = resolveFill(secondaryColor || color);

  return (
    <svg
      viewBox={data.viewBox}
      className={className}
      style={style}
      fill="none"
      role="img"
      aria-label={`Baran Gold Gallery ${variant} Logo`}
    >
      {renderGoldDef()}

      {/* Architectural construction guides */}
      {showGrid && variant === 'typefaceEn' && (
        <g className="logo-grid-overlay" stroke="#7A8A88" strokeWidth="0.7" fill="none">
          {/* Clearspace boundary */}
          <rect x="4" y="4" width="432" height="152" strokeDasharray="4 4" opacity="0.5" />
          {/* Horizontal cap/x-height/baseline guides */}
          <line x1="0" y1="20" x2="440" y2="20" opacity="0.35" />
          <line x1="0" y1="78" x2="440" y2="78" strokeDasharray="3 3" opacity="0.5" />
          <line x1="0" y1="142" x2="440" y2="142" opacity="0.35" />
          {/* Vertical rhythm guides */}
          {[16, 152, 178, 240, 258, 305, 366, 386, 424].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="160" strokeDasharray="2 3" opacity="0.35" />
          ))}
          {/* 2x circle in B & x circles in a/n */}
          <circle cx="94" cy="78" r="28" stroke="#53B6AC" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="209" cy="110" r="14" stroke="#C9A465" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="336" cy="110" r="14" stroke="#C9A465" strokeWidth="1" strokeDasharray="3 2" />
          <text x="88" y="44" fill="#53B6AC" fontSize="9" fontFamily="JetBrains Mono, monospace">2x</text>
          <text x="205" y="72" fill="#C9A465" fontSize="9" fontFamily="JetBrains Mono, monospace">x</text>
          <text x="332" y="72" fill="#C9A465" fontSize="9" fontFamily="JetBrains Mono, monospace">x</text>
        </g>
      )}

      {showGrid && variant === 'typefaceFa' && (
        <g className="logo-grid-overlay" stroke="#7A8A88" strokeWidth="0.6" fill="none">
          <rect x="4" y="4" width="152" height="152" strokeDasharray="3 3" opacity="0.5" />
          {/* Concentric 3x and 14x calligraphic arcs */}
          <circle cx="64" cy="72" r="24" stroke="#53B6AC" strokeWidth="0.9" strokeDasharray="3 2" />
          <circle cx="64" cy="72" r="56" stroke="#C9A465" strokeWidth="0.9" strokeDasharray="4 3" />
          <line x1="80" y1="0" x2="80" y2="160" strokeDasharray="2 3" opacity="0.35" />
          <line x1="0" y1="80" x2="160" y2="80" strokeDasharray="2 3" opacity="0.35" />
          <text x="48" y="44" fill="#53B6AC" fontSize="8" fontFamily="JetBrains Mono, monospace">3x</text>
          <text x="12" y="24" fill="#C9A465" fontSize="8" fontFamily="JetBrains Mono, monospace">14x</text>
        </g>
      )}

      {showGrid && variant === 'singleSign' && (
        <g className="logo-grid-overlay" stroke="#7A8A88" strokeWidth="0.65" fill="none">
          <rect x="6" y="6" width="148" height="148" strokeDasharray="3 3" opacity="0.5" />
          <circle cx="80" cy="80" r="64" stroke="#53B6AC" strokeWidth="0.85" strokeDasharray="3 2" />
          <circle cx="80" cy="64" r="24" stroke="#C9A465" strokeWidth="0.85" strokeDasharray="3 2" />
          <line x1="80" y1="0" x2="80" y2="160" strokeDasharray="2 3" opacity="0.4" />
          <line x1="0" y1="80" x2="160" y2="80" strokeDasharray="2 3" opacity="0.4" />
          <text x="108" y="46" fill="#C9A465" fontSize="8" fontFamily="JetBrains Mono, monospace">2x</text>
          <text x="12" y="22" fill="#53B6AC" fontSize="8" fontFamily="JetBrains Mono, monospace">B + Cloud</text>
        </g>
      )}

      {showGrid && variant === 'together' && (
        <g className="logo-grid-overlay" stroke="#7A8A88" strokeWidth="0.7" fill="none">
          <rect x="8" y="8" width="384" height="284" strokeDasharray="4 4" opacity="0.5" />
          <line x1="0" y1="168" x2="400" y2="168" stroke="#53B6AC" strokeDasharray="3 3" opacity="0.65" />
          <line x1="200" y1="0" x2="200" y2="300" strokeDasharray="3 3" opacity="0.4" />
          <text x="16" y="160" fill="#53B6AC" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Bilingual Equilibrium Axis
          </text>
        </g>
      )}

      {data.paths.map((p, idx) => {
        // For Together lockup: indices 0..4 are English ("Baran"), 5..10 are Persian ("باران")
        const fill =
          variant === 'together' && secondaryColor
            ? idx >= 5
              ? secondaryFill
              : primaryFill
            : primaryFill;
        return <path key={idx} d={p.d} fill={fill} fillRule={p.fillRule} />;
      })}
    </svg>
  );
};
