import React, { useState } from 'react';
import { FiMessageCircle } from 'react-icons/fi';
import styles from './LiveChat.module.css';

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.fab}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open live chat'}
        aria-expanded={isOpen}
      >
        <FiMessageCircle className={styles.fabIcon} aria-hidden />
      </button>
      {isOpen && (
        <div className={styles.panel} role="dialog" aria-label="Live chat support">
          <div className={styles.panelHeader}>
            <span>Live support</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>
          <div className={styles.panelBody}>
            <p className={styles.panelText}>
              Hi! How can we help? Our team usually replies within a few minutes.
            </p>
            <a
              href="mailto:support@sotāsari.com"
              className={styles.panelLink}
            >
              support@sotāsari.com
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default LiveChat;
