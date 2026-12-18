import { Link } from 'react-router-dom';
import { Button, Skeleton } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useGetFeaturedProductsQuery } from '@/features/product/api/productApi';
import {
  useGetCategoriesQuery,
  useGetCollectionsQuery,
} from '@/features/catalog/api/catalogApi';
import { ProductGrid } from '@/shared/components/ui/ProductGrid';
import { LazyImage } from '@/shared/components/ui/LazyImage';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { PageMeta } from '@/shared/components/seo/PageMeta';
import { ROUTES } from '@/shared/constants';
import { formatNumber } from '@/shared/utils/format';
import styles from './homePage.module.scss';

export default function HomePage() {
  const {
    data: featuredProducts = [],
    isLoading: featuredLoading,
    isError: featuredError,
    refetch: refetchFeatured,
  } = useGetFeaturedProductsQuery(8);

  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery();

  const {
    data: collections,
    isLoading: collectionsLoading,
    isError: collectionsError,
    refetch: refetchCollections,
  } = useGetCollectionsQuery();

  const featuredCollection = Array.isArray(collections) ? collections[0] : undefined;
  // The hero shows the first collection, so the teaser further down shows the second.
  const teaserCollection = Array.isArray(collections) ? (collections[1] ?? collections[0]) : undefined;
  const topCategories = Array.isArray(categories) ? categories.slice(0, 4) : [];

  return (
    <>
      <PageMeta
        title="Home"
        description="Clothing, home, travel and tech at Sparquill Shop, with seasonal collections."
      />

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>Clothes, home and travel things you&apos;ll keep using</h1>
          <p className={styles.heroSubtitle}>
            Filter by brand, price and what&apos;s in stock. Order in a few
            minutes and follow the delivery from your account.
          </p>
          <div className={styles.heroActions}>
            <Link to={ROUTES.products}>
              <Button type="primary" size="large">
                Shop all products
              </Button>
            </Link>
            <Link to={ROUTES.collections}>
              <Button size="large">See collections</Button>
            </Link>
          </div>
        </div>

        <div className={styles.heroMedia}>
          {featuredCollection ? (
            <Link to={ROUTES.collectionDetail(featuredCollection.slug)}>
              <img src={featuredCollection.coverImage} alt="" className={styles.heroImage} />
              <span className={styles.heroCaption}>
                <strong>{featuredCollection.name}</strong>
                <span>View the collection</span>
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      <div className="container section">
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} display-title`}>Featured now</h2>
          <Link to={ROUTES.products}>
            <Button type="link" icon={<ArrowRightOutlined />}>
              View all
            </Button>
          </Link>
        </div>

        {featuredError ? (
          <ErrorState onRetry={refetchFeatured} />
        ) : (
          <ProductGrid
            products={featuredProducts}
            isLoading={featuredLoading}
            skeletonCount={4}
          />
        )}
      </div>

      <div className="container section section--tight">
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} display-title`}>Shop by category</h2>
          <Link to={ROUTES.categories}>
            <Button type="link" icon={<ArrowRightOutlined />}>
              All categories
            </Button>
          </Link>
        </div>

        {categoriesError ? (
          <ErrorState onRetry={refetchCategories} />
        ) : categoriesLoading ? (
          <div className={styles.categoryStrip}>
            {Array.from({ length: 4 }, (_, index) => (
              <div key={`cat-skeleton-${index}`} className={styles.categoryCard}>
                <Skeleton.Image active style={{ width: '100%', height: '100%' }} />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className={styles.categoryStrip}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            {topCategories.map((category) => (
              <Link
                key={category.id}
                to={ROUTES.categoryDetail(category.slug)}
                className={styles.categoryCard}
              >
                <LazyImage
                  src={category.image}
                  alt=""
                  wrapperClassName={styles.categoryImage}
                  fit="cover"
                />
                <div className={styles.categoryOverlay}>
                  <span className={styles.categoryName}>{category.name}</span>
                  <span className={styles.categoryCount}>
                    {formatNumber(category.productCount)} products
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </div>

      <div className="container section">
        {collectionsError ? (
          <ErrorState onRetry={refetchCollections} />
        ) : collectionsLoading || !teaserCollection ? (
          <div className={styles.collectionTeaser}>
            <Skeleton.Image active style={{ width: '100%', minHeight: 280 }} />
            <div className={styles.collectionBody}>
              <Skeleton active paragraph={{ rows: 3 }} />
            </div>
          </div>
        ) : (
          <motion.article
            className={styles.collectionTeaser}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.collectionMedia}>
              <LazyImage
                src={teaserCollection.coverImage}
                alt={teaserCollection.name}
                wrapperClassName={styles.collectionImage}
                fit="cover"
              />
            </div>
            <div className={styles.collectionBody}>
              <h2 className={`${styles.collectionTitle} display-title`}>
                {teaserCollection.name}
              </h2>
              <p className={styles.collectionDescription}>
                {teaserCollection.description}
              </p>
              <Link to={ROUTES.collectionDetail(teaserCollection.slug)}>
                <Button type="primary" size="large" icon={<ArrowRightOutlined />}>
                  Shop the collection
                </Button>
              </Link>
            </div>
          </motion.article>
        )}
      </div>
    </>
  );
}
