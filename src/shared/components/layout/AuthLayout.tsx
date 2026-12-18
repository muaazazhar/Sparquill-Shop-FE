import { Link, Outlet } from 'react-router-dom';
import { HomeOutlined } from '@ant-design/icons';
import { BrandLogo } from '@/brand';
import { ROUTES } from '@/shared/constants';
import styles from './AuthLayout.module.scss';

export function AuthLayout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.brandPanel}>
        <svg className={styles.spark} viewBox="10 12 40 40" aria-hidden="true">
          <path d="M30 12C32 26 36 30 50 32C36 34 32 38 30 52C28 38 24 34 10 32C24 30 28 26 30 12Z" />
        </svg>
        <div className={styles.brandContent}>
          <BrandLogo withWordmark size={40} color="#FFFFFF" />
          <p className={styles.brandTitle}>Your orders, favourites and addresses, saved</p>
          <p className={styles.brandCopy}>
            Sign in to follow a delivery, finish a cart you started on another
            device or reorder something you liked.
          </p>
        </div>
      </aside>

      <section className={styles.formPanel}>
        <div className={styles.formWrap}>
          <Link
            to={ROUTES.home}
            className={styles.homeLink}
            aria-label="Back to home"
          >
            <HomeOutlined aria-hidden />
            <span>Home</span>
          </Link>
          <div className={styles.formCard}>
            <Outlet />
          </div>
        </div>
      </section>
    </div>
  );
}
