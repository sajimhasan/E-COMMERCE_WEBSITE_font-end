import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';
import styles from './ProductDetail.module.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setError(null);
    productService
      .getProduct(id)
      .then((p) => {
        setProduct(p);
        setSize(p.sizes?.[0] || '');
        setColor(p.colors?.[0] || '');
        return p.id;
      })
      .then((productId) => {
        return Promise.all([
          productService.getReviews(productId),
          productService.getRelatedProducts(productId, 4),
        ]);
      })
      .then(([revs, rel]) => {
        setReviews(revs);
        setRelated(rel);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || product.image,
      images: product.images,
      category: product.category,
      size,
      color,
      quantity,
    });
  };

  if (loading) {
    return (
      <main className={styles.main}>
        <div className={styles.loading}>Loading product...</div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className={styles.main}>
        <div className={styles.error}>
          <h1>Product not found</h1>
          <Link to="/shop" className={styles.backLink}>
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const images = product.images?.length ? product.images : [product.image].filter(Boolean);
  const currentImage = images[imageIndex] || images[0];

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className={styles.breadcrumbSep}>/</span>
          <Link to="/shop">Shop</Link>
          <span className={styles.breadcrumbSep}>/</span>
          <span>{product.name}</span>
        </nav>

        <div className={styles.grid}>
          <div className={styles.gallery}>
            <div
              className={styles.imageWrap}
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
            >
              <img
                src={currentImage}
                alt={product.name}
                className={`${styles.mainImage} ${zoom ? styles.zoom : ''}`}
              />
            </div>
            {images.length > 1 && (
              <div className={styles.thumbnails}>
                {images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`${styles.thumb} ${i === imageIndex ? styles.thumbActive : ''}`}
                    onClick={() => setImageIndex(i)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.details}>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.category}>{product.category}</p>
            <div className={styles.priceRow}>
              {product.originalPrice && (
                <span className={styles.originalPrice}>${product.originalPrice}</span>
              )}
              <span className={styles.price}>${product.price}</span>
              {product.onSale && (
                <span className={styles.saleBadge}>Sale</span>
              )}
            </div>
            {product.rating != null && (
              <div className={styles.rating} role="img" aria-label={`Rating ${product.rating} out of 5`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={star <= product.rating ? styles.starFilled : styles.star}
                  >
                    ★
                  </span>
                ))}
                <span className={styles.reviewCount}>({product.reviews ?? 0} reviews)</span>
              </div>
            )}
            <p className={styles.description}>{product.description}</p>

            {product.colors?.length > 0 && (
              <div className={styles.optionBlock}>
                <span className={styles.optionLabel}>Color</span>
                <div className={styles.colorRow}>
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`${styles.colorBtn} ${color === c ? styles.colorBtnActive : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => setColor(c)}
                      aria-label={`Color ${c}`}
                      aria-pressed={color === c}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className={styles.optionBlock}>
                <span className={styles.optionLabel}>Size</span>
                <div className={styles.sizeRow}>
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`${styles.sizeBtn} ${size === s ? styles.sizeBtnActive : ''}`}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.optionBlock}>
              <span className={styles.optionLabel}>Quantity</span>
              <div className={styles.quantityRow}>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className={styles.qtyValue}>{quantity}</span>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className={styles.addToCart}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>

        {reviews.length > 0 && (
          <section className={styles.reviewsSection} aria-labelledby="reviews-heading">
            <h2 id="reviews-heading" className={styles.sectionTitle}>
              Reviews
            </h2>
            <ul className={styles.reviewList}>
              {reviews.map((r) => (
                <li key={r.id} className={styles.reviewItem}>
                  <div className={styles.reviewMeta}>
                    <span className={styles.reviewAuthor}>{r.author}</span>
                    <span className={styles.reviewStars}>
                      {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                    </span>
                    <span className={styles.reviewDate}>{r.date}</span>
                  </div>
                  <p className={styles.reviewText}>{r.text}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className={styles.relatedSection} aria-labelledby="related-heading">
            <h2 id="related-heading" className={styles.sectionTitle}>
              Related products
            </h2>
            <div className={styles.relatedGrid}>
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetail;
