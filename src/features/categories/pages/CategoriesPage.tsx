import { Link } from 'react-router-dom';
import { Skeleton } from 'antd';
import { motion } from 'framer-motion';
import { useGetCategoriesQuery } from '@/features/catalog/api/catalogApi';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { LazyImage } from '@/shared/components/ui/LazyImage';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { PageMeta } from '@/shared/components/seo/PageMeta';
import { ROUTES } from '@/shared/constants';
import { formatNumber } from '@/shared/utils/format';
import styles from './categoriesPages.module.scss';

export default function CategoriesPage() {
  const { data: categories, isLoading, isError, refetch } = useGetCategoriesQuery();

  return (
    <>
      <PageMeta
        title="Categories"
        description="Browse Sparquill Shop by category: clothing, footwear, home and more."
      />

      <div className="container section">
        <PageHeader
          title="Categories"
          description="Pick a category to see its products."
        />

        {isError ? (
          <ErrorState onRetry={refetch} />
        ) : isLoading ? (
          <div className={styles.grid}>
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={`cat-page-skeleton-${index}`} active paragraph={{ rows: 2 }} />
            ))}
          </div>
        ) : (
          <motion.div
            className={styles.grid}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {categories?.map((category) => (
              <Link
                key={category.id}
                to={ROUTES.categoryDetail(category.slug)}
                className={styles.card}
              >
                <LazyImage
                  src={category.image}
                  alt=""
                  aspectRatio="16 / 10"
                  wrapperClassName={styles.cardImage}
                  fit="cover"
                />
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{category.name}</h2>
                  <p className={styles.cardDescription}>{category.description}</p>
                  <span className={styles.cardMeta}>
                    {formatNumber(category.productCount)} products
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </>
  );
}
