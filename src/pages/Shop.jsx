import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/productService';
import { CATEGORIES } from '../data/products';
import styles from './Shop.module.css';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Popular' },
  { value: 'new', label: 'New' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const COLORS = [
  { value: '#1f2937', label: 'Black' },
  { value: '#ffffff', label: 'White' },
  { value: '#ef4444', label: 'Red' },
  { value: '#3b82f6', label: 'Blue' },
  { value: '#22c55e', label: 'Green' },
  { value: '#eab308', label: 'Yellow' },
  { value: '#ec4899', label: 'Pink' },
  { value: '#64748b', label: 'Gray' },
];

const PER_PAGE = 12;

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'popular';
  const size = searchParams.get('size') || '';
  const color = searchParams.get('color') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sale = searchParams.get('sale') || '';
  const q = searchParams.get('q') || '';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));

  const filters = useMemo(() => ({
    category: category || undefined,
    sort: sort || undefined,
    size: size || undefined,
    color: color || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    sale: sale ? true : undefined,
  }), [category, sort, size, color, minPrice, maxPrice, sale]);

  useEffect(() => {
    setLoading(true);
    productService.getProducts(filters).then((data) => {
      let list = data;
      if (q) {
        const lower = q.toLowerCase();
        list = list.filter(
          (p) =>
            (p.name || '').toLowerCase().includes(lower) ||
            (p.category || '').toLowerCase().includes(lower)
        );
      }
      setProducts(list);
      setLoading(false);
    });
  }, [filters, q]);

  const totalPages = Math.ceil(products.length / PER_PAGE) || 1;
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = products.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value == null || value === '') next.delete(key);
      else next.set(key, String(value));
    });
    next.delete('page');
    setSearchParams(next);
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <h2 className={styles.filterTitle}>Filters</h2>
          <div className={styles.filterBlock}>
            <h3 className={styles.filterLabel}>Category</h3>
            <select
              value={category}
              onChange={(e) => updateParams({ category: e.target.value })}
              className={styles.select}
              aria-label="Filter by category"
            >
              <option value="">All</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.filterBlock}>
            <h3 className={styles.filterLabel}>Price</h3>
            <div className={styles.priceInputs}>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => updateParams({ minPrice: e.target.value })}
                className={styles.input}
                min="0"
                aria-label="Minimum price"
              />
              <span className={styles.priceSep}>–</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => updateParams({ maxPrice: e.target.value })}
                className={styles.input}
                min="0"
                aria-label="Maximum price"
              />
            </div>
          </div>
          <div className={styles.filterBlock}>
            <h3 className={styles.filterLabel}>Size</h3>
            <div className={styles.chips}>
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`${styles.chip} ${size === s ? styles.chipActive : ''}`}
                  onClick={() => updateParams({ size: size === s ? '' : s })}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.filterBlock}>
            <h3 className={styles.filterLabel}>Color</h3>
            <div className={styles.colorRow}>
              {COLORS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  className={`${styles.colorBtn} ${color === value ? styles.colorBtnActive : ''}`}
                  style={{ backgroundColor: value }}
                  onClick={() => updateParams({ color: color === value ? '' : value })}
                  title={label}
                  aria-label={label}
                />
              ))}
            </div>
          </div>
        </aside>
        <div className={styles.content}>
          <div className={styles.toolbar}>
            <p className={styles.resultCount}>
              {loading ? '...' : `${products.length} products`}
            </p>
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className={styles.sortSelect}
              aria-label="Sort by"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          {loading ? (
            <div className={styles.loading}>Loading products...</div>
          ) : (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentPage}-${products.length}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={styles.grid}
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
              </AnimatePresence>
              {totalPages > 1 && (
                <nav className={styles.pagination} aria-label="Pagination">
                  <button
                    type="button"
                    className={styles.pageBtn}
                    disabled={currentPage <= 1}
                    onClick={() => setSearchParams((prev) => {
                      const next = new URLSearchParams(prev);
                      next.set('page', String(currentPage - 1));
                      return next;
                    })}
                  >
                    Previous
                  </button>
                  <span className={styles.pageInfo}>
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    className={styles.pageBtn}
                    disabled={currentPage >= totalPages}
                    onClick={() => setSearchParams((prev) => {
                      const next = new URLSearchParams(prev);
                      next.set('page', String(currentPage + 1));
                      return next;
                    })}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
};

export default Shop;
