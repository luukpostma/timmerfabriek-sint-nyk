import { getCollection } from 'astro:content';
import type { ProductCardItem } from './products';
import { productDetails } from './productDetails';

export type ProductKey = keyof typeof productDetails;

const productRoutes: Record<ProductKey, { href: string; eyebrow: string }> = {
  vastGlasKozijn: { href: '/kozijnen/vast-glas-kozijnen/', eyebrow: 'Kozijnen' },
  draaikiepraam: { href: '/kozijnen/draaikiepramen/', eyebrow: 'Kozijnen' },
  draairaam: { href: '/kozijnen/draairamen/', eyebrow: 'Kozijnen' },
  deurkozijn: { href: '/kozijnen/deurkozijnen/', eyebrow: 'Kozijnen' },
  binnendeurkozijn: { href: '/kozijnen/binnendeurkozijnen/', eyebrow: 'Kozijnen' },
  voordeur: { href: '/deuren/voordeuren/', eyebrow: 'Deuren' },
  achterdeur: { href: '/deuren/achterdeuren/', eyebrow: 'Deuren' },
  garagedeur: { href: '/deuren/garagedeuren/', eyebrow: 'Deuren' },
  binnendeur: { href: '/deuren/binnendeuren/', eyebrow: 'Deuren' },
  schuifpui: { href: '/schuifpuien/', eyebrow: 'Schuifpuien' },
  beglazing: { href: '/beglazing/', eyebrow: 'Beglazing' },
  vouwwand: { href: '/vouwwanden/', eyebrow: 'Vouwwanden' },
};

type RelatedItem = { product: ProductKey } | { project: string };

/** Verwante producten en projecten per productpagina, voor interne links. */
const relatedByProduct: Record<ProductKey, RelatedItem[]> = {
  vastGlasKozijn: [
    { product: 'draaikiepraam' },
    { product: 'beglazing' },
    { project: 'houten-kozijn-met-dubbele-deur-noordwolde' },
  ],
  draaikiepraam: [{ product: 'draairaam' }, { product: 'vastGlasKozijn' }, { product: 'beglazing' }],
  draairaam: [{ product: 'draaikiepraam' }, { product: 'vastGlasKozijn' }, { product: 'beglazing' }],
  deurkozijn: [
    { product: 'voordeur' },
    { product: 'achterdeur' },
    { project: 'houten-kozijn-met-dubbele-deur-noordwolde' },
  ],
  binnendeurkozijn: [{ product: 'binnendeur' }, { product: 'deurkozijn' }],
  voordeur: [{ product: 'deurkozijn' }, { product: 'achterdeur' }, { product: 'beglazing' }],
  achterdeur: [{ product: 'deurkozijn' }, { product: 'voordeur' }, { product: 'beglazing' }],
  garagedeur: [{ product: 'voordeur' }, { product: 'achterdeur' }, { product: 'deurkozijn' }],
  binnendeur: [
    { product: 'binnendeurkozijn' },
    { project: 'dubbele-binnendeuren-met-glas-heerenveen' },
  ],
  schuifpui: [{ product: 'vouwwand' }, { product: 'beglazing' }],
  vouwwand: [{ product: 'schuifpui' }, { product: 'beglazing' }],
  beglazing: [{ product: 'vastGlasKozijn' }, { product: 'draaikiepraam' }, { product: 'schuifpui' }],
};

export const toProductCardItem = (key: ProductKey): ProductCardItem => {
  const product = productDetails[key];
  const route = productRoutes[key];

  return {
    title: product.title,
    eyebrow: route.eyebrow,
    href: route.href,
    image: product.heroImage,
    alt: product.heroImageAlt,
    type: 'product',
  };
};

const isProductKey = (value: string): value is ProductKey => value in productDetails;

export const getRelatedProductItems = (keys: string[]): ProductCardItem[] =>
  keys.map((key) => {
    if (!isProductKey(key)) throw new Error(`Onbekend product in relatedProducts: ${key}`);
    return toProductCardItem(key);
  });

export const getRelatedItemsForProduct = async (key: ProductKey): Promise<ProductCardItem[]> => {
  const projects = await getCollection('projects');

  return relatedByProduct[key].map((item) => {
    if ('product' in item) return toProductCardItem(item.product);

    const project = projects.find((entry) => entry.id === item.project);
    if (!project) throw new Error(`Onbekend project in relatedContent: ${item.project}`);

    return {
      title: project.data.title,
      eyebrow: 'Project',
      href: `/projecten/${project.id}/`,
      image: project.data.image,
      alt: project.data.imageAlt,
      type: 'product',
    };
  });
};
