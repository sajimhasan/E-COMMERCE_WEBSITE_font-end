import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Legal.module.css';

const Privacy = () => (
  <main className={styles.main}>
    <div className={styles.container}>
      <h1 className={styles.title}>Privacy Policy</h1>
      <p className={styles.updated}>Last updated: February 2025</p>
      <div className={styles.content}>
        <p>
          SotaSari (“we”) respects your privacy. This policy describes how we collect, use, and protect your information when you use our website and services.
        </p>
        <h2>Information we collect</h2>
        <p>We may collect your name, email address, shipping and billing address, and payment information when you place an order or sign up for our newsletter.</p>
        <h2>How we use it</h2>
        <p>We use this information to process orders, send order updates, respond to inquiries, and send marketing communications if you have opted in.</p>
        <h2>Contact</h2>
        <p>For privacy-related questions, contact us at support@sotāsari.com.</p>
      </div>
      <Link to="/" className={styles.back}>← Back to home</Link>
    </div>
  </main>
);

export default Privacy;
