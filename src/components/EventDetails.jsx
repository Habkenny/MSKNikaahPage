// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./EventDetails.css";

/**
 * EventDetails Component
 * Displays complete wedding event information including:
 * - Date and time with ceremony details
 * - Venue location with map link and transportation
 * - Dress code with color swatches for each group
 * - RSVP deadline and contact information
 */
const EventDetails = () => {
  // Animation variants for staggered card entrance
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  // Color codes for dress code section
  const dressCodeGroups = [
    {
      group: "Bride's Family",
      colors: ["#FFFFFF", "#FFB6D9"],
      names: ["White", "Baby Pink"],
    },
    {
      group: "Groom's Family",
      colors: ["#FFFFFF", "#800020"],
      names: ["White", "Burgundy"],
    },
    {
      group: "Couple's Friends (Males)",
      colors: ["#FFFFFF", "#6B4423"],
      names: ["White", "Chocolate"],
    },
    {
      group: "Couple's Friends (Females)",
      colors: ["#D4B29E", "#6B4423"],
      names: ["Beige", "Chocolate"],
    },
  ];

  return (
    <section className="section">
      <div className="container">
        {/* Page Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Event Details</h2>
          <p className="section-subtitle">
            We're really excited to see you, and hope you can join us for our
            special day! Here's everything you need to know.
          </p>
        </motion.div>

        {/* Main Details Cards - When, Where, Dress Code */}
        <div className="details-grid">
          <motion.article
            className="detail-card"
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
          >
            <div className="card-icon">📅</div>
            <div className="detail-label">When</div>
            <h3 className="detail-heading">Saturday, May 9, 2026</h3>
            <p className="detail-body">10:00 AM</p>
            <div className="card-decoration"></div>
          </motion.article>

          <motion.article
            className="detail-card"
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
          >
            <div className="card-icon">📍</div>
            <div className="detail-label">Where</div>
            <h3 className="detail-heading">
              Esmerado Hall &amp; Events Centre
            </h3>
            <p className="detail-body">
              12, Community Bus Stop, Threeco Estate, (After Conoil Filling
              Station) Off Lambe Road, Via Giwa, Ogun State.
            </p>
            <motion.a
              href="https://maps.app.goo.gl/L2c3umVZoCZbu3M8A"
              className="detail-link"
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
            >
              View direction on map
            </motion.a>
            <div className="card-decoration"></div>
          </motion.article>

          <motion.article
            className="detail-card dress-code-card"
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
          >
            <div className="card-icon">🎨</div>
            <div className="detail-label">Dress Code</div>
            <div className="dress-codes">
              {dressCodeGroups.map((group, idx) => (
                <div key={idx} className="dress-code-item">
                  <p className="dress-code-group">{group.group}</p>
                  <div className="color-swatches">
                    {group.colors.map((color, colorIdx) => (
                      <div key={colorIdx} className="swatch-wrapper">
                        <div
                          className="color-swatch"
                          style={{ backgroundColor: color }}
                          title={group.names[colorIdx]}
                        ></div>
                        <span className="swatch-label">
                          {group.names[colorIdx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="card-decoration"></div>
          </motion.article>
        </div>

        {/* RSVP Banner */}
        <motion.div
          className="rsvp-banner"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="rsvp-content">
            {/* Header Section */}
            <motion.div
              className="rsvp-header"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="rsvp-title">Let's Celebrate Together! 💕</h3>
              <p className="rsvp-subtitle">
                Your presence is the greatest gift we could ask for
              </p>
            </motion.div>

            {/* RSVP Deadline Box */}
            <motion.div
              className="rsvp-deadline-box"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <span className="deadline-label">RSVP Deadline</span>
              <span className="deadline-date">1st May, 2026</span>
            </motion.div>

            {/* Contact Section */}
            <motion.div
              className="rsvp-contacts"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="contacts-label">Questions? Reach out to us:</p>

              {/* Contact Cards Grid */}
              <div className="contacts-grid">
                {/* Bride Contact Card */}
                <motion.div
                  className="contact-card bride-card"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="card-header">
                    <span className="contact-emoji">👰</span>
                    <h4 className="contact-title">Bride</h4>
                  </div>
                  <div className="contact-details">
                    <motion.a
                      href="tel:+2347000000000"
                      className="contact-phone"
                      whileHover={{ x: 4 }}
                    >
                      <span className="phone-label">Bride1:</span>
                      <span className="phone-number">+234 700 000 000</span>
                    </motion.a>
                    <motion.a
                      href="tel:+2347000600000"
                      className="contact-phone"
                      whileHover={{ x: 4 }}
                    >
                      <span className="phone-label">Bride2:</span>
                      <span className="phone-number">+234 700 0600 000</span>
                    </motion.a>
                  </div>
                </motion.div>

                {/* Groom Contact Card */}
                <motion.div
                  className="contact-card groom-card"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="card-header">
                    <span className="contact-emoji">🤵</span>
                    <h4 className="contact-title">Groom</h4>
                  </div>
                  <div className="contact-details">
                    <motion.a
                      href="tel:+2347000000000"
                      className="contact-phone"
                      whileHover={{ x: 4 }}
                    >
                      <span className="phone-label">Groom1:</span>
                      <span className="phone-number">+234 700 000 000</span>
                    </motion.a>
                    <motion.a
                      href="tel:+2347030000000"
                      className="contact-phone"
                      whileHover={{ x: 4 }}
                    >
                      <span className="phone-label">Groom2:</span>
                      <span className="phone-number">+234 703 000 000</span>
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Footer Message */}
            <motion.p
              className="rsvp-footer-message"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              We can't wait to celebrate this special milestone with you!
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetails;
