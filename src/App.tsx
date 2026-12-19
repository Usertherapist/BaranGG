import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Grid,
  Sparkles,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { BaranLogo, type LogoVariant } from './components/BaranLogo';
import { GuillochePattern } from './components/GuillochePattern';
import { Lightbox } from './components/Lightbox';
import {
  ASSET_PACKAGES,
  B_COLLECTION_ITEMS,
  COLOR_PALETTE,
  DISPLAY_ITEMS,
  DONTS_LIST,
  DOS_LIST,
  PACKAGING_TIERS,
} from './data/brandData';

type SurfaceKey = 'white' | 'mintSoft' | 'creamSoft' | 'mint' | 'champagne' | 'velvet';

const SURFACES: Record<
  SurfaceKey,
  {
    label: string;
    bg: string;
    logoColor: string;
    secondaryColor?: string;
    goldFoil?: boolean;
  }
> = {
  white: {
    label: 'Pure White',
    bg: '#FFFFFF',
    logoColor: '#1C1C1C',
  },
  mintSoft: {
    label: 'Soft Mint Tint',
    bg: '#E7F8F6',
    logoColor: '#1C1C1C',
  },
  creamSoft: {
    label: 'Soft Cream Tint',
    bg: '#F9F1E6',
    logoColor: '#1C1C1C',
  },
  mint: {
    label: 'Baran Mint + Gold Foil',
    bg: '#99E1DA',
    logoColor: '#1C1C1C',
    goldFoil: true,
  },
  champagne: {
    label: 'Baran Champagne',
    bg: '#F0DABC',
    logoColor: '#1C1C1C',
  },
  velvet: {
    label: 'Deep Velvet Slate',
    bg: '#162B30',
    logoColor: '#FFFFFF',
  },
};

const LOGO_SPECS: Record<
  LogoVariant,
  {
    label: string;
    title: string;
    description: string;
    specs: string[];
    widthStyle: number;
  }
> = {
  singleSign: {
    label: 'Single Sign',
    title: 'Single Sign Monogram (B)',
    description:
      'Merges the Latin letter "B" with a soft cloud-inspired double-curve geometry. Designed for jewelry hallmarks, envelope wax seals, favicons, social avatars, and product watermarks.',
    specs: ['Ratio: 2x Primary Loop', 'Cloud + B Synthesis', 'Min Digital: 24px'],
    widthStyle: 170,
  },
  typefaceEn: {
    label: 'English Typeface',
    title: 'English Wordmark (Baran)',
    description:
      'Governed by base unit "x" derived from the inner counters of "a" and "n". The capital "B" scales to 2x to achieve serene optical equilibrium with the lowercase body.',
    specs: ['Base Unit: x', 'Monogram B: 2x', 'Clearspace: ≥ a-height'],
    widthStyle: 360,
  },
  typefaceFa: {
    label: 'Persian Typeface',
    title: 'Persian Calligraphic Wordmark',
    description:
      'The sweeping bowl of "ن" and organic curves of "ب" and "ر" are constructed from concentric geometric circles at 3x and 14x ratios, preserving modern calligraphic grace.',
    specs: ['Inner Arc: 3x', 'Outer Sweep: 14x', 'Fluid Calligraphic Flow'],
    widthStyle: 185,
  },
  together: {
    label: 'Together (Stacked)',
    title: 'Together Bilingual Master Lockup',
    description:
      'Stacks the Persian calligraphic wordmark cleanly above the Latin wordmark along a shared equilibrium axis—reserved for certificates, boutique signage, and official stationery.',
    specs: ['Dual-Tone or Mono', 'Fixed Proportions', 'Master Lockup'],
    widthStyle: 290,
  },
  involved: {
    label: 'Involved / Overlapping',
    title: 'Involved Bilingual Composition',
    description:
      'Interlocks the curves of "Baran" and "باران" into a single artistic signature where the double-curve of "B" harmonizes with the sweeping arc of "ن".',
    specs: ['B + ن Interlock', 'Mint #99E1DA & Champagne #F0DABC', 'Editorial & Packaging'],
    widthStyle: 350,
  },
};

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeLogo, setActiveLogo] = useState<LogoVariant>('typefaceEn');
  const [showGrid, setShowGrid] = useState(true);
  const [surface, setSurface] = useState<SurfaceKey>('white');
  const [guillocheMode, setGuillocheMode] = useState<
    'gold-on-mint' | 'tone-on-mint' | 'champagne-on-white'
  >('gold-on-mint');
  const [cardTheme, setCardTheme] = useState<'mint' | 'cream'>('mint');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  const activeSurface = SURFACES[surface];
  const isDualToneLogo =
    (activeLogo === 'together' || activeLogo === 'involved') && surface === 'white';

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Top Sticky Navigation */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href="#top" className="nav-brand">
            <BaranLogo variant="typefaceEn" color="#1C1C1C" style={{ height: 26, width: 'auto' }} />
            <span className="nav-brand-divider" />
            <span className="nav-brand-label">Brandbook v2.0</span>
          </a>

          <nav className="nav-links" aria-label="Brandbook sections">
            <a href="#philosophy">Philosophy</a>
            <a href="#logos">Logo System</a>
            <a href="#colors">Colors</a>
            <a href="#guilloche">Guilloché</a>
            <a href="#packaging">Packaging</a>
            <a href="#collection">B Collection</a>
            <a href="#boutique">Boutique</a>
            <a href="#guidelines">Guidelines</a>
          </nav>

          <a href="#assets" className="nav-cta">
            <Download size={14} />
            Brand Assets
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. HERO SECTION — INTERACTIVE BENTO SHOWCASE */}
        <section className="hero">
          <div className="container">
            <div className="hero-top">
              <div>
                <div className="hero-badge">
                  <Sparkles size={13} />
                  Baran Gold Gallery · Identity System v2.0
                </div>
                <h1 className="hero-title">
                  Calm Pastel <em>Luxury</em> &amp; Sculpted Gold.
                </h1>
              </div>

              <div className="hero-meta">
                <p>
                  The official visual, typographic, and tactile identity specification for{' '}
                  <strong>Baran Gold Gallery</strong>—a serene departure from traditional dark
                  jewelry clichés toward clarity, rain-inspired fluidity, and bilingual harmony.
                </p>
                <div className="hero-actions">
                  <a href="#logos" className="btn-primary">
                    Explore Logo Lab <ArrowUpRight size={15} />
                  </a>
                  <a href="#assets" className="btn-secondary">
                    Download Vector Kit
                  </a>
                </div>
              </div>
            </div>

            {/* Signature Asymmetric 2x2 Bento Grid (Page 12 of Official PDF) */}
            <div className="bento-showcase">
              <div className="bento-tile champagne-border">
                <span className="bento-tile-tag">01 · Latin Wordmark</span>
                <BaranLogo
                  variant="typefaceEn"
                  color="#F0DABC"
                  style={{ width: '72%', maxWidth: 230, height: 'auto' }}
                />
                <span className="bento-tile-hex">
                  <span className="bento-dot" style={{ background: '#F0DABC' }} />
                  #F0DABC
                </span>
              </div>

              <div className="bento-tile mint-border">
                <span className="bento-tile-tag">02 · Persian Calligraphy</span>
                <BaranLogo
                  variant="typefaceFa"
                  color="#99E1DA"
                  style={{ width: '42%', maxWidth: 165, height: 'auto' }}
                />
                <span className="bento-tile-hex">
                  <span className="bento-dot" style={{ background: '#99E1DA' }} />
                  #99E1DA
                </span>
              </div>
            </div>

            <div className="bento-row-2">
              <div className="bento-tile mint-border">
                <span className="bento-tile-tag">03 · Single Sign &amp; Calligraphic Pairing</span>
                <BaranLogo
                  variant="typefaceFa"
                  color="#99E1DA"
                  style={{ width: '44%', maxWidth: 120, height: 'auto' }}
                />
                <span className="bento-tile-hex">
                  <span className="bento-dot" style={{ background: '#99E1DA' }} />
                  Baran Mint
                </span>
              </div>

              <div className="bento-tile champagne-border">
                <span className="bento-tile-tag">04 · Primary Display Scale</span>
                <BaranLogo
                  variant="typefaceEn"
                  color="#F0DABC"
                  style={{ width: '68%', maxWidth: 340, height: 'auto' }}
                />
                <span className="bento-tile-hex">
                  <span className="bento-dot" style={{ background: '#F0DABC' }} />
                  Baran Champagne
                </span>
              </div>
            </div>

            <div className="essence-strip">
              <div className="essence-stat">
                <span className="essence-stat-label">Brand Name</span>
                <span className="essence-stat-val">Baran Gold Gallery</span>
              </div>
              <div className="essence-stat">
                <span className="essence-stat-label">Core Palette</span>
                <span className="essence-stat-val">Mint #99E1DA · Champagne #F0DABC</span>
              </div>
              <div className="essence-stat">
                <span className="essence-stat-label">Signature Craft</span>
                <span className="essence-stat-val">Arc-Based Gold Guilloché</span>
              </div>
              <div className="essence-stat">
                <span className="essence-stat-label">Fine Jewelry Line</span>
                <span className="essence-stat-val">18K Sculpted B Collection</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BRAND PHILOSOPHY & ESSENCE */}
        <section id="philosophy" className="section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                01 · Brand Philosophy &amp; Essence
              </div>
              <h2 className="section-title">
                Modern serenity bridging Persian artistry and global minimalism.
              </h2>
              <p className="section-lead">
                Moving away from traditional gold-industry clichés—heavy dark rooms, aggressive
                opulence, and excessive ornamentation—Baran Gold Gallery embraces clarity,
                freshness, and everyday elegance.
              </p>
            </div>

            <div className="pillars-grid">
              <article className="pillar-card">
                <span className="pillar-num">01</span>
                <h3>Bilingual Typographic Harmony</h3>
                <p>
                  The primary foundation of the identity is the precise visual balance between fluid
                  Persian calligraphy and the soft, modern Latin wordmark—ensuring seamless poise
                  across local and international touchpoints.
                </p>
              </article>

              <article className="pillar-card">
                <span className="pillar-num">02</span>
                <h3>Fluidity &amp; Organic Curves</h3>
                <p>
                  The soft cloud-like arcs in the standalone B monogram and the sweeping strokes of
                  the Persian mark evoke the gentleness of raindrops (<em>Baran</em>) alongside the
                  warm luster of sculpted 18K gold.
                </p>
              </article>

              <article className="pillar-card">
                <span className="pillar-num">03</span>
                <h3>Calm Pastel Luxury</h3>
                <p>
                  Pairing soft turquoise-mint (symbolizing freshness, rain, and precious gemstones)
                  with warm champagne-cream (symbolizing the glow of gold) creates an approachable
                  yet unmistakably luxurious presence.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 3. LOGO SYSTEM, ANATOMY & CONSTRUCTION GRIDS */}
        <section id="logos" className="section section-tint-mint">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot gold" />
                02 · Logo System &amp; Construction Grids
              </div>
              <h2 className="section-title">Precision geometry behind fluid curves.</h2>
              <p className="section-lead">
                Inspect all five official Baran Gold Gallery marks rendered directly from master
                vector paths. Toggle architectural construction guides and test approved surface
                pairings below.
              </p>
            </div>

            <div className="logo-lab">
              <div className="logo-lab-toolbar">
                <div className="tab-group" role="tablist" aria-label="Logo variants">
                  {(Object.keys(LOGO_SPECS) as LogoVariant[]).map((key) => (
                    <button
                      key={key}
                      role="tab"
                      aria-selected={activeLogo === key}
                      className={`tab-btn ${activeLogo === key ? 'active' : ''}`}
                      onClick={() => setActiveLogo(key)}
                    >
                      {LOGO_SPECS[key].label}
                    </button>
                  ))}
                </div>

                <div className="lab-controls">
                  <button
                    className={`toggle-grid-btn ${showGrid ? 'active' : ''}`}
                    onClick={() => setShowGrid((g) => !g)}
                  >
                    <Grid size={14} />
                    {showGrid ? 'Grid On' : 'Grid Off'}
                  </button>

                  <div className="surface-dots" aria-label="Preview background surface">
                    {(Object.keys(SURFACES) as SurfaceKey[]).map((key) => (
                      <button
                        key={key}
                        title={SURFACES[key].label}
                        aria-label={`Preview on ${SURFACES[key].label}`}
                        className={`surface-dot ${surface === key ? 'active' : ''}`}
                        style={{ backgroundColor: SURFACES[key].bg }}
                        onClick={() => setSurface(key)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="logo-lab-stage"
                style={{ backgroundColor: activeSurface.bg }}
              >
                <BaranLogo
                  variant={activeLogo}
                  color={isDualToneLogo ? '#99E1DA' : activeSurface.logoColor}
                  secondaryColor={isDualToneLogo ? '#F0DABC' : undefined}
                  goldFoil={Boolean(activeSurface.goldFoil)}
                  showGrid={showGrid}
                  style={{
                    width: '100%',
                    maxWidth: LOGO_SPECS[activeLogo].widthStyle,
                    height: 'auto',
                  }}
                />
              </div>

              <div className="logo-lab-meta">
                <div>
                  <h3>{LOGO_SPECS[activeLogo].title}</h3>
                  <p>{LOGO_SPECS[activeLogo].description}</p>
                </div>
                <div className="spec-pills">
                  <span className="spec-pill">Surface: {activeSurface.label}</span>
                  {LOGO_SPECS[activeLogo].specs.map((spec) => (
                    <span key={spec} className="spec-pill">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Approved Logo Colorways */}
            <div className="colorway-grid">
              <div className="colorway-card">
                <div className="colorway-preview" style={{ background: '#F9F1E6' }}>
                  <BaranLogo variant="typefaceEn" color="#1C1C1C" style={{ width: 135 }} />
                </div>
                <div className="colorway-info">
                  <h4>Charcoal Ink (#1C1C1C)</h4>
                  <p>Primary lockup on white, Soft Mint, and Soft Cream surfaces.</p>
                </div>
              </div>

              <div className="colorway-card">
                <div className="colorway-preview" style={{ background: '#162B30' }}>
                  <BaranLogo variant="singleSign" color="#FFFFFF" style={{ width: 62 }} />
                </div>
                <div className="colorway-info">
                  <h4>Pure White (#FFFFFF)</h4>
                  <p>Over velvet product photography and high-contrast surfaces.</p>
                </div>
              </div>

              <div className="colorway-card">
                <div className="colorway-preview" style={{ background: '#FFFFFF' }}>
                  <BaranLogo
                    variant="together"
                    color="#99E1DA"
                    secondaryColor="#F0DABC"
                    style={{ width: 108 }}
                  />
                </div>
                <div className="colorway-info">
                  <h4>Brand Pastel Pairing</h4>
                  <p>Mint &amp; Champagne duo for Bento, Together, and Involved lockups.</p>
                </div>
              </div>

              <div className="colorway-card">
                <div className="colorway-preview" style={{ background: '#99E1DA' }}>
                  <BaranLogo variant="singleSign" goldFoil style={{ width: 62 }} />
                </div>
                <div className="colorway-info">
                  <h4>Gold Foil Stamp</h4>
                  <p>Reserved for physical envelopes, boxes, velvet displays, and coin cards.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE COLOR PALETTE */}
        <section id="colors" className="section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                03 · Official Color Palette
              </div>
              <h2 className="section-title">Tactile pastels anchored by Charcoal Ink.</h2>
              <p className="section-lead">
                Click any swatch to copy its verified HEX value. High Effect tones lead packaging
                and brand accents, while Low Effect tints create luminous digital surfaces.
              </p>
            </div>

            {/* High Effect */}
            <div className="palette-group">
              <h3 className="palette-group-title">High Effect · Primary Brand Colors</h3>
              <div className="swatch-grid">
                {COLOR_PALETTE.filter((c) => c.tier === 'high').map((swatch) => (
                  <div key={swatch.hex} className="swatch-card">
                    <div
                      className="swatch-color-block"
                      style={{ backgroundColor: swatch.hex, color: swatch.textOnColor }}
                      onClick={() => handleCopyHex(swatch.hex)}
                    >
                      <div className="swatch-top-row">
                        <span className="swatch-role-badge">{swatch.role}</span>
                        <button
                          className="copy-pill"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyHex(swatch.hex);
                          }}
                        >
                          {copiedHex === swatch.hex ? <Check size={13} /> : <Copy size={13} />}
                          {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                        </button>
                      </div>
                      <div className="swatch-name-large">{swatch.name}</div>
                    </div>
                    <div className="swatch-details">
                      <div className="swatch-codes">
                        <span>
                          HEX <strong>{swatch.hex}</strong>
                        </span>
                        <span>
                          RGB <strong>{swatch.rgb}</strong>
                        </span>
                        <span>
                          HSL <strong>{swatch.hsl}</strong>
                        </span>
                      </div>
                      <p className="swatch-usage">{swatch.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Low Effect */}
            <div className="palette-group">
              <h3 className="palette-group-title">Low Effect · Surface &amp; Background Tints</h3>
              <div className="swatch-grid">
                {COLOR_PALETTE.filter((c) => c.tier === 'low').map((swatch) => (
                  <div key={swatch.hex} className="swatch-card">
                    <div
                      className="swatch-color-block"
                      style={{ backgroundColor: swatch.hex, color: swatch.textOnColor }}
                      onClick={() => handleCopyHex(swatch.hex)}
                    >
                      <div className="swatch-top-row">
                        <span className="swatch-role-badge">{swatch.role}</span>
                        <button
                          className="copy-pill"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyHex(swatch.hex);
                          }}
                        >
                          {copiedHex === swatch.hex ? <Check size={13} /> : <Copy size={13} />}
                          {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                        </button>
                      </div>
                      <div className="swatch-name-large">{swatch.name}</div>
                    </div>
                    <div className="swatch-details">
                      <div className="swatch-codes">
                        <span>
                          HEX <strong>{swatch.hex}</strong>
                        </span>
                        <span>
                          RGB <strong>{swatch.rgb}</strong>
                        </span>
                        <span>
                          HSL <strong>{swatch.hsl}</strong>
                        </span>
                      </div>
                      <p className="swatch-usage">{swatch.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contrast & Typography */}
            <div className="palette-group">
              <h3 className="palette-group-title">Contrast &amp; Display Neutrals</h3>
              <div className="swatch-grid">
                {COLOR_PALETTE.filter((c) => c.tier === 'contrast').map((swatch) => (
                  <div key={swatch.hex} className="swatch-card">
                    <div
                      className="swatch-color-block"
                      style={{ backgroundColor: swatch.hex, color: swatch.textOnColor }}
                      onClick={() => handleCopyHex(swatch.hex)}
                    >
                      <div className="swatch-top-row">
                        <span className="swatch-role-badge dark-surface">{swatch.role}</span>
                        <button
                          className="copy-pill dark-surface"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyHex(swatch.hex);
                          }}
                        >
                          {copiedHex === swatch.hex ? <Check size={13} /> : <Copy size={13} />}
                          {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                        </button>
                      </div>
                      <div className="swatch-name-large">{swatch.name}</div>
                    </div>
                    <div className="swatch-details">
                      <div className="swatch-codes">
                        <span>
                          HEX <strong>{swatch.hex}</strong>
                        </span>
                        <span>
                          RGB <strong>{swatch.rgb}</strong>
                        </span>
                        <span>
                          HSL <strong>{swatch.hsl}</strong>
                        </span>
                      </div>
                      <p className="swatch-usage">{swatch.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* On Colors Contrast Matrix */}
            <div className="on-colors-box">
              <div className="on-colors-header">
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', margin: 0 }}>
                    On Colors Accessibility Matrix
                  </h3>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                    Charcoal Ink (#1C1C1C) achieves WCAG AAA legibility across every Baran pastel surface.
                  </p>
                </div>
                <span className="spec-pill">WCAG AAA Compliant</span>
              </div>

              <div className="on-colors-pill">
                <span>Charcoal Ink · Primary On-Color</span>
                <span>#1C1C1C</span>
              </div>

              <div className="on-colors-grid">
                <div className="on-color-cell" style={{ background: '#99E1DA' }}>
                  <span>On Primary · #99E1DA</span>
                  <span className="wcag-tag">11.4:1 AAA</span>
                </div>
                <div className="on-color-cell" style={{ background: '#F0DABC' }}>
                  <span>On Secondary · #F0DABC</span>
                  <span className="wcag-tag">12.9:1 AAA</span>
                </div>
                <div className="on-color-cell" style={{ background: '#E7F8F6' }}>
                  <span>On Low-Effect Primary · #E7F8F6</span>
                  <span className="wcag-tag">15.8:1 AAA</span>
                </div>
                <div className="on-color-cell" style={{ background: '#F9F1E6' }}>
                  <span>On Low-Effect Secondary · #F9F1E6</span>
                  <span className="wcag-tag">15.4:1 AAA</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. GUILLOCHÉ PATTERN & STATIONERY */}
        <section id="guilloche" className="section section-tint-cream">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot gold" />
                04 · Graphic Language &amp; Anti-Counterfeit Guilloché
              </div>
              <h2 className="section-title">Heritage security craft, rendered airy and minimal.</h2>
              <p className="section-lead">
                Overlapping concentric waves, scalloped arches, and braided ribbons protect
                authenticity on certificates, gift cards, packaging flaps, and embossed velvet
                displays.
              </p>
            </div>

            {/* Interactive Guilloché Inspector */}
            <div className="guilloche-inspector">
              <div className="guilloche-canvas">
                <GuillochePattern variant={guillocheMode} />
              </div>
              <div className="guilloche-bar">
                <div>
                  <strong style={{ fontSize: '0.9rem' }}>Arc-Based Guilloché Weave</strong>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    Switch finish treatment to inspect foil and tone-on-tone stationery behavior.
                  </span>
                </div>
                <div className="tab-group">
                  <button
                    className={`tab-btn ${guillocheMode === 'gold-on-mint' ? 'active' : ''}`}
                    onClick={() => setGuillocheMode('gold-on-mint')}
                  >
                    Gold Foil on Mint
                  </button>
                  <button
                    className={`tab-btn ${guillocheMode === 'tone-on-mint' ? 'active' : ''}`}
                    onClick={() => setGuillocheMode('tone-on-mint')}
                  >
                    Tone-on-Tone Mint
                  </button>
                  <button
                    className={`tab-btn ${guillocheMode === 'champagne-on-white' ? 'active' : ''}`}
                    onClick={() => setGuillocheMode('champagne-on-white')}
                  >
                    Champagne on White
                  </button>
                </div>
              </div>
            </div>

            {/* Stationery Certificate Envelope + Gold Coin Gift Card */}
            <div className="stationery-grid">
              <article className="photo-card">
                <div
                  className="photo-frame"
                  style={{ aspectRatio: '16 / 11' }}
                  onClick={() =>
                    setLightbox({
                      src: '/assets/images/stationery-certificate-envelope.jpg',
                      title: 'Certificate of Gold & Invoice Envelope',
                      subtitle: 'Pastel mint & champagne stock with embossed gold-foil B flap seal',
                    })
                  }
                >
                  <img
                    src="/assets/images/stationery-certificate-envelope.jpg"
                    alt="Baran Gold Gallery Certificate of Gold Envelope"
                  />
                  <span className="zoom-hint">
                    <ZoomIn size={16} />
                  </span>
                </div>
                <div className="photo-card-body">
                  <span className="tier-label">Official Stationery · Authenticity</span>
                  <h3>Certificate of Gold &amp; Invoice Suite</h3>
                  <p className="desc">
                    Pastel mint and champagne envelopes framed with fine guilloché arcs along the
                    borders and curved flap. Sealed with an embossed gold-foil B monogram and paired
                    with minimal bilingual certificate typography.
                  </p>
                  <div className="tag-row">
                    <span className="soft-tag">Embossed B Flap Seal</span>
                    <span className="soft-tag">Anti-Counterfeit Arcs</span>
                    <span className="soft-tag">Gold Foil Stamping</span>
                  </div>
                </div>
              </article>

              {/* Gold Coin Gift Card Interactive Specimen */}
              <div className="coin-card-panel">
                <div style={{ textAlign: 'center' }}>
                  <span className="tier-label">Specialty Collateral</span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.6rem',
                      fontWeight: 500,
                      margin: '0.25rem 0 0.35rem',
                    }}
                  >
                    Gold Coin Gift Card
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    Vertical presentation card with scalloped arch overlay and recessed gold coin
                    window.
                  </p>
                </div>

                <div className="coin-gift-card">
                  <div className="coin-arch-border" />
                  <div style={{ zIndex: 2, marginTop: 6 }}>
                    <BaranLogo variant="singleSign" goldFoil style={{ width: 42 }} />
                  </div>

                  <div className="coin-recess" aria-label="Stamped Gold Coin">
                    <BaranLogo variant="singleSign" color="#7D571A" style={{ width: 52 }} />
                  </div>

                  <div className="coin-footer-text">
                    <span>Baran Gold Gallery</span>
                    <small>GOLD COIN GIFT CARD</small>
                  </div>
                </div>

                <div className="tag-row" style={{ justifyContent: 'center', paddingTop: 0 }}>
                  <span className="soft-tag">Scalloped Mint Arch</span>
                  <span className="soft-tag">Recessed B Coin</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PACKAGING ECOSYSTEM */}
        <section id="packaging" className="section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                05 · Packaging Architecture
              </div>
              <h2 className="section-title">Three bespoke tiers from flagship sets to solitaires.</h2>
              <p className="section-lead">
                Every unboxing ritual unites Baran Mint exteriors, gold guilloché trim, and tactile
                velvet interiors tailored to the jewelry silhouette inside. Click any visual to
                inspect details.
              </p>
            </div>

            <div className="editorial-grid-3">
              {PACKAGING_TIERS.map((item) => (
                <article key={item.id} className="photo-card">
                  <div
                    className="photo-frame packaging-aspect"
                    onClick={() =>
                      setLightbox({
                        src: item.image,
                        title: item.title,
                        subtitle: item.subtitle,
                      })
                    }
                  >
                    <img src={item.image} alt={item.title} />
                    <span className="zoom-hint">
                      <ZoomIn size={16} />
                    </span>
                  </div>
                  <div className="photo-card-body">
                    {item.tier && <span className="tier-label">{item.tier}</span>}
                    <h3>{item.title}</h3>
                    <p className="photo-card-subtitle">{item.subtitle}</p>
                    <p className="desc">{item.description}</p>
                    <div className="tag-row">
                      {item.tags.map((tag) => (
                        <span key={tag} className="soft-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. THE SIGNATURE B COLLECTION */}
        <section id="collection" className="section section-tint-mint">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot gold" />
                06 · The Signature B Collection
              </div>
              <h2 className="section-title">When the monogram becomes fine 18K jewelry.</h2>
              <p className="section-lead">
                The fluid Single Sign translates effortlessly from graphic emblem to sculpted yellow
                gold—worn close to the skin in sunlit, natural editorial compositions.
              </p>
            </div>

            <div className="editorial-grid-3">
              {B_COLLECTION_ITEMS.map((item) => (
                <article key={item.id} className="photo-card">
                  <div
                    className="photo-frame portrait-aspect"
                    onClick={() =>
                      setLightbox({
                        src: item.image,
                        title: item.title,
                        subtitle: item.subtitle,
                      })
                    }
                  >
                    <img src={item.image} alt={item.title} />
                    <span className="zoom-hint">
                      <ZoomIn size={16} />
                    </span>
                  </div>
                  <div className="photo-card-body">
                    <h3>{item.title}</h3>
                    <p className="photo-card-subtitle">{item.subtitle}</p>
                    <p className="desc">{item.description}</p>
                    <div className="tag-row">
                      {item.tags.map((tag) => (
                        <span key={tag} className="soft-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. BOUTIQUE DISPLAY SYSTEM & MATERIALS */}
        <section id="boutique" className="section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                07 · Boutique Display System &amp; Materials
              </div>
              <h2 className="section-title">Cloud-inspired velvet props built for personal presentation.</h2>
              <p className="section-lead">
                Modular, rounded suede and velvet forms echo soft clouds and architectural arches—
                allowing boutique associates to lift trays smoothly from showcase to client.
              </p>
            </div>

            <div className="display-featured">
              <article className="photo-card">
                <div
                  className="photo-frame"
                  style={{ aspectRatio: '16 / 9.5' }}
                  onClick={() =>
                    setLightbox({
                      src: DISPLAY_ITEMS[0].image,
                      title: DISPLAY_ITEMS[0].title,
                      subtitle: DISPLAY_ITEMS[0].subtitle,
                    })
                  }
                >
                  <img src={DISPLAY_ITEMS[0].image} alt={DISPLAY_ITEMS[0].title} />
                  <span className="zoom-hint">
                    <ZoomIn size={16} />
                  </span>
                </div>
                <div className="photo-card-body">
                  <span className="tier-label">Full Showcase Architecture</span>
                  <h3>{DISPLAY_ITEMS[0].title}</h3>
                  <p className="desc">{DISPLAY_ITEMS[0].description}</p>
                </div>
              </article>

              <div className="materials-spec-box">
                <div>
                  <span className="tier-label">Included Display Modules</span>
                  <h3>Modular Velvet Suite</h3>
                  <ul className="module-list">
                    <li>
                      <span className="module-bullet" />
                      <span>Curved cream suede bust stands for necklaces and pendants.</span>
                    </li>
                    <li>
                      <span className="module-bullet" />
                      <span>Sculpted minimalist hand prop for signature chain bracelets.</span>
                    </li>
                    <li>
                      <span className="module-bullet" />
                      <span>Deep charcoal velvet ring slot trays for maximum 18K gold contrast.</span>
                    </li>
                    <li>
                      <span className="module-bullet" />
                      <span>Soft cylindrical T-bars and padded mint cushions for bangles.</span>
                    </li>
                    <li>
                      <span className="module-bullet" />
                      <span>Braided gold-foil arc trim embossed along arched velvet edges.</span>
                    </li>
                  </ul>
                </div>

                <div className="tag-row" style={{ paddingTop: 0 }}>
                  <span className="soft-tag">Travertine Marble</span>
                  <span className="soft-tag">Plush Suede</span>
                  <span className="soft-tag">Gold Embossing</span>
                </div>
              </div>
            </div>

            <div className="display-secondary-grid">
              {DISPLAY_ITEMS.slice(1).map((item) => (
                <article key={item.id} className="photo-card">
                  <div
                    className="photo-frame packaging-aspect"
                    onClick={() =>
                      setLightbox({
                        src: item.image,
                        title: item.title,
                        subtitle: item.subtitle,
                      })
                    }
                  >
                    <img src={item.image} alt={item.title} />
                    <span className="zoom-hint">
                      <ZoomIn size={16} />
                    </span>
                  </div>
                  <div className="photo-card-body">
                    <h3>{item.title}</h3>
                    <p className="photo-card-subtitle">{item.subtitle}</p>
                    <p className="desc">{item.description}</p>
                    <div className="tag-row">
                      {item.tags.map((tag) => (
                        <span key={tag} className="soft-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. UI COMPONENTS, GUIDELINES & ASSET DOWNLOADS */}
        <section id="guidelines" className="section section-tint-cream">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">
                <span className="eyebrow-dot gold" />
                08 · Digital UI Components &amp; Usage Guidelines
              </div>
              <h2 className="section-title">Consistent elegance across every digital &amp; print frame.</h2>
              <p className="section-lead">
                Standardized Product Card View components and clear Do’s &amp; Don’ts keep Baran
                Gold Gallery unmistakable across e-commerce, social campaigns, and boutique print.
              </p>
            </div>

            {/* Interactive Product Card View (Pages 10 & 11 of PDF) */}
            <div className="ui-showcase-grid">
              <div className="product-card-demo">
                <div className="product-card-media">
                  <img
                    src={
                      cardTheme === 'mint'
                        ? '/assets/images/packaging-ring-box.jpg'
                        : '/assets/images/jewelry-bracelet-linen.jpg'
                    }
                    alt="Baran Product Card Preview"
                  />
                  <div className="product-card-watermark">
                    <BaranLogo variant="singleSign" color="#FFFFFF" style={{ width: '100%' }} />
                  </div>
                </div>
                <div
                  className="product-card-footer"
                  style={{
                    backgroundColor: cardTheme === 'mint' ? '#E7F8F6' : '#F9F1E6',
                  }}
                >
                  <BaranLogo variant="typefaceEn" color="#1C1C1C" style={{ height: 22, width: 'auto' }} />
                  <BaranLogo variant="typefaceFa" color="#1C1C1C" style={{ height: 26, width: 'auto' }} />
                </div>
              </div>

              <div>
                <span className="tier-label">Signature E-Commerce Component</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.1rem',
                    fontWeight: 500,
                    margin: '0.35rem 0 0.85rem',
                    lineHeight: 1.15,
                  }}
                >
                  Product Card View
                </h3>
                <p style={{ color: 'var(--ink-muted)', margin: '0 0 1.35rem', lineHeight: 1.72 }}>
                  Rounded product photography carries the Pure White Single Sign (<code>B</code>)
                  watermark cleanly in the top-left corner. Below, a matching Low-Effect footer (
                  <code>#E7F8F6</code> for cool mint styling or <code>#F9F1E6</code> for warm cream
                  styling) balances the Latin wordmark on the left and Persian calligraphy on the
                  right in Charcoal Ink (<code>#1C1C1C</code>).
                </p>

                <div className="tab-group">
                  <button
                    className={`tab-btn ${cardTheme === 'mint' ? 'active' : ''}`}
                    onClick={() => setCardTheme('mint')}
                  >
                    Cool Mint Footer (#E7F8F6)
                  </button>
                  <button
                    className={`tab-btn ${cardTheme === 'cream' ? 'active' : ''}`}
                    onClick={() => setCardTheme('cream')}
                  >
                    Warm Cream Footer (#F9F1E6)
                  </button>
                </div>
              </div>
            </div>

            {/* Do's and Don'ts */}
            <div className="guidelines-grid">
              <div className="guideline-box do">
                <div className="guideline-header">
                  <CheckCircle2 size={22} color="#5CB7AE" />
                  <h3>Do&apos;s · Brand Standards</h3>
                </div>
                <ul className="guideline-list">
                  {DOS_LIST.map((item) => (
                    <li key={item}>
                      <Check size={16} color="#5CB7AE" style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="guideline-box dont">
                <div className="guideline-header">
                  <XCircle size={22} color="#C87979" />
                  <h3>Don&apos;ts · Usage Restrictions</h3>
                </div>
                <ul className="guideline-list">
                  {DONTS_LIST.map((item) => (
                    <li key={item}>
                      <XCircle size={16} color="#C87979" style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Official Asset Downloads */}
            <div id="assets" style={{ scrollMarginTop: 96 }}>
              <div className="section-header" style={{ marginBottom: '2.25rem' }}>
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  09 · Official Vector Asset Library
                </div>
                <h2 className="section-title">Download master logos in SVG &amp; PDF.</h2>
                <p className="section-lead">
                  Production-ready vector files exported directly from the official Baran Gold
                  Gallery master files in both Charcoal Black and Pure White colorways.
                </p>
              </div>

              <div className="assets-grid">
                {ASSET_PACKAGES.map((pkg) => (
                  <div key={pkg.id} className="asset-card">
                    <div className="asset-preview-split">
                      <div className="asset-preview-half light">
                        <BaranLogo
                          variant={pkg.id}
                          color="#1C1C1C"
                          style={{
                            maxHeight: 62,
                            maxWidth: 145,
                            width: 'auto',
                            height: 'auto',
                          }}
                        />
                      </div>
                      <div className="asset-preview-half dark">
                        <BaranLogo
                          variant={pkg.id}
                          color="#FFFFFF"
                          style={{
                            maxHeight: 62,
                            maxWidth: 145,
                            width: 'auto',
                            height: 'auto',
                          }}
                        />
                      </div>
                    </div>

                    <div className="asset-card-body">
                      <h4>{pkg.name}</h4>
                      <p className="asset-card-sub">{pkg.subtitle}</p>
                      <p>{pkg.usage}</p>
                      <div className="download-btn-row">
                        <a href={pkg.svgBlack} download className="dl-pill">
                          <Download size={12} /> Black SVG
                        </a>
                        <a href={pkg.svgWhite} download className="dl-pill">
                          <Download size={12} /> White SVG
                        </a>
                        <a href={pkg.pdfBlack} download className="dl-pill">
                          <FileText size={12} /> Black PDF
                        </a>
                        <a href={pkg.pdfWhite} download className="dl-pill">
                          <FileText size={12} /> White PDF
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="master-pdf-banner">
                <div>
                  <span className="tier-label">Reference Archive</span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.65rem',
                      fontWeight: 500,
                      margin: '0.2rem 0 0.25rem',
                    }}
                  >
                    Original Brandbook Presentation Deck (PDF)
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                    Includes the original 12-page identity presentation, construction plates, and
                    bento reference sheets.
                  </p>
                </div>
                <a
                  href="/assets/logos/pdf/Baran-Gold-Gallery-Original-Brandbook.pdf"
                  download
                  className="btn-primary"
                >
                  <Download size={15} />
                  Download Original PDF
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <BaranLogo variant="singleSign" color="#99E1DA" style={{ height: 30, width: 'auto' }} />
            <div>
              <strong style={{ fontSize: '0.92rem', display: 'block' }}>Baran Gold Gallery</strong>
              <span className="footer-note">Comprehensive Brand Identity &amp; Visual Guidelines · v2.0</span>
            </div>
          </div>

          <span className="footer-note">
            English Edition · Calm Pastel Luxury · Sculpted 18K Gold
          </span>
        </div>
      </footer>

      <Lightbox
        src={lightbox?.src ?? null}
        title={lightbox?.title ?? ''}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />

      {copiedHex && (
        <div className="copy-toast" role="status">
          <Check size={14} color="#99E1DA" />
          Copied {copiedHex} to clipboard
        </div>
      )}
    </>
  );
}

export default App;
