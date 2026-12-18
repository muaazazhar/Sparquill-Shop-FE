import type { CSSProperties } from 'react';
import { ACTIVE_PRODUCT, PRODUCTS } from '../identity';
import type { ProductId } from '../identity';
import { ProductMark } from './ProductMark';
import type { MarkProps } from './ProductMark';

export interface BrandLogoProps extends MarkProps {
  product?: ProductId;
  /** Wordmark colour; the mark itself is always Sparquill green */
  color?: string;
  /** Show product wordmark beside the mark */
  withWordmark?: boolean;
  gap?: number;
  style?: CSSProperties;
}

export function BrandLogo({
  product = ACTIVE_PRODUCT,
  withWordmark = false,
  size = 28,
  color = 'currentColor',
  gap = 10,
  className,
  style,
  ...markProps
}: BrandLogoProps) {
  const identity = PRODUCTS[product];
  const markSize = typeof size === 'number' ? size : 28;

  if (!withWordmark) {
    return (
      <ProductMark
        product={product}
        size={size}
        title={identity.name}
        className={className}
        {...markProps}
      />
    );
  }

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap,
        color,
        ...style,
      }}
    >
      <ProductMark
        product={product}
        size={markSize}
        title={identity.name}
        aria-hidden="true"
      />
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span
          style={{
            fontFamily: 'var(--nl-heading-font)',
            fontWeight: 600,
            fontSize: Math.max(14, markSize * 0.55),
            letterSpacing: '-0.02em',
            color: 'inherit',
          }}
        >
          {identity.name}
        </span>
      </span>
    </span>
  );
}
