import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for your message! We'll get back to you at ${form.email}.`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Contact us
        </motion.h1>
        <p className={styles.intro}>
          Have a question or feedback? Send us a message and we’ll respond as soon as we can.
        </p>
        <div className={styles.grid}>
          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <label className={styles.label}>
              Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className={styles.input}
                aria-required="true"
              />
            </label>
            <label className={styles.label}>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className={styles.input}
                aria-required="true"
              />
            </label>
            <label className={styles.label}>
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                className={styles.textarea}
                aria-required="true"
              />
            </label>
            <button type="submit" className={styles.submit}>
              Send message
            </button>
          </motion.form>
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <h2 className={styles.infoTitle}>Other ways to reach us</h2>
            <p className={styles.infoItem}>
              <strong>Email</strong><br />
              support@sotāsari.com
            </p>
            <p className={styles.infoItem}>
              <strong>Response time</strong><br />
              We typically reply within 1–2 business days.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
