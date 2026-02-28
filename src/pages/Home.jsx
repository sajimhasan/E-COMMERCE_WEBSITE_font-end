import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import Carousel from '../components/Carousel';
import { productService } from '../services/productService';
import styles from './Home.module.css';

const FEATURED_CATEGORIES = [
  { label: 'New Arrivals', to: '/shop?category=New%20Arrivals', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600' },
  { label: 'Best Sellers', to: '/shop?sort=popular', image: 'https://images.unsplash.com/photo-1558769132-cb1aea3c2dee?w=600' },
  { label: 'Sale', to: '/shop?sale=1', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600' },
];

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getTrendingProducts().then((data) => {
      setTrending(data);
      setLoading(false);
    });
  }, []);

  return (
    <main className={styles.main}>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <motion.h1
            id="hero-heading"
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Timeless style, <span className={styles.heroAccent}>every day.</span>
          </motion.h1>
          <motion.p
            className={styles.heroTagline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Discover curated clothing that fits your life. Quality fabrics, thoughtful design.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link to="/shop" className={styles.cta}>
              Shop Now
            </Link>
          </motion.div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="categories-heading">
        <h2 id="categories-heading" className={styles.sectionTitle}>
          Shop by category
        </h2>
        <div className={styles.categoryGrid}>
          {FEATURED_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link to={cat.to} className={styles.categoryCard}>
                <img src={cat.image} alt="" className={styles.categoryImage} />
                <span className={styles.categoryLabel}>{cat.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h2 className={styles.bannerTitle}>Free shipping on orders over $100</h2>
          <p className={styles.bannerText}>No code needed. Applied at checkout.</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="trending-heading">
        <h2 id="trending-heading" className={styles.sectionTitle}>
          Trending now
        </h2>
        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : trending.length > 0 ? (
          <Carousel autoPlayMs={4500} className={styles.carouselWrap}>
            {[0, 1].map((page) => (
              <div key={page} className={styles.trendingGrid}>
                {trending.slice(page * 4, page * 4 + 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ))}
          </Carousel>
        ) : (
          <div className={styles.trendingGrid}>
            {[1, 2, 3, 4].map((id) => (
              <ProductCard
                key={id}
                product={{
                  id,
                  name: 'Product',
                  price: 0,
                  images: ['https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400'],
                  category: 'Clothing',
                }}
              />
            ))}
          </div>
        )}
      </section>

      <section className={styles.promoBanner}>
        <div className={styles.promoContent}>
          <h2 className={styles.promoTitle}>New collection</h2>
          <p className={styles.promoText}>Soft neutrals & vibrant accents. Explore the latest.</p>
          <Link to="/shop" className={styles.promoBtn}>
            Explore
          </Link>
        </div>
      </section>

      <section className={styles.newsletter} aria-labelledby="newsletter-heading">
        <div className={styles.newsletterInner}>
          <h2 id="newsletter-heading" className={styles.newsletterTitle}>
            Join the list
          </h2>
          <p className={styles.newsletterText}>
            Get 10% off your first order and early access to sales and new arrivals.
          </p>
          <form
            className={styles.newsletterForm}
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.querySelector('input').value;
              if (email) alert(`Thanks for subscribing: ${email}`);
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className={styles.newsletterInput}
              required
              aria-label="Email address"
            />
            <button type="submit" className={styles.newsletterSubmit}>
              Sign up
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Home;
