// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"; // Framer Motion for smooth fade-in animations
import "./Pages.css"; // Shared page styles including story card styling

/**
 * OurStory Component
 * Displays the couple's love story across three key moments
 * Features: animated cards with icons, fade-in animations on scroll, inspiring quote
 * Layout: Responsive grid that adapts from 3 columns to 1 column on mobile
 */
const OurStory = () => {
  return (
    <section className="story-section">
      <div className="container">
        {/* Page header with animated eyebrow, title, and subtitle */}
        <motion.div
          className="story-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="story-eyebrow">Our Journey</div>
          <h1 className="story-title">A Love Written With Mercy</h1>
          <p className="story-subtitle">
            A simple beginning, a beautiful promise, and a lifetime of blessings
            ahead. Here is a glimpse into our story.
          </p>
        </motion.div>

        {/* Grid of three story cards with staggered animation delays */}
        <div className="story-grid">
          {/* Card 1: How We Met - First encounter and connection */}
          <motion.article
            className="story-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="story-icon">🌙</div>
            <h3>How We Met</h3>
            <p>
              A quiet moment became a meaningful connection. We found comfort in
              shared values, faith, and laughter.
            </p>
          </motion.article>

          {/* Card 2: The Proposal - Engagement moment with family blessings */}
          <motion.article
            className="story-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="story-icon">💍</div>
            <h3>The Proposal</h3>
            <p>
              With family blessings and heartfelt duas, a beautiful question was
              asked and a joyful yes was given.
            </p>
          </motion.article>

          {/* Card 3: Forever Ahead - Looking forward to marriage and future together */}
          <motion.article
            className="story-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="story-icon">✨</div>
            <h3>Forever Ahead</h3>
            <p>
              We step forward with gratitude, prayer, and excitement for the
              journey we are about to begin together.
            </p>
          </motion.article>
        </div>

        {/* Inspiring Quranic-inspired quote with scale animation */}
        <motion.div
          className="story-quote"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
            "And He placed between you affection and mercy" – a promise we hold
            close every day.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;
