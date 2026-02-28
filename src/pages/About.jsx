import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => (
  <main className={styles.main}>
    <div className={styles.container}>
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        About SotaSari
      </motion.h1>
      <motion.section
        className={styles.section}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <p className={styles.lead}>
          We believe in clothing that lasts—thoughtfully designed, responsibly made, and built for everyday life.
        </p>
        <p className={styles.body}>
          SotaSari started with a simple idea: create pieces you’ll reach for again and again. We focus on soft neutrals, clean lines, and a touch of color where it matters. Every piece is chosen for quality and versatility, so you can mix, layer, and live in them.
        </p>
        <p className={styles.body}>
          From our studio to your wardrobe, we’re committed to transparency, fair practices, and a smaller footprint. Thank you for being part of our story.
        </p>
      </motion.section>
      <motion.section
        className={styles.values}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <h2 className={styles.valuesTitle}>What we stand for</h2>
        <ul className={styles.valuesList}>
          <li><strong>Quality</strong> — Fabrics and construction that hold up over time.</li>
          <li><strong>Simplicity</strong> — Design that feels fresh without chasing trends.</li>
          <li><strong>Responsibility</strong> — Better choices for people and the planet.</li>
        </ul>
      </motion.section>
    </div>
  </main>
);

export default About;
