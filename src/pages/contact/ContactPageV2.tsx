import React, { useState } from 'react';
import { Heading, Text, Button } from '../../components/ui';
import styles from './ContactPageV2.module.css';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <span className={styles.labelLine}></span>
            <span>Get in Touch</span>
          </div>
          <Heading level={1} className={styles.heroTitle}>
            Contact Us
          </Heading>
          <Text className={styles.heroDescription}>
            Questions about sizing, orders, or our trousers? We're here to help.
          </Text>
        </div>
      </section>

      <div className="container">
        <div className={styles.contentGrid}>
          {/* Contact Info */}
          <div className={styles.infoSection}>
            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>✉</div>
                <Heading level={4} className={styles.infoTitle}>
                  Email
                </Heading>
                <a href="mailto:hello@dailytaper.com" className={styles.infoLink}>
                  hello@dailytaper.com
                </a>
                <Text variant="small" color="muted">
                  We aim to respond within 24 hours
                </Text>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📍</div>
                <Heading level={4} className={styles.infoTitle}>
                  Location
                </Heading>
                <Text>Cape Town, South Africa</Text>
                <Text variant="small" color="muted">
                  Studio visits by appointment only
                </Text>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📷</div>
                <Heading level={4} className={styles.infoTitle}>
                  Instagram
                </Heading>
                <a
                  href="https://instagram.com/dailytaper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.infoLink}
                >
                  @dailytaper
                </a>
                <Text variant="small" color="muted">
                  Follow for updates and styling
                </Text>
              </div>
            </div>

            {/* FAQ Note */}
            <div className={styles.faqNote}>
              <Heading level={4}>Before You Reach Out</Heading>
              <Text>
                For sizing questions, check our{' '}
                <a href="/size-guide" className={styles.link}>
                  Size Guide
                </a>
                . For order status, refer to your confirmation email.
              </Text>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.formSection}>
            <div className={styles.formHeader}>
              <Heading level={2}>Send Us a Message</Heading>
              <Text>
                Fill out the form below and we'll get back to you as soon as
                possible.
              </Text>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="Your name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject" className={styles.label}>
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={styles.select}
                >
                  <option value="">Select a subject</option>
                  <option value="sizing">Sizing Question</option>
                  <option value="order">Order Inquiry</option>
                  <option value="product">Product Information</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className={styles.textarea}
                  placeholder="Tell us how we can help..."
                />
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
