import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './CartPage.module.css';

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = getTotalPrice();
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal >= 100 ? 0 : 10;
  const total = Math.max(0, subtotal - discount + shipping);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'SOTASARI10') {
      setCouponApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <main className={styles.main}>
        <div className={styles.empty}>
          <h1 className={styles.emptyTitle}>Your cart is empty</h1>
          <p className={styles.emptyText}>Add items from the shop to get started.</p>
          <Link to="/shop" className={styles.emptyBtn}>
            Shop Now
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping Cart</h1>
        <div className={styles.layout}>
          <div className={styles.list}>
            {items.map((item) => (
              <div key={item.id} className={styles.row}>
                <div className={styles.imageWrap}>
                  <img
                    src={item.image || item.images?.[0]}
                    alt={item.name}
                    className={styles.image}
                  />
                </div>
                <div className={styles.info}>
                  <Link to={`/product/${item.id}`} className={styles.name}>
                    {item.name}
                  </Link>
                  <p className={styles.meta}>
                    {[item.size, item.color].filter(Boolean).join(' · ') || item.category}
                  </p>
                  <p className={styles.price}>${item.price}</p>
                </div>
                <div className={styles.quantity}>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className={styles.qtyValue}>{item.quantity}</span>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <div className={styles.subtotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <aside className={styles.sidebar}>
            <div className={styles.summary}>
              <h2 className={styles.summaryTitle}>Order summary</h2>
              <form onSubmit={handleApplyCoupon} className={styles.couponForm}>
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className={styles.couponInput}
                  aria-label="Coupon code"
                />
                <button type="submit" className={styles.couponBtn}>
                  Apply
                </button>
              </form>
              {couponApplied && (
                <p className={styles.couponSuccess}>10% discount applied.</p>
              )}
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className={styles.summaryRow}>
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link to="/checkout" className={styles.checkoutBtn}>
                Proceed to checkout
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
