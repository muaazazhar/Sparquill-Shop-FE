import { Link } from 'react-router-dom';
import { BrandLogo } from '@/brand';
import { ROUTES } from '@/shared/constants';
import { env } from '@/shared/config/env';
import shared from './layout.module.scss';
import styles from './StorefrontFooter.module.scss';

const SHOP_LINKS = [
  { label: 'All products', to: ROUTES.products },
  { label: 'Categories', to: ROUTES.categories },
  { label: 'Brands', to: ROUTES.brands },
  { label: 'Collections', to: ROUTES.collections },
] as const;

const SUPPORT_LINKS = [
  { label: 'Your account', to: ROUTES.profile },
  { label: 'Order history', to: ROUTES.orders },
  { label: 'Wishlist', to: ROUTES.wishlist },
  { label: 'Contact support', href: `mailto:${env.supportEmail}` },
] as const;

export function StorefrontFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link to={ROUTES.home} className={styles.logo} aria-label="Sparquill Shop home">
            <BrandLogo product="shop" withWordmark size={26} />
          </Link>
          <p className={styles.blurb}>
            Clothing, home, travel and tech. Prices and stock are shown on every product page.
          </p>
        </div>

        <div>
          <h3 className={styles.sectionTitle}>Shop</h3>
          <ul className={styles.links}>
            {SHOP_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={styles.sectionTitle}>Support</h3>
          <ul className={styles.links}>
            {SUPPORT_LINKS.map((link) => (
              <li key={link.label}>
                {'href' in link ? (
                  <a href={link.href} className={styles.supportEmail}>
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.to} className={styles.link}>
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <a href={`mailto:${env.supportEmail}`} className={styles.supportEmail}>
                {env.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span className={shared.displayFont}>© {year} {env.appName}</span>
        {' · '}
        All rights reserved.
      </div>
    </footer>
  );
}
