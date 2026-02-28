import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const { addToCart } = useCart();

  const imageUrl = product.images?.[0] || product.image;
  const name = product.name || product.title;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name,
      price: product.price,
      image: imageUrl,
      images: product.images,
      category: product.category,
      color: selectedColor,
      size: product.sizes?.[0],
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrap}>
          <img
            src={imageUrl}
            alt={name}
            className={styles.image}
          />
          {product.images?.[1] && (
            <AnimatePresence>
              {isHovered && (
                <motion.img
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={product.images[1]}
                  alt=""
                  className={styles.imageHover}
                  aria-hidden
                />
              )}
            </AnimatePresence>
          )}
          {product.onSale && (
            <span className={styles.badge}>Sale</span>
          )}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={(e) => { e.preventDefault(); setIsWishlisted(!isWishlisted); }}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <FiHeart className={isWishlisted ? styles.heartActive : ''} />
            </button>
          </div>
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className={styles.addToCartWrap}
              >
                <button
                  type="button"
                  className={styles.addToCartBtn}
                  onClick={handleAddToCart}
                >
                  <FiShoppingCart aria-hidden />
                  Add to Cart
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          {isHovered && product.colors?.length > 0 && (
            <div className={styles.colorSwatches}>
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`${styles.swatch} ${selectedColor === color ? styles.swatchActive : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={(e) => { e.preventDefault(); setSelectedColor(color); }}
                  aria-label={`Color ${color}`}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
      <div className={styles.info}>
        <Link to={`/product/${product.id}`} className={styles.name}>
          {name}
        </Link>
        <p className={styles.category}>{product.category}</p>
        <div className={styles.priceRow}>
          {product.originalPrice && (
            <span className={styles.originalPrice}>${product.originalPrice}</span>
          )}
          <span className={styles.price}>${product.price}</span>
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
            <span className={styles.reviewCount}>({product.reviews ?? 0})</span>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default ProductCard;
