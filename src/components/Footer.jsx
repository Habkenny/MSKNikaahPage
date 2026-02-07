// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-decorations">
        <svg
          className="footer-ornament footer-ornament-left"
          width="60"
          height="60"
          viewBox="0 0 60 60"
          fill="none"
        >
          <circle
            cx="30"
            cy="30"
            r="28"
            stroke="var(--accent)"
            strokeWidth="1.5"
            opacity="0.15"
          />
          <circle
            cx="30"
            cy="30"
            r="20"
            stroke="var(--accent-light)"
            strokeWidth="1.5"
            opacity="0.15"
          />
        </svg>
        <svg
          className="footer-ornament footer-ornament-right"
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
        >
          <circle
            cx="25"
            cy="25"
            r="23"
            stroke="var(--accent-light)"
            strokeWidth="1.5"
            opacity="0.15"
          />
          <circle
            cx="25"
            cy="25"
            r="15"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.1"
          />
        </svg>
      </div>

      <div className="container footer-grid">
        <motion.div
          className="footer-panel footer-brand"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="footer-kicker">The Blessed Union</div>
          <h3 className="footer-title">MSK &amp; Maryam</h3>
          <p className="footer-note">
            Thank you for celebrating our day with love, prayers, and joy.
          </p>
        </motion.div>
        <motion.div
          className="footer-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="footer-section-title">Hashtags</div>
          <ul className="footer-tags-list">
            <li>#TheBlessedUnion</li>
            <li>#MSK</li>
            <li>#Atinuke</li>
            <li>#Abolore</li>
            <li>#HalalLove</li>
            <li>#LoveTillJannah</li>
          </ul>
        </motion.div>
        <motion.div
          className="footer-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="footer-section-title">Quick Links</div>
          <ul className="footer-links-list">
            <li>
              <Link to="/rsvp">RSVP</Link>
            </li>
            <li>
              <Link to="/our-story">Our Story</Link>
            </li>
            <li>
              <a
                href="https://thesplendidsoiree-24.inawo.wedding/"
                target="_blank"
                rel="noreferrer"
              >
                Our Wishlist
              </a>
            </li>
          </ul>
        </motion.div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-left">
            <span className="me-2">
              Made with
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                style={{ verticalAlign: "middle", margin: "0 4px" }}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 16s-6-4.35-6-8.5A3.5 3.5 0 0 1 9 4.5a3.5 3.5 0 0 1 6 3c0 4.15-6 8.5-6 8.5z"
                  fill="var(--accent)"
                />
              </svg>
              by
            </span>
            <strong className="footer-names">MSK &amp; Maryam</strong>
          </div>
          <div className="footer-right">
            <span>Powered by</span>
            <span className="footer-credit">Habkenny</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
