import React from 'react';
import { motion } from 'framer-motion';
import styles from './Blog.module.css';

const POSTS = [
  { id: 1, title: 'How to build a capsule wardrobe', date: 'Feb 10, 2025', excerpt: 'Start with neutrals and a few accent pieces. We break down the essentials.' },
  { id: 2, title: 'Spring 2025 lookbook', date: 'Feb 1, 2025', excerpt: 'New arrivals and styling ideas for the season ahead.' },
  { id: 3, title: 'Care guide: keeping your pieces fresh', date: 'Jan 20, 2025', excerpt: 'Simple tips to wash, store, and care for your SotaSari pieces.' },
];

const Blog = () => (
  <main className={styles.main}>
    <div className={styles.container}>
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Blog
      </motion.h1>
      <p className={styles.intro}>
        Style tips, lookbooks, and behind-the-scenes from SotaSari.
      </p>
      <ul className={styles.list}>
        {POSTS.map((post, i) => (
          <motion.li
            key={post.id}
            className={styles.card}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
          >
            <article>
              <time className={styles.date} dateTime="2025-02-10">{post.date}</time>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <span className={styles.readMore}>Read more</span>
            </article>
          </motion.li>
        ))}
      </ul>
    </div>
  </main>
);

export default Blog;
