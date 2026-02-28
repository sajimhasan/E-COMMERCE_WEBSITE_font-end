import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Carousel.module.css';

const Carousel = ({ children, className = '', autoPlayMs = 0 }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const items = React.Children.toArray(children);
  const count = items.length;
  const ref = useRef(null);

  const goTo = (i) => {
    const next = (i + count) % count;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  useEffect(() => {
    if (autoPlayMs <= 0 || count <= 1) return;
    const t = setInterval(() => goTo(index + 1), autoPlayMs);
    return () => clearInterval(t);
  }, [autoPlayMs, index, count]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };
  const handleTouchEnd = (e) => {
    if (touchStart == null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goTo(index + 1);
      else goTo(index - 1);
    }
    setTouchStart(null);
  };

  return (
    <div
      className={`${styles.carousel} ${className}`}
      ref={ref}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.slider}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 120 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 120 }}
            transition={{ duration: 0.3 }}
            className={styles.slide}
          >
            {items[index]}
          </motion.div>
        </AnimatePresence>
      </div>
      {count > 1 && (
        <>
          <div className={styles.dots}>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.arrowPrev}
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            className={styles.arrowNext}
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

export default Carousel;
