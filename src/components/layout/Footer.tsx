import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Section */}
          <div className={styles.section}>
            <div className={styles.logoBox}>
              <span className={styles.logoText}>DAILY TAPER</span>
            </div>
            <p className={styles.tagline}>Modern Shapes for Daily Wear</p>
            <p className={styles.description}>
              Japanese-inspired trousers focusing on balloon, barrel, and straight taper silhouettes.
              Made in Cape Town.
            </p>
          </div>

          {/* Shop Section */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Shop</h4>
            <ul className={styles.linkList}>
              <li>
                <Link to="/shop" className={styles.link}>
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?fit=balloon" className={styles.link}>
                  Balloon Fit
                </Link>
              </li>
              <li>
                <Link to="/shop?fit=barrel" className={styles.link}>
                  Barrel Fit
                </Link>
              </li>
              <li>
                <Link to="/shop?fit=straight" className={styles.link}>
                  Straight Taper
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Section */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Help</h4>
            <ul className={styles.linkList}>
              <li>
                <Link to="/size-guide" className={styles.link}>
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/about" className={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.link}>
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className={styles.link}>
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Connect</h4>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://instagram.com/dailytaper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@dailytaper.com"
                  className={styles.link}
                >
                  Email Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} DAILY TAPER. All rights reserved.
          </p>
          <p className={styles.madeIn}>
            Designed & Made in Cape Town, South Africa
          </p>
        </div>
      </div>
    </footer>
  );
};
