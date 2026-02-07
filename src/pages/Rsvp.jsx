// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import RSVPForm from "../components/RSVPForm";
import "./Pages.css";

const Rsvp = () => {
  return (
    <section className="rsvp-page">
      <div className="container">
        <motion.div
          className="rsvp-page-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="story-eyebrow">Join Us</div>
        </motion.div>
      </div>
      <RSVPForm />
    </section>
  );
};

export default Rsvp;
