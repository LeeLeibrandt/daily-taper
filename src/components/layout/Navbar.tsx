import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Logo */}
          <Link to="/" className={styles.logo} onClick={closeMobileMenu}>
            <div className={styles.logoBox}>
              <span className={styles.logoText}>DAILY TAPER</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className={styles.navLinks}>
            <li>
              <Link to="/shop" className={styles.navLink}>
                Shop
              </Link>
            </li>
            <li>
              <Link to="/size-guide" className={styles.navLink}>
                Size Guide
              </Link>
            </li>
            <li>
              <Link to="/about" className={styles.navLink}>
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className={styles.navLink}>
                Contact
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className={styles.menuButton}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <span className={styles.closeIcon}>✕</span>
            ) : (
              <span className={styles.hamburger}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileNavLinks}>
            <li>
              <Link
                to="/shop"
                className={styles.mobileNavLink}
                onClick={closeMobileMenu}
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/size-guide"
                className={styles.mobileNavLink}
                onClick={closeMobileMenu}
              >
                Size Guide
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={styles.mobileNavLink}
                onClick={closeMobileMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={styles.mobileNavLink}
                onClick={closeMobileMenu}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};
