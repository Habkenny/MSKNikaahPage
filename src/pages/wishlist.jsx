// Import dependencies
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"; // Animation library for smooth transitions
import "./Pages.css"; // Shared page styles

/**
 * Wishlist Page Component
 * Displays wedding gift registry and wishlist options
 * Includes multiple gift categories with links to registries
 */
const Wishlist = () => {
  return (
    <section className="story-section">
      <div className="container">
        {/* HEADER SECTION */}
        <motion.div
          className="story-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="story-eyebrow">Our Wishlist</span>
          <h1 className="story-title">Help Us Celebrate</h1>
          <p className="story-subtitle">
            Your love and support mean more to us than any gift. Whether you
            choose to give, experience, or contribute to a cause we care about,
            we're grateful for your presence in our lives.
          </p>
        </motion.div>

        {/* CLOSING MESSAGE */}
        <motion.div
          className="wishlist-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="footer-title">Alhamdulillah...</h3>
          <p className="footer-text">
            The greatest gift is your presence and your blessings on our special
            day. Whether you're near or far, your love and good wishes are all
            we truly need. We can't wait to celebrate with you!
          </p>
          <p className="footer-signature">
            With all our love & gratitude,
            <br />
            Maryam & Mubarak ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Wishlist;
