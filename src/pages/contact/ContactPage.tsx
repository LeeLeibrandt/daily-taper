import React, { useState } from 'react';
import { Heading, Text, Button, Divider } from '../../components/ui';
import styles from './ContactPage.module.css';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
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
      <div className="container">
        <div className={styles.header}>
          <Text variant="caption" color="secondary">
            Get in Touch
          </Text>
          <Heading level={1}>Contact Us</Heading>
          <Text className={styles.subtitle}>
            Have questions about sizing, orders, or our trousers? We're here to
            help.
          </Text>
        </div>

        <div className={styles.grid}>
          {/* Contact Form */}
          <div className={styles.formSection}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject" className={styles.label}>
                  Subject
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
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className={styles.textarea}
                />
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className={styles.infoSection}>
            <div className={styles.infoBlock}>
              <Heading level={4}>Email</Heading>
              <Text>
                <a href="mailto:hello@dailytaper.com" className={styles.link}>
                  hello@dailytaper.com
                </a>
              </Text>
              <Text variant="small" color="muted">
                We aim to respond within 24 hours
              </Text>
            </div>

            <Divider spacing="md" />

            <div className={styles.infoBlock}>
              <Heading level={4}>Instagram</Heading>
              <Text>
                <a
                  href="https://instagram.com/dailytaper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  @dailytaper
                </a>
              </Text>
              <Text variant="small" color="muted">
                Follow for updates and styling inspiration
              </Text>
            </div>

            <Divider spacing="md" />

            <div className={styles.infoBlock}>
              <Heading level={4}>Location</Heading>
              <Text>Cape Town, South Africa</Text>
              <Text variant="small" color="muted">
                Studio visits by appointment only
              </Text>
            </div>

            <Divider spacing="md" />

            <div className={styles.infoBlock}>
              <Heading level={4}>FAQ</Heading>
              <Text variant="small">
                Before reaching out, check our{' '}
                <a href="/size-guide" className={styles.link}>
                  Size Guide
                </a>{' '}
                for fit and measurement questions.
              </Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
