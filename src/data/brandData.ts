export interface ColorSwatch {
  name: string;
  role: string;
  tier: 'high' | 'low' | 'contrast';
  hex: string;
  rgb: string;
  hsl: string;
  usage: string;
  textOnColor: string;
  wcagRatio?: string;
}

export const COLOR_PALETTE: ColorSwatch[] = [
  {
    name: 'Baran Mint',
    role: 'Primary · High Effect',
    tier: 'high',
    hex: '#99E1DA',
    rgb: '153, 225, 218',
    hsl: '174°, 54%, 74%',
    usage: 'Key UI elements, packaging exteriors, Persian lockups, buttons, and signature gift bags.',
    textOnColor: '#1C1C1C',
    wcagRatio: '11.4:1',
  },
  {
    name: 'Baran Champagne',
    role: 'Secondary · High Effect',
    tier: 'high',
    hex: '#F0DABC',
    rgb: '240, 218, 188',
    hsl: '34°, 64%, 84%',
    usage: 'Complementary accents, interior suede linings, English lockups, and warm highlights.',
    textOnColor: '#1C1C1C',
    wcagRatio: '12.9:1',
  },
  {
    name: 'Soft Mint Tint',
    role: 'Primary · Low Effect',
    tier: 'low',
    hex: '#E7F8F6',
    rgb: '231, 248, 246',
    hsl: '174°, 54%, 94%',
    usage: 'Cool product card footers, editorial info containers, and airy section backgrounds.',
    textOnColor: '#1C1C1C',
    wcagRatio: '15.8:1',
  },
  {
    name: 'Soft Cream Tint',
    role: 'Secondary · Low Effect',
    tier: 'low',
    hex: '#F9F1E6',
    rgb: '249, 241, 230',
    hsl: '34°, 64%, 94%',
    usage: 'Warm product card footers, stationery paper stock, and subtle tactile surfaces.',
    textOnColor: '#1C1C1C',
    wcagRatio: '15.4:1',
  },
  {
    name: 'Charcoal Ink',
    role: 'Primary Typography · On Colors',
    tier: 'contrast',
    hex: '#1C1C1C',
    rgb: '28, 28, 28',
    hsl: '0°, 0%, 11%',
    usage: 'Primary text, iconography, and monochrome logotypes across all brand light and pastel surfaces.',
    textOnColor: '#FFFFFF',
  },
  {
    name: 'Deep Velvet Slate',
    role: 'Jewelry Contrast Accent',
    tier: 'contrast',
    hex: '#162B30',
    rgb: '22, 43, 48',
    hsl: '192°, 37%, 14%',
    usage: 'Reserved strictly for luxury ring box interiors and velvet display trays to maximize 18K gold brilliance.',
    textOnColor: '#FFFFFF',
  },
];

export interface GalleryItem {
  id: string;
  tier?: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
}

export const PACKAGING_TIERS: GalleryItem[] = [
  {
    id: 'standup-box',
    tier: 'Tier 01 · Flagship',
    title: 'Stand-Up Luxury Set Box',
    subtitle: 'Architectural Multi-Door Presentation',
    description:
      'Multi-door architectural presentation box featuring a scalloped top crown, semicircular interlocking side doors mirroring the envelope seal, cream velvet interior bust, and matching Baran Mint gift bag.',
    image: '/assets/images/packaging-standup-box.jpg',
    tags: ['Scalloped Crown', 'Cream Suede Bust', 'Gold Foil Guilloché'],
  },
  {
    id: 'flat-box',
    tier: 'Tier 02 · Everyday Gifting',
    title: 'Flat Minimal Set Box',
    subtitle: 'Sleek Single-Layer Keepsake',
    description:
      'Low-profile single-layer presentation box with the signature curved interlocking B-monogram flap and delicate gold guilloché trim—crafted for effortless gifting without vertical bulk.',
    image: '/assets/images/packaging-flat-box.jpg',
    tags: ['Interlocking Flap', 'Champagne Velvet', 'Ribbon Pull Tab'],
  },
  {
    id: 'ring-box',
    tier: 'Tier 03 · High Contrast',
    title: 'Signature Ring Box',
    subtitle: 'Patterned Exterior & Deep Velvet Core',
    description:
      'Exterior wrapped in pastel mint textured stock embossed with gold guilloché arcs; interior lined in deep slate velvet to give minimalist 18K gold rings dramatic optical contrast and brilliance.',
    image: '/assets/images/packaging-ring-box.jpg',
    tags: ['Deep Velvet Interior', 'Gold Arc Embossing', 'Solitaire Focus'],
  },
];

export const B_COLLECTION_ITEMS: GalleryItem[] = [
  {
    id: 'pendant-necklace',
    title: 'Signature B Pendant Necklace',
    subtitle: 'Sculpted 18K Yellow Gold · Collarbone Drop',
    description:
      'The single-sign monogram translated directly into fine sculpted 18K yellow gold, suspended on a delicate cable chain that rests gracefully at the collarbone.',
    image: '/assets/images/jewelry-necklace-editorial.jpg',
    tags: ['18K Yellow Gold', 'Fluid Monogram', 'Everyday Elegance'],
  },
  {
    id: 'bracelet-editorial',
    title: 'Signature B Chain Bracelet',
    subtitle: 'Integrated Centerpiece · Editorial Styling',
    description:
      'Minimalist fine wrist chain integrating the organic double-curve B emblem as a continuous horizontal link—balancing sculptural clarity with skin-soft comfort.',
    image: '/assets/images/jewelry-bracelet-editorial.jpg',
    tags: ['Horizontal Link', 'High-Polish Finish', 'Bespoke Hallmarking'],
  },
  {
    id: 'bracelet-linen',
    title: 'Natural Light & Tactile Poise',
    subtitle: 'Art Direction · Warm Linen & Soft Shadows',
    description:
      'Editorial photography pairs natural sunlight, warm unbleached linen, and soft organic shadows—reinforcing Baran’s serene departure from heavy dark jewelry tropes.',
    image: '/assets/images/jewelry-bracelet-linen.jpg',
    tags: ['Natural Daylight', 'Warm Linen', 'Minimal Composition'],
  },
];

export const DISPLAY_ITEMS: GalleryItem[] = [
  {
    id: 'display-full',
    title: 'Cloud-Inspired Modular Showcase',
    subtitle: 'Complete Boutique Window Architecture',
    description:
      'Soft, pillowy velvet forms resembling clouds and gentle arches—engineered as modular lifts so boutique associates can effortlessly bring individual trays directly to clients.',
    image: '/assets/images/display-full-system.jpg',
    tags: ['Modular Lifts', 'Arched Backdrops', 'Travertine Base'],
  },
  {
    id: 'display-arch',
    title: 'Arched Backdrop & Bust Pairing',
    subtitle: 'Mint Velvet, Cream Suede & Braided Foil',
    description:
      'Curved cream bust stands paired with Baran Mint arched backdrops embossed with braided gold-foil waves, a padded bangle cushion, and a removable deep-velvet ring tray.',
    image: '/assets/images/display-arch-set.jpg',
    tags: ['Braided Gold Trim', 'Curved Bust', 'Bangle Cushion'],
  },
  {
    id: 'display-macro',
    title: 'Tactile Materiality & Embossing',
    subtitle: 'Macro Suede, Velvet & Gold Foil Detail',
    description:
      'Close-up craftsmanship study revealing fine plush suede textures, crisp gold-foil guilloché ribbon embossing, slanted mint earring wedges, and deep charcoal velvet ring slots.',
    image: '/assets/images/display-macro-velvet.jpg',
    tags: ['Fine Suede', 'Foil Stamping', 'Ring Slot Channels'],
  },
];

export const DOS_LIST = [
  'Maintain original vector proportions across all print and digital applications.',
  'Preserve clear space around every lockup equal to at least the height of lowercase "a".',
  'Use Charcoal Ink (#1C1C1C) for primary typography across all brand pastel and white surfaces.',
  'Pair Baran Mint (#99E1DA) and Baran Champagne (#F0DABC) with generous white breathing room.',
  'Use Pure White (#FFFFFF) logos exclusively over textured velvet photography or deep contrast fields.',
  'Reserve metallic Gold Foil stamping for physical luxury collateral, certificates, and velvet displays.',
];

export const DONTS_LIST = [
  'Never stretch, skew, rotate, or alter the stroke weight of any monogram or wordmark.',
  'Never apply neon, oversaturated, or off-palette colors to the Baran identity marks.',
  'Never place dark or pastel logos over busy photography without proper tonal contrast.',
  'Never rearrange, resize, or separate the locked proportions of the Together or Overlapping marks.',
  'Never add drop shadows, heavy outlines, or glossy bevels to flat digital logo variants.',
  'Never use Deep Velvet Slate as a general website background—reserve it for jewelry display contrast.',
];

export interface AssetPackage {
  id: 'singleSign' | 'typefaceEn' | 'typefaceFa' | 'together';
  name: string;
  subtitle: string;
  usage: string;
  svgBlack: string;
  svgWhite: string;
  pdfBlack: string;
  pdfWhite: string;
}

export const ASSET_PACKAGES: AssetPackage[] = [
  {
    id: 'singleSign',
    name: 'Single Sign (Monogram)',
    subtitle: 'Cloud + B Emblem · 160 × 160',
    usage: 'Social avatars, favicons, jewelry hallmarks, wax seals, envelope flaps, product watermarks.',
    svgBlack: '/assets/logos/svg/Baran - Single Sign - EN - Black.svg',
    svgWhite: '/assets/logos/svg/Baran - Single Sign - EN - White.svg',
    pdfBlack: '/assets/logos/pdf/Baran - Single Sign - EN - Black.pdf',
    pdfWhite: '/assets/logos/pdf/Baran - Single Sign - EN - White.pdf',
  },
  {
    id: 'typefaceEn',
    name: 'English Typeface',
    subtitle: 'Baran Latin Wordmark · 440 × 160',
    usage: 'English website headers, product tags, international collateral, and card footers.',
    svgBlack: '/assets/logos/svg/Baran - TypeFace - EN - Black.svg',
    svgWhite: '/assets/logos/svg/Baran - TypeFace - EN - White.svg',
    pdfBlack: '/assets/logos/pdf/Baran - TypeFace - EN - Black.pdf',
    pdfWhite: '/assets/logos/pdf/Baran - TypeFace - EN - White.pdf',
  },
  {
    id: 'typefaceFa',
    name: 'Persian Typeface',
    subtitle: 'Calligraphic Wordmark · 160 × 160',
    usage: 'Persian touchpoints, local print collateral, boutique catalogs, and bilingual pairings.',
    svgBlack: '/assets/logos/svg/Baran - TypeFace - FA - Black.svg',
    svgWhite: '/assets/logos/svg/Baran - TypeFace - FA - White.svg',
    pdfBlack: '/assets/logos/pdf/Baran - TypeFace - FA - Black.pdf',
    pdfWhite: '/assets/logos/pdf/Baran - TypeFace - FA - White.pdf',
  },
  {
    id: 'together',
    name: 'Together (Stacked)',
    subtitle: 'Bilingual Master Lockup · 400 × 300',
    usage: 'Brandbook covers, official stationery, Gold Certificates, and flagship boutique signage.',
    svgBlack: '/assets/logos/svg/Baran - Together - Black.svg',
    svgWhite: '/assets/logos/svg/Baran - Together - White.svg',
    pdfBlack: '/assets/logos/pdf/Baran - Together - Black.pdf',
    pdfWhite: '/assets/logos/pdf/Baran - Together - White.pdf',
  },
];
