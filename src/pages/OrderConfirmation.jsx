import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './OrderConfirmation.module.css';

const OrderConfirmation = () => {
  const location = useLocation();
  const state = location.state || {};
  const orderId = state.orderId || '—';
  const total = state.total ?? 0;
  const items = state.items || [];

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.iconWrap}>✓</div>
          <h1 className={styles.title}>Thank you for your order</h1>
          <p className={styles.orderId}>Order number: <strong>{orderId}</strong></p>
          <p className={styles.text}>
            We’ve received your order and will send a confirmation email shortly.
          </p>
          {items.length > 0 && (
            <div className={styles.summary}>
              <h2 className={styles.summaryTitle}>Order summary</h2>
              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item.id} className={styles.item}>
                    <span>{item.name} × {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.totalRow}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          )}
          <div className={styles.actions}>
            <Link to="/shop" className={styles.primaryBtn}>
              Continue shopping
            </Link>
            <Link to="/" className={styles.secondaryBtn}>
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderConfirmation;
