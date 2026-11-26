import type { Product } from '../types/store';

export interface CategoryData {
  id: string;
  name: string;
  image: string;
  imagePosition?: string;
  targetCategory?: string;
}

export interface ShopCategory {
  id: string;
  label: string;
}

export interface CircularHighlight {
  id: string;
  title: string;
  image: string;
  imagePosition?: string;
  targetCategory?: string;
}

/**
 * Legacy collection slugs kept as aliases so old bookmarks, CMS target values,
 * and previously stored browser/server data continue to resolve correctly.
 */
export const CATEGORY_ALIASES: Record<string, string> = {
  'hair-donor': 'single-donor-hair',
  'virgin-hair': 'natural-straight-hair',
  'raw-hair-wigs': 'single-donor-hair',
  'wig-dq': 'bodywave-wigs',
  'hd-swiss-frontals': 'frontals',
  'hd-lace-closure-frontal': 'frontals',
};

/**
 * Collections retired by the client. Stored CMS records using these ids are
 * dropped during migration so they never resurface in the storefront.
 */
export const REMOVED_CATEGORY_IDS: string[] = [
  'wigs',
  'raw-hair-wigs',
  'raw-hair-wig',
];

export function normalizeCategoryId(categoryId: string): string {
  return CATEGORY_ALIASES[categoryId] ?? categoryId;
}

/** Canonical label for a collection id (undefined for unknown/custom ids). */
export function getCategoryLabel(categoryId: string): string | undefined {
  const normalizedId = normalizeCategoryId(categoryId);
  if (normalizedId === 'all') return undefined;
  return SHOP_CATEGORIES.find((category) => category.id === normalizedId)?.label;
}

/** Shop filter tabs. Keep this as the single source of truth for filter labels. */
export const SHOP_CATEGORIES: ShopCategory[] = [
  { id: 'all', label: 'All Creations' },
  { id: 'bone-straight', label: 'Bone Straight' },
  { id: 'single-donor-hair', label: 'Single Donor Hair' },
  { id: 'natural-straight-hair', label: 'Natural Straight Hair' },
  { id: 'bodywave-wigs', label: 'Bodywave Wigs' },
  { id: 'deepwave-wigs', label: 'Deepwave Wigs' },
  { id: 'vietnamese-bouncy-curls', label: 'Vietnamese Bouncy Curls' },
  { id: 'pixie-curls', label: 'Pixie Curls' },
  { id: 'burmese-curls', label: 'Burmese Curls' },
  { id: 'frontals', label: 'HD Lace Closure/Frontal' },
  { id: 'glueless-wigs', label: 'Glueless Wigs' },
  { id: 'coils', label: 'Coils' },
  { id: 'bundles', label: 'Raw Bundles' },
  { id: 'care', label: 'Hair Maintenance Kit' },
];

/** Collections shown in the navbar dropdown and the homepage collection cards. */
export const COLLECTION_ITEMS: ShopCategory[] = [...SHOP_CATEGORIES];

/**
 * Homepage "Signature Collections" cards and CMS category records.
 * Images are existing, valid assets; replace them in the Atelier Manager
 * when dedicated collection photography is ready.
 */
export const DEFAULT_CATEGORIES: CategoryData[] = [
  {
    id: 'bone-straight',
    name: 'Bone Straight',
    image: '/assets/products/client_quality_bone_straight.png',
    targetCategory: 'bone-straight',
  },
  {
    id: 'single-donor-hair',
    name: 'Single Donor Hair',
    image: '/assets/products/client_chestnut_bone_straight.png',
    targetCategory: 'single-donor-hair',
  },
  {
    id: 'natural-straight-hair',
    name: 'Natural Straight Hair',
    image: '/assets/images/virgin_raw_hair_1793882694919.jpg',
    targetCategory: 'natural-straight-hair',
  },
  {
    id: 'bodywave-wigs',
    name: 'Bodywave Wigs',
    image: '/assets/products/client_bodywave_unit.png',
    targetCategory: 'bodywave-wigs',
  },
  {
    id: 'deepwave-wigs',
    name: 'Deepwave Wigs',
    image: '/assets/images/raw_donor_waves_1793882680855.jpg',
    targetCategory: 'deepwave-wigs',
  },
  {
    id: 'vietnamese-bouncy-curls',
    name: 'Vietnamese Bouncy Curls',
    image: '/assets/images/hero_right_curly_1793716394156.jpg',
    imagePosition: '95% center',
    targetCategory: 'vietnamese-bouncy-curls',
  },
  {
    id: 'pixie-curls',
    name: 'Pixie Curls',
    image: '/assets/categories/collection_coils.jpg',
    targetCategory: 'pixie-curls',
  },
  {
    id: 'burmese-curls',
    name: 'Burmese Curls',
    image: '/assets/images/hero_kinky_curly_1793714596835.jpg',
    targetCategory: 'burmese-curls',
  },
  {
    id: 'frontals',
    name: 'HD Lace Closure/Frontal',
    image: '/assets/images/hd_lace_frontal_1793713503183.jpg',
    targetCategory: 'frontals',
  },
  {
    id: 'glueless-wigs',
    name: 'Glueless Wigs',
    image: '/assets/products/client_glueless_bob_4x4.png',
    targetCategory: 'glueless-wigs',
  },
  {
    id: 'coils',
    name: 'Coils',
    image: '/assets/categories/collection_coils.jpg',
    targetCategory: 'coils',
  },
  {
    id: 'bundles',
    name: 'Raw Bundles',
    image: '/assets/categories/cat_hair_extensions.jpg',
    targetCategory: 'bundles',
  },
  {
    id: 'care',
    name: 'Hair Maintenance Kit',
    image: '/assets/images/luxury_hair_elixir_1793713502926.jpg',
    targetCategory: 'care',
  },
];

/** Moving circular picture ticker at the top of the homepage. */
export const CIRCULAR_HIGHLIGHTS: CircularHighlight[] = [
  {
    id: 'h-straight',
    title: 'Bone Straight',
    image: '/assets/products/client_quality_bone_straight.png',
    targetCategory: 'bone-straight',
  },
  {
    id: 'h-bodywave',
    title: 'Bodywave Wigs',
    image: '/assets/products/client_bodywave_unit.png',
    targetCategory: 'bodywave-wigs',
  },
  {
    id: 'h-glueless',
    title: 'Glueless Bob',
    image: '/assets/products/client_glueless_bob_4x4.png',
    targetCategory: 'glueless-wigs',
  },
  {
    id: 'h-color',
    title: 'Chestnut Brown',
    image: '/assets/products/client_chestnut_bone_straight.png',
    targetCategory: 'single-donor-hair',
  },
  {
    id: 'h-vietnamese-curls',
    title: 'Vietnamese Bouncy Curls',
    image: '/assets/images/hero_right_curly_1793716394156.jpg',
    imagePosition: '100% center',
    targetCategory: 'vietnamese-bouncy-curls',
  },
  {
    id: 'h-hdlace',
    title: 'HD Lace Closure/Frontal',
    image: '/assets/images/hd_lace_frontal_1793713503183.jpg',
    targetCategory: 'frontals',
  },
  {
    id: 'h-bundles',
    title: 'Raw Bundles',
    image: '/assets/categories/cat_hair_extensions.jpg',
    targetCategory: 'bundles',
  },
  {
    id: 'h-deepwave',
    title: 'Deepwave Wigs',
    image: '/assets/images/raw_donor_waves_1793882680855.jpg',
    targetCategory: 'deepwave-wigs',
  },
  {
    id: 'h-pixie',
    title: 'Pixie Curls',
    image: '/assets/categories/collection_coils.jpg',
    targetCategory: 'pixie-curls',
  },
  {
    id: 'h-burmese',
    title: 'Burmese Curls',
    image: '/assets/images/hero_kinky_curly_1793714596835.jpg',
    targetCategory: 'burmese-curls',
  },
  {
    id: 'h-care',
    title: 'Hair Maintenance Kit',
    image: '/assets/images/luxury_hair_elixir_1793713502926.jpg',
    targetCategory: 'care',
  },
];

/**
 * Merges stored/CMS categories with the latest factory definitions.
 * Existing custom photos are preserved, renamed slugs are normalized, retired
 * collections are dropped, and newly introduced collections are appended.
 */
export function mergeCategoriesWithDefaults(stored: CategoryData[]): CategoryData[] {
  const storedById = new Map<string, CategoryData>();

  for (const category of stored) {
    // Retired collections (e.g. the old "Raw Hair Wigs" card) never resurface.
    if (REMOVED_CATEGORY_IDS.includes(category.id)) continue;

    const normalizedId = normalizeCategoryId(category.id);
    const canonicalLabel = getCategoryLabel(normalizedId);

    storedById.set(normalizedId, {
      ...category,
      id: normalizedId,
      name: canonicalLabel ?? category.name,
      targetCategory: normalizeCategoryId(category.targetCategory || normalizedId),
    });
  }

  const merged = DEFAULT_CATEGORIES.map((defaultCategory) => {
    const existing = storedById.get(defaultCategory.id);
    if (!existing) return defaultCategory;

    storedById.delete(defaultCategory.id);
    return {
      ...defaultCategory,
      image: existing.image || defaultCategory.image,
      imagePosition:
        existing.imagePosition ??
        (existing.image === defaultCategory.image
          ? defaultCategory.imagePosition
          : undefined),
    };
  });

  return [...merged, ...Array.from(storedById.values())];
}

/**
 * Infers collection tags from existing product metadata. This keeps stored
 * products (which may predate the tags field) filterable without manual edits.
 */
export function inferProductTags(product: Product): string[] {
  const tags = new Set<string>(
    (Array.isArray(product.tags) ? product.tags : [])
      .map((tag) => tag.trim())
      .filter(Boolean)
  );

  const name = (product.name || '').toLowerCase();
  const tagline = (product.tagline || '').toLowerCase();
  const texture = (product.texture || '').toLowerCase();
  const description = (product.description || '').toLowerCase();
  const donorOrigin = (product.donorOrigin || '').toLowerCase();
  const badge = (product.badge || '').toLowerCase();

  // The generic "wigs" product type is no longer a storefront collection, so
  // any legacy tag is purged and never used as a filter.
  tags.delete('wigs');

  if (product.category === 'frontals') tags.add('frontals');
  if (product.category === 'bundles') tags.add('bundles');
  if (product.category === 'care') tags.add('care');

  if (texture.includes('bone straight') || name.includes('bone straight')) {
    tags.add('bone-straight');
  }

  if (
    donorOrigin.includes('single donor') ||
    description.includes('single donor') ||
    description.includes('single-donor') ||
    tagline.includes('single donor') ||
    name.includes('single donor')
  ) {
    tags.add('single-donor-hair');
  }

  if (
    texture.includes('natural straight') ||
    texture.includes('natural wave') ||
    texture.includes('natural luster') ||
    name.includes('natural straight')
  ) {
    tags.add('natural-straight-hair');
  }

  if (
    texture.includes('body wave') ||
    texture.includes('bodywave') ||
    name.includes('body wave') ||
    name.includes('bodywave') ||
    tagline.includes('body wave') ||
    description.includes('body wave') ||
    description.includes('bodywave')
  ) {
    tags.add('bodywave-wigs');
  }

  if (
    texture.includes('deep wave') ||
    texture.includes('deepwave') ||
    name.includes('deep wave') ||
    name.includes('deepwave') ||
    tagline.includes('deep wave') ||
    description.includes('deep wave') ||
    description.includes('deepwave')
  ) {
    tags.add('deepwave-wigs');
  }

  if (
    texture.includes('bouncy curl') ||
    name.includes('bouncy curl') ||
    tagline.includes('bouncy curl') ||
    description.includes('bouncy curl')
  ) {
    tags.add('vietnamese-bouncy-curls');
  }

  if (
    texture.includes('pixie curl') ||
    name.includes('pixie curl') ||
    tagline.includes('pixie curl') ||
    description.includes('pixie curl')
  ) {
    tags.add('pixie-curls');
  }

  if (
    texture.includes('burmese curl') ||
    name.includes('burmese curl') ||
    tagline.includes('burmese curl') ||
    description.includes('burmese curl')
  ) {
    tags.add('burmese-curls');
  }

  if (
    name.includes('glueless') ||
    tagline.includes('glueless') ||
    description.includes('glueless') ||
    texture.includes('glueless') ||
    badge.includes('glueless')
  ) {
    tags.add('glueless-wigs');
  }

  if (
    texture.includes('curly') ||
    texture.includes('curls') ||
    texture.includes('coils') ||
    texture.includes('coily') ||
    texture.includes('kinky') ||
    name.includes('curly') ||
    name.includes('curls') ||
    name.includes('coils') ||
    name.includes('kinky') ||
    description.includes('coils') ||
    description.includes('curls')
  ) {
    tags.add('coils');
  }

  return Array.from(tags);
}

export function productMatchesCategory(product: Product, categoryId: string): boolean {
  const normalizedId = normalizeCategoryId(categoryId);
  if (normalizedId === 'all') return true;
  return inferProductTags(product).includes(normalizedId);
}
