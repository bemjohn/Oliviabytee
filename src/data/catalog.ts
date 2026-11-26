import { Product, WigCustomization } from '../types/store';

export const USD_TO_NGN_RATE = 1480;

export const DEFAULT_CUSTOMIZATION: WigCustomization = {
  length: 22,
  density: 180,
  laceType: 'hd_swiss',
  capSize: 'medium',
  bleachedKnots: true,
  prePluckedBabyHairs: true,
  elasticBandAttached: true,
  laceTint: 'light_brown',
};

export const LENGTH_PRICE_DELTAS_NGN: Record<number, number> = {
  10: -60000,
  12: -45000,
  14: -35000,
  18: -15000,
  22: 0,
  26: 45000,
  30: 85000,
  32: 120000,
};

export const DENSITY_PRICE_DELTAS_NGN: Record<number, number> = {
  150: -20000,
  180: 0,
  200: 30000,
  250: 65000,
  300: 105000,
};

export const LACE_PRICE_DELTAS_NGN: Record<string, number> = {
  hd_swiss: 0,
  frontal_13x4: 15000,
  frontal_13x6: 35000,
  closure_5x5: -25000,
};

export function calculateCustomWigPriceNGN(
  basePriceNGN: number,
  customization: WigCustomization
): number {
  const lengthDelta = LENGTH_PRICE_DELTAS_NGN[customization.length] || 0;
  const densityDelta = DENSITY_PRICE_DELTAS_NGN[customization.density] || 0;
  const laceDelta = LACE_PRICE_DELTAS_NGN[customization.laceType] || 0;
  return Math.max(150000, basePriceNGN + lengthDelta + densityDelta + laceDelta);
}

export function convertNGNToUSD(priceNGN: number): number {
  return Math.round(priceNGN / USD_TO_NGN_RATE);
}

export const PRODUCTS: Product[] = [
  {
    id: 'wig-glueless-bob',
    name: 'Glueless Bone Straight 4x4 Pre-Plucked Unit',
    tagline: 'Precision sleek bob, middle part, pre-cut 4x4 HD closure & zero-glue grip',
    category: 'wigs',
    basePriceNGN: 385000,
    basePriceUSD: 260,
    image: '/assets/products/client_glueless_bob_4x4.png',
    gallery: [
      '/assets/products/client_glueless_bob_4x4.png',
      '/assets/products/client_quality_bone_straight.png',
      '/assets/products/client_chestnut_bone_straight.png',
    ],
    description:
      'Engineered for instant 30-second glueless wear. Features a salon-precision blunt bob cut with double-drawn raw bone straight hair and a pre-cut 4x4 HD closure that melts invisibly against all skin tones. Zero glue, gel, or salon visit required.',
    donorOrigin: 'Single Donor · Raw Vietnamese Virgin',
    texture: 'Bone Straight Blunt Bob',
    isCustomizableWig: true,
    badge: 'Glueless Ready',
    tags: ['bone-straight', 'single-donor-hair', 'glueless-wigs'],
    rating: 4.98,
    reviewsCount: 184,
  },
  {
    id: 'wig-quality-straight',
    name: 'Quality Bone Straight Raw Hair Unit',
    tagline: 'Glass-shine double-drawn raw hair on invisible melted HD Swiss lace',
    category: 'wigs',
    basePriceNGN: 495000,
    basePriceUSD: 335,
    image: '/assets/products/client_quality_bone_straight.png',
    gallery: [
      '/assets/products/client_quality_bone_straight.png',
      '/assets/products/client_chestnut_bone_straight.png',
      '/assets/products/client_glueless_bob_4x4.png',
    ],
    description:
      'Our signature double-drawn raw bone straight crown. 100% single-donor cuticle-aligned raw hair with thick ends from root to tip. Features hand-ventilated micro-plucked baby hairs on 0.04mm HD Swiss lace with invisible micro-bleached knots.',
    donorOrigin: 'Single Donor · Raw Vietnamese Hair',
    texture: 'Raw Bone Straight (Double Drawn)',
    isCustomizableWig: true,
    badge: 'Signature Crown',
    tags: ['bone-straight', 'single-donor-hair'],
    rating: 5.0,
    reviewsCount: 246,
  },
  {
    id: 'wig-chestnut-straight',
    name: 'Signature Chestnut Bone Straight Unit',
    tagline: 'Rich warm chocolate chestnut tone, ultra-silky raw straight texture',
    category: 'wigs',
    basePriceNGN: 520000,
    basePriceUSD: 350,
    image: '/assets/products/client_chestnut_bone_straight.png',
    gallery: [
      '/assets/products/client_chestnut_bone_straight.png',
      '/assets/products/client_quality_bone_straight.png',
      '/assets/products/client_bodywave_unit.png',
    ],
    description:
      'Flawlessly toned in an artisanal warm chocolate chestnut brown. Premium raw donor hair conditioned with natural luster and flat-iron memory that withstands humidity without frizzing. Finished with an undetectable melted hairline.',
    donorOrigin: 'Single Donor · Raw Cambodian / Vietnamese',
    texture: 'Chestnut Brown Bone Straight',
    isCustomizableWig: true,
    badge: 'Couture Color',
    tags: ['bone-straight', 'single-donor-hair'],
    rating: 4.96,
    reviewsCount: 132,
  },
  {
    id: 'wig-bodywave-glam',
    name: 'Hollywood Glamour Body Wave Unit',
    tagline: 'Cascading high-volume S-waves on hand-ventilated HD frontal lace',
    category: 'wigs',
    basePriceNGN: 465000,
    basePriceUSD: 315,
    image: '/assets/products/client_bodywave_unit.png',
    gallery: [
      '/assets/products/client_bodywave_unit.png',
      '/assets/products/client_quality_bone_straight.png',
      '/assets/products/client_glueless_bob_4x4.png',
    ],
    description:
      'High-definition glamour body wave unit crafted with premium double-drawn raw bundles. The voluptuous S-wave pattern bounces back effortlessly after every wash without chemical processing. Complete with custom pre-plucked perimeter and melted ear-to-ear HD frontal.',
    donorOrigin: 'Single Donor · Cambodian Raw',
    texture: 'Glamour Body Wave',
    isCustomizableWig: true,
    badge: 'Bodywave Best Seller',
    tags: ['bodywave-wigs', 'single-donor-hair'],
    rating: 4.99,
    reviewsCount: 218,
  },
  // New collection placeholder products. Imagery reuses existing wave/curl
  // assets until dedicated studio photos are uploaded in the Atelier Manager.
  {
    id: 'wig-deepwave-glam',
    name: 'Deepwave Glamour Raw Hair Unit',
    tagline: 'Defined deep S-waves with mirror shine on melted HD Swiss lace',
    category: 'wigs',
    basePriceNGN: 475000,
    basePriceUSD: 321,
    image: '/assets/images/raw_donor_waves_1793882680855.jpg',
    gallery: [
      '/assets/images/raw_donor_waves_1793882680855.jpg',
      '/assets/products/client_bodywave_unit.png',
    ],
    description:
      'A deep, sculpted wave pattern with high-shine raw luster and resilient bounce. Hand-finished on a pre-plucked HD Swiss lace perimeter for a seamless, natural hairline.',
    donorOrigin: 'Single Donor · Raw Vietnamese Hair',
    texture: 'Deep Wave',
    isCustomizableWig: true,
    badge: 'Deepwave Edit',
    tags: ['deepwave-wigs', 'single-donor-hair'],
    rating: 4.95,
    reviewsCount: 74,
  },
  {
    id: 'wig-vietnamese-bouncy-curls',
    name: 'Vietnamese Bouncy Curls Raw Hair Unit',
    tagline: 'Spring-loaded bouncy curls with airy volume and glossy raw luster',
    category: 'wigs',
    basePriceNGN: 465000,
    basePriceUSD: 314,
    image: '/assets/images/hero_right_curly_1793716394156.jpg',
    imagePosition: '95% center',
    gallery: [
      '/assets/images/hero_right_curly_1793716394156.jpg',
      '/assets/images/hero_kinky_curly_1793714596835.jpg',
    ],
    description:
      'Lush Vietnamese bouncy curls with a soft, springy pattern that holds its shape wash after wash. Cut from single-donor raw hair and finished with a pre-plucked, melt-ready hairline.',
    donorOrigin: 'Single Donor · Raw Vietnamese Hair',
    texture: 'Vietnamese Bouncy Curls',
    isCustomizableWig: true,
    badge: 'Bouncy Curls',
    tags: ['vietnamese-bouncy-curls', 'single-donor-hair', 'coils'],
    rating: 4.97,
    reviewsCount: 91,
  },
  {
    id: 'wig-pixie-curls',
    name: 'Pixie Curls Raw Hair Unit',
    tagline: 'Petite spring coils with a soft, featherlight halo',
    category: 'wigs',
    basePriceNGN: 395000,
    basePriceUSD: 267,
    image: '/assets/categories/collection_coils.jpg',
    gallery: [
      '/assets/categories/collection_coils.jpg',
      '/assets/images/hero_right_curly_1793716394156.jpg',
    ],
    description:
      'A compact pixie-curl pattern with delicate definition and effortless volume. Crafted from raw single-donor hair for a light, airy finish that moves naturally.',
    donorOrigin: 'Single Donor · Raw Cambodian Hair',
    texture: 'Pixie Curls',
    isCustomizableWig: true,
    badge: 'Pixie Edit',
    tags: ['pixie-curls', 'single-donor-hair', 'coils'],
    rating: 4.93,
    reviewsCount: 68,
  },
  {
    id: 'wig-burmese-curls',
    name: 'Burmese Curls Raw Hair Unit',
    tagline: 'Tight, glossy Burmese coils with regal density and bounce',
    category: 'wigs',
    basePriceNGN: 485000,
    basePriceUSD: 328,
    image: '/assets/images/hero_kinky_curly_1793714596835.jpg',
    gallery: [
      '/assets/images/hero_kinky_curly_1793714596835.jpg',
      '/assets/categories/collection_coils.jpg',
    ],
    description:
      'Rich, tightly formed Burmese curls with a luminous raw-hair finish and lasting elasticity. Handcrafted on a breathable HD lace cap for comfortable, natural-looking wear.',
    donorOrigin: 'Single Donor · Burmese Raw Hair',
    texture: 'Burmese Curls',
    isCustomizableWig: true,
    badge: 'Burmese Coils',
    tags: ['burmese-curls', 'single-donor-hair', 'coils'],
    rating: 4.98,
    reviewsCount: 103,
  },
  {
    id: 'frontal-invisible-hd',
    name: 'Invisible HD Lace Closure/Frontal Unit',
    tagline: '13x6 Melt-On-Skin HD Lace with micro-bleached knots',
    category: 'frontals',
    basePriceNGN: 185000,
    basePriceUSD: 125,
    image: '/assets/images/hd_lace_frontal_1793713503183.jpg',
    gallery: [
      '/assets/images/hd_lace_frontal_1793713503183.jpg',
      '/assets/products/client_quality_bone_straight.png',
    ],
    description:
      'Ultra-thin 0.04mm Swiss HD lace that dissolves completely against every melanin tone without harsh glue lines. Ventilated hair by hair for undetectable parting.',
    donorOrigin: 'Raw Hair Hand-Knotted',
    texture: 'Natural Straight / Natural Wave',
    isCustomizableWig: false,
    badge: 'Invisible Melt',
    tags: ['frontals', 'natural-straight-hair'],
    rating: 4.88,
    reviewsCount: 88,
  },
  {
    id: 'bundle-single-donor-studio',
    name: 'Single Donor Raw Bundle Studio Set',
    tagline: '300g pure unprocessed single donor bundles for custom install',
    category: 'bundles',
    basePriceNGN: 380000,
    basePriceUSD: 258,
    image: '/assets/images/hero_body_wave_1793714596666.jpg',
    gallery: [
      '/assets/images/hero_body_wave_1793714596666.jpg',
      '/assets/products/client_quality_bone_straight.png',
    ],
    description:
      'Three full 100g bundles of raw single-donor hair with organic cuticles. Takes bleach up to 613 platinum blonde without losing elasticity.',
    donorOrigin: 'Single Donor · Vietnamese Raw Hair Bundles',
    texture: 'Natural Luster Wavy / Straight',
    isCustomizableWig: false,
    badge: 'Pure Raw',
    tags: ['bundles', 'single-donor-hair', 'natural-straight-hair'],
    rating: 4.92,
    reviewsCount: 65,
  },
  {
    id: 'care-royal-elixir',
    name: 'Royal Botanical Raw Hair Elixir',
    tagline: '30ml cold-pressed argan & camellia oil for 3+ years raw wig longevity',
    category: 'care',
    basePriceNGN: 35000,
    basePriceUSD: 24,
    image: '/assets/images/luxury_hair_elixir_1793713502926.jpg',
    gallery: [
      '/assets/images/luxury_hair_elixir_1793713502926.jpg',
    ],
    description:
      'Weightless botanical blend that penetrates the raw hair cortex. Eliminates frizz in Lagos humidity without weighing down fine lace strands.',
    donorOrigin: 'Artisanal Organic Formulation',
    texture: 'Golden Serum Drops',
    isCustomizableWig: false,
    badge: 'Studio Essential',
    tags: ['care'],
    rating: 4.97,
    reviewsCount: 310,
  },
];
