import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaPinterestP } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';
import styles from './Footer.module.css';

const FOOTER_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
];

const SOCIAL = [
  { href: 'https://instagram.com', icon: FaInstagram, label: 'Instagram' },
  { href: 'https://facebook.com', icon: FaFacebookF, label: 'Facebook' },
  { href: 'https://tiktok.com', icon: SiTiktok, label: 'TikTok' },
  { href: 'https://pinterest.com', icon: FaPinterestP, label: 'Pinterest' },
];

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Thanks for subscribing with ${email}`);
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.brandName}>
              SotaSari
            </Link>
            <p className={styles.tagline}>
              Timeless clothing for the modern you. Quality fabrics, thoughtful design.
            </p>
          </div>
          <div>
            <h3 className={styles.heading}>Quick Links</h3>
            <ul className={styles.links}>
              {FOOTER_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={styles.heading}>Newsletter</h3>
            <p className={styles.newsletterText}>
              Subscribe for new arrivals, offers, and style tips.
            </p>
            <form onSubmit={handleNewsletter} className={styles.newsletterForm}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className={styles.newsletterInput}
                aria-label="Email for newsletter"
              />
              <button type="submit" className={styles.newsletterButton}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className={styles.socialRow}>
          <div className={styles.social}>
            {SOCIAL.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label={label}
              >
                <Icon className={styles.socialIcon} aria-hidden />
              </a>
            ))}
          </div>
          <div className={styles.paymentIcons} aria-hidden>
            <span className={styles.paymentLabel}>We accept</span>
            <span className={styles.paymentText}>Visa • Mastercard • Amex • PayPal</span>
          </div>
        </div>
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} SotaSari. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
