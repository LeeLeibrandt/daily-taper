import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui';
import styles from './HeroSectionV2.module.css';

export const HeroSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.5;

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* Background Video/Image */}
      <div className={styles.mediaContainer}>
        <div
          className={styles.parallaxImage}
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=2000&q=80"
            alt="Daily Taper"
            className={styles.heroImage}
          />
        </div>
        <div className={styles.overlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.contentInner}>
          {/* Animated Label */}
          <div className={styles.label}>
            <span className={styles.labelDot}></span>
            <span className={styles.labelText}>New Collection</span>
          </div>

          {/* Main Heading - Staggered Animation */}
          <h1 className={styles.title}>
            <span className={styles.titleLine}>
              <span className={styles.titleWord}>DAILY</span>
            </span>
            <span className={styles.titleLine}>
              <span className={styles.titleWord}>TAPER</span>
            </span>
          </h1>

          {/* Tagline */}
          <p className={styles.tagline}>
            Japanese-inspired silhouettes.
            <br />
            Made for modern life.
          </p>

          {/* CTA Buttons */}
          <div className={styles.actions}>
            <Link to="/shop" className={styles.primaryButton}>
              <span className={styles.buttonText}>Explore Collection</span>
              <span className={styles.buttonArrow}>→</span>
            </Link>
            <Link to="/about" className={styles.secondaryButton}>
              <span>Our Story</span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className={styles.scrollIndicator}>
            <div className={styles.scrollLine}></div>
            <span className={styles.scrollText}>Scroll to explore</span>
          </div>
        </div>
      </div>

      {/* Floating Info Cards */}
      <div className={styles.infoCards}>
        <div className={`${styles.infoCard} ${styles.infoCard1}`}>
          <div className={styles.infoNumber}>01</div>
          <div className={styles.infoText}>Balloon Fit</div>
        </div>
        <div className={`${styles.infoCard} ${styles.infoCard2}`}>
          <div className={styles.infoNumber}>02</div>
          <div className={styles.infoText}>Barrel Fit</div>
        </div>
        <div className={`${styles.infoCard} ${styles.infoCard3}`}>
          <div className={styles.infoNumber}>03</div>
          <div className={styles.infoText}>Straight Taper</div>
        </div>
      </div>
    </section>
  );
};
