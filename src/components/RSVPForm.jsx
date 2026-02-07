// Import dependencies
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"; // Animation library for smooth transitions
import { useState } from "react"; // React hook for state management
import "./RSVPForm.css"; // Styles for the RSVP form

/**
 * RSVPForm Component
 * Handles wedding RSVP form submission with:
 * - Guest information collection (name, email)
 * - Attendance confirmation
 * - Guest count tracking
 * - Special messages from guests
 */
const RSVPForm = () => {
  // State: Stores all form field values
  const [formData, setFormData] = useState({
    fullName: "", // Guest's full name
    email: "", // Guest's email for contact
    attending: "", // "yes" or "no" attendance status
    guests: "1", // Number of guests attending (only if attending = "yes")
    message: "", // Personal message from guest to the couple
  });

  // State: Tracks whether form has been successfully submitted
  const [isSubmitted, setIsSubmitted] = useState(false);

  /**
   * Updates form data whenever user types in any input field
   * Allows form to be controlled by React state
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value, // Update only the changed field
    }));
  };

  /**
   * Handles form submission
   * - Prevents default form behavior
   * - Logs form data (can be replaced with API call)
   * - Shows success message
   * - Resets form after 3 seconds
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    // TODO: Integrate with backend or Google Forms API here
    // For now, form data is captured in state and can be sent to server

    // Show success message animation
    setIsSubmitted(true);

    // Auto-reset form and hide success message after 3 seconds
    setTimeout(() => {
      setFormData({
        fullName: "",
        email: "",
        attending: "",
        guests: "1",
        message: "",
      });
      setIsSubmitted(false); // Hide success message
    }, 3000);
  };

  return (
    <motion.section
      className="rsvp-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        {/* HEADER SECTION: Title, subtitle, and decorative elements */}
        <div className="rsvp-header">
          <motion.div
            className="rsvp-ornament"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle
                cx="30"
                cy="30"
                r="28"
                stroke="var(--accent)"
                strokeWidth="2"
                opacity="0.3"
              />
              <circle
                cx="30"
                cy="30"
                r="22"
                stroke="var(--accent-light)"
                strokeWidth="2"
                opacity="0.5"
              />
              <path
                d="M30 15l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z"
                fill="var(--accent)"
              />
            </svg>
          </motion.div>
          <h2 className="section-title">
            RSVP for Maryam and Mubarak's Nikaah
          </h2>
          <div className="title-divider">
            <span></span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="var(--accent)"
              />
            </svg>
            <span></span>
          </div>
          <p className="rsvp-intro">
            We're so excited to celebrate our special day with you! Please take
            a moment to fill out this form and let us know if you'll be able to
            attend our Nikaah (wedding). Your response will help us plan better,
            and we can't wait to see you!
          </p>
          <p className="rsvp-deadline">
            <strong>RSVP Deadline: May 1st, 2026</strong>
          </p>
        </div>

        {/* CONDITIONAL RENDER: Show success message OR form based on submission status */}
        {isSubmitted ? (
          // SUCCESS MESSAGE - Shown after user submits form
          <motion.div
            className="success-message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="success-icon-wrapper">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.8 }}
              >
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="10" fill="var(--accent-light)" />
                  <path
                    d="M8 12l2 2 4-4"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
              <motion.div
                className="success-confetti"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: 2 }}
              >
                ✨🎉✨
              </motion.div>
            </div>
            <h3>Thank You, {formData.fullName}! 🎉</h3>
            <p>
              We've received your RSVP and can't wait to celebrate with you on
              May 9th, 2026!
            </p>
            <p className="success-secondary">
              Baarak Allahu aleekum wa feek! (May Allah bless you and your
              family!)
            </p>
          </motion.div>
        ) : (
          // FORM - Shown when page loads or after success message disappears
          <motion.form
            className="rsvp-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* SECTION 1: Personal Information - Name and Email */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-number">1</span>
                <h3 className="section-title-small">Personal Information</h3>
              </div>

              <motion.div
                className="form-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label htmlFor="fullName">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="field-icon"
                  >
                    <path
                      d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                      fill="var(--accent)"
                    />
                  </svg>
                  Full Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </motion.div>

              <motion.div
                className="form-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <label htmlFor="email">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="field-icon"
                  >
                    <path
                      d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                      fill="var(--accent-light)"
                    />
                  </svg>
                  Email Address <span className="required"></span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="form-input"
                />
              </motion.div>
            </div>

            {/* SECTION 2: Your Attendance - Attendance confirmation and guest count */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-number">2</span>
                <h3 className="section-title-small">Your Attendance</h3>
              </div>

              <motion.div
                className="form-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="field-icon"
                  >
                    <path
                      d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"
                      fill="var(--accent-light)"
                    />
                  </svg>
                  Will you be attending the Nikaah?{" "}
                  <span className="required">*</span>
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={formData.attending === "yes"}
                      onChange={handleChange}
                      required
                    />
                    <span className="radio-text">
                      Yes, I wouldn't miss it for the world! in sha Allah
                    </span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={formData.attending === "no"}
                      onChange={handleChange}
                      required
                    />
                    <span className="radio-text">
                      Sadly, I'm unable to make it, but sending love and best
                      wishes!
                    </span>
                  </label>
                </div>
              </motion.div>

              {/* CONDITIONAL: Show guest count field only if attending = "yes" */}
              {formData.attending === "yes" && (
                <motion.div
                  className="form-group"
                  initial={{ x: -20, opacity: 0, height: 0 }}
                  animate={{ x: 0, opacity: 1, height: "auto" }}
                  exit={{ x: -20, opacity: 0, height: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  <label htmlFor="guests">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="field-icon"
                    >
                      <path
                        d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm8 0c1.66 0 2.99-1.34 2.99-3S25.66 5 24 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                        fill="var(--accent)"
                      />
                    </svg>
                    Number of Guests <span className="required">*</span>
                  </label>
                  <input
                    type="number"
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    min="1"
                    max="5"
                    className="form-input"
                  />
                  <span className="field-hint">Including yourself</span>
                </motion.div>
              )}
            </div>

            {/* SECTION 3: Special Requirements - Dietary info and personal message */}
            <div className="form-section">
              <div className="section-header">
                <span className="section-number">3</span>
                <h3 className="section-title-small">Congratulatory message</h3>
              </div>

              <motion.div
                className="form-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                <label htmlFor="message">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="field-icon"
                  >
                    <path
                      d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"
                      fill="var(--accent)"
                    />
                  </svg>
                  Message for the Couple
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your wishes, advice, or any special message for Maryam and Mubarak..."
                  rows="5"
                  className="form-textarea"
                />
              </motion.div>
            </div>

            <motion.button
              type="submit"
              className="btn-primary submit-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                style={{ marginRight: "8px" }}
              >
                <path
                  d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"
                  fill="white"
                />
              </svg>
              Submit RSVP
            </motion.button>
          </motion.form>
        )}

        <div className="rsvp-footer">
          <p>
            Thank you for being a part of our journey. We can't wait to
            celebrate together!
          </p>
          <p className="signature">With love, Maryam and Mubarak</p>
        </div>
      </div>
    </motion.section>
  );
};

export default RSVPForm;
