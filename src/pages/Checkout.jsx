import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './Checkout.module.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    country: 'United States',
    state: '',
    zip: '',
    payment: 'card',
  });
  const [submitting, setSubmitting] = useState(false);

  const subtotal = getTotalPrice();
  const shipping = 10;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      clearCart();
      setSubmitting(false);
      navigate('/order-confirmation', { state: { orderId: `SS-${Date.now()}`, total, items: [...items] } });
    }, 600);
  };

  if (items.length === 0 && !submitting) {
    return (
      <main className={styles.main}>
        <div className={styles.empty}>
          <h1>Your cart is empty</h1>
          <Link to="/shop">Continue shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Checkout</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={styles.formMain}>
              <section className={styles.section} aria-labelledby="contact-heading">
                <h2 id="contact-heading" className={styles.sectionTitle}>
                  Contact
                </h2>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className={styles.input}
                  aria-label="Email"
                />
              </section>
              <section className={styles.section} aria-labelledby="shipping-heading">
                <h2 id="shipping-heading" className={styles.sectionTitle}>
                  Shipping address
                </h2>
                <div className={styles.row}>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    required
                    className={styles.input}
                    aria-label="First name"
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    required
                    className={styles.input}
                    aria-label="Last name"
                  />
                </div>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Address"
                  required
                  className={styles.input}
                  aria-label="Address"
                />
                <input
                  type="text"
                  name="apartment"
                  value={form.apartment}
                  onChange={handleChange}
                  placeholder="Apartment, suite, etc. (optional)"
                  className={styles.input}
                  aria-label="Apartment or suite"
                />
                <div className={styles.row3}>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                    className={styles.input}
                    aria-label="City"
                  />
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    className={styles.input}
                    aria-label="State"
                  />
                  <input
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    placeholder="ZIP"
                    required
                    className={styles.input}
                    aria-label="ZIP code"
                  />
                </div>
                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={styles.select}
                  aria-label="Country"
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
              </section>
              <section className={styles.section} aria-labelledby="payment-heading">
                <h2 id="payment-heading" className={styles.sectionTitle}>
                  Payment
                </h2>
                <div className={styles.paymentOptions}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={form.payment === 'card'}
                      onChange={handleChange}
                    />
                    <span>Credit card</span>
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={form.payment === 'paypal'}
                      onChange={handleChange}
                    />
                    <span>PayPal</span>
                  </label>
                </div>
                {form.payment === 'card' && (
                  <div className={styles.cardFields}>
                    <input
                      type="text"
                      placeholder="Card number"
                      className={styles.input}
                      aria-label="Card number"
                    />
                    <div className={styles.row}>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        className={styles.input}
                        aria-label="Expiry"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        className={styles.input}
                        aria-label="CVC"
                      />
                    </div>
                  </div>
                )}
              </section>
            </div>
            <aside className={styles.sidebar}>
              <div className={styles.orderSummary}>
                <h2 className={styles.summaryTitle}>Order summary</h2>
                <ul className={styles.orderList}>
                  {items.map((item) => (
                    <li key={item.id} className={styles.orderItem}>
                      <div className={styles.orderItemInfo}>
                        <span className={styles.orderItemName}>{item.name}</span>
                        <span className={styles.orderItemQty}>×{item.quantity}</span>
                      </div>
                      <span className={styles.orderItemPrice}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={submitting}
                >
                  {submitting ? 'Processing…' : 'Place order'}
                </button>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Checkout;
