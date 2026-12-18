/** Sparquill brand identity, shared by every product. */

export const COMPANY = {
  name: 'Sparquill',
  tagline: 'Software for online sellers and growing businesses',
  domain: 'sparquill.com',
} as const;

export type ProductId = 'sparquill' | 'talent' | 'stock' | 'shop' | 'market';

export interface ProductIdentity {
  id: ProductId;
  name: string;
  tagline: string;
  description: string;
}

export const PRODUCTS: Record<ProductId, ProductIdentity> = {
  sparquill: {
    id: 'sparquill',
    name: 'Sparquill',
    tagline: 'Software for online sellers and growing businesses',
    description: 'The company behind Sparquill Talent, Stock, Shop and Market.',
  },
  talent: {
    id: 'talent',
    name: 'Sparquill Talent',
    tagline: 'Post jobs, track applicants and book interviews',
    description: 'Recruiting software for hiring teams and the people applying to them.',
  },
  stock: {
    id: 'stock',
    name: 'Sparquill Stock',
    tagline: 'Know who has what',
    description: 'Inventory, requests and returns for every department in the company.',
  },
  shop: {
    id: 'shop',
    name: 'Sparquill Shop',
    tagline: 'An online shop with its admin built in',
    description: 'Browse, order and track purchases in one account.',
  },
  market: {
    id: 'market',
    name: 'Sparquill Market',
    tagline: 'Everyday shopping from your phone',
    description: 'Browse the catalogue, pay how you like and follow your order.',
  },
} as const;

/** Active product for this frontend package */
export const ACTIVE_PRODUCT: ProductId = 'shop';
