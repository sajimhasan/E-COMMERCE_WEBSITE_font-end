import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Legal.module.css';

const Terms = () => (
  <main className={styles.main}>
    <div className={styles.container}>
      <h1 className={styles.title}>Terms of Service</h1>
      <p className={styles.updated}>Last updated: February 2025</p>
      <div className={styles.content}>
        <p>
          By using the SotaSari website and services, you agree to these terms.
        </p>
        <h2>Use of the site</h2>
        <p>You may use our site for lawful purposes only. You may not misuse the site or attempt to gain unauthorized access to our systems or data.</p>
        <h2>Orders and payment</h2>
        <p>All orders are subject to availability. We reserve the right to refuse or cancel orders. Prices are in the currency displayed and may change without notice.</p>
        <h2>Contact</h2>
        <p>For questions about these terms, contact support@sotāsari.com.</p>
      </div>
      <Link to="/" className={styles.back}>← Back to home</Link>
    </div>
  </main>
);

export default Terms;
