import type { ReactNode } from 'react';
import { ACTIVE_PRODUCT, PRODUCTS } from '../identity';
import type { ProductId } from '../identity';

export interface MarkProps {
  size?: number | string;
  title?: string;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}

/** The four-point Sparquill spark; every product mark is built around it. */
const SPARK =
  'M30 12C32 26 36 30 50 32C36 34 32 38 30 52C28 38 24 34 10 32C24 30 28 26 30 12Z';

const ART: Record<ProductId, ReactNode> = {
  sparquill: (
    <>
      <path d={SPARK} fill="#FFFFFF"/>
      <path d="M48 10C48.6 14 50 15.4 54 16C50 16.6 48.6 18 48 22C47.4 18 46 16.6 42 16C46 15.4 47.4 14 48 10Z" fill="#9FE1CB"/>
    </>
  ),
  talent: (
    <>
      <path transform="translate(13.1 1.8) scale(.63)" d={SPARK} fill="#9FE1CB"/>
      <path d="M13 52C13 42 21 37 32 37C43 37 51 42 51 52Z" fill="#FFFFFF"/>
    </>
  ),
  stock: (
    <>
      <path transform="translate(14.6 3.4) scale(.58)" d={SPARK} fill="#9FE1CB"/>
      <rect x="12" y="35" width="18.5" height="17" rx="3" fill="#FFFFFF"/>
      <rect x="33.5" y="35" width="18.5" height="17" rx="3" fill="#FFFFFF"/>
    </>
  ),
  shop: (
    <>
      <path d="M24 24V20a8 8 0 0 1 16 0V24" fill="none" stroke="#FFFFFF" strokeWidth="4"/>
      <path d="M16 22H48L52 49Q52.4 53 48.5 53H15.5Q11.6 53 12 49Z" fill="#FFFFFF"/>
      <path transform="translate(17.6 22.8) scale(.48)" d={SPARK} fill="#0F7A5F"/>
    </>
  ),
  market: (
    <>
      <path d="M15.5 11H48.5L53 25a5.25 5.25 0 0 1-10.5 0a5.25 5.25 0 0 1-10.5 0a5.25 5.25 0 0 1-10.5 0a5.25 5.25 0 0 1-10.5 0Z" fill="#FFFFFF"/>
      <path transform="translate(14.9 24.8) scale(.57)" d={SPARK} fill="#9FE1CB"/>
    </>
  ),
};

export function ProductMark({
  product = ACTIVE_PRODUCT,
  size = 32,
  title = PRODUCTS[product].name,
  className,
  ...rest
}: MarkProps & { product?: ProductId }) {
  const hidden = rest['aria-hidden'];
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role={hidden ? undefined : 'img'}
      aria-label={hidden ? undefined : title}
      {...rest}
    >
      <rect width="64" height="64" rx="16" fill="#0F7A5F"/>
      {ART[product]}
    </svg>
  );
}
