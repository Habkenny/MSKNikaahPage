// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./Hero.css";
import mskmaryamlogo from "../images/mskmaryamlogo.png";

const Hero = () => {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="hero-ornaments">
        <svg
          className="ornament ornament-top-left"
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
            opacity="0.2"
          />
          <circle
            cx="30"
            cy="30"
            r="22"
            stroke="var(--accent-light)"
            strokeWidth="1.5"
            opacity="0.2"
          />
          <circle
            cx="30"
            cy="30"
            r="16"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.15"
          />
        </svg>
        <svg
          className="ornament ornament-bottom-right"
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
        >
          <path
            d="M10 40C10 22.3 22.3 10 40 10C57.7 10 70 22.3 70 40C70 57.7 57.7 70 40 70C22.3 70 10 57.7 10 40"
            stroke="var(--accent-light)"
            strokeWidth="1.5"
            opacity="0.15"
          />
          <path
            d="M20 40C20 28.95 28.95 20 40 20C51.05 20 60 28.95 60 40C60 51.05 51.05 60 40 60C28.95 60 20 51.05 20 40"
            stroke="var(--accent)"
            strokeWidth="1.5"
            opacity="0.15"
          />
        </svg>
      </div>
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">✨ The Blessed Union ✨</div>
          <h1 className="hero-title">
            <span className="name-maryam">Maryam Atinuke</span>{" "}
            <span className="ampersand">&amp;</span>{" "}
            <span className="name-mubarak">Mubarak Abolore</span> are Getting
            Married
          </h1>
          <div className="hero-divider" aria-hidden="true">
            <svg
              width="120"
              height="40"
              viewBox="0 0 120 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 20C15 20 18 10 25 10C32 10 35 30 42 30C49 30 52 10 59 10C66 10 69 30 76 30C83 30 86 10 93 10C100 10 103 30 110 30"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="60" cy="20" r="4" fill="var(--accent-light)" />
              <circle
                cx="40"
                cy="20"
                r="2"
                fill="var(--accent)"
                opacity="0.6"
              />
              <circle
                cx="80"
                cy="20"
                r="2"
                fill="var(--accent)"
                opacity="0.6"
              />
            </svg>
          </div>
          <h3 className="hero-text">
            <strong> Bismillah!</strong> We joyfully invite you to celebrate our
            blessed union with family and friends. Find all the wedding details
            here and RSVP to join us in this special day.
          </h3>
        </div>

        <motion.div
          className="hero-gallery"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div
            className="hero-img-wrapper"
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src="https://cdn.prod.website-files.com/66fc6a06276a9506a4c81d3d/66fc70d501459effc1eb2b7f_fadi-xd-I4dR572y7l0-unsplash.jpg"
              alt="Wedding image 3"
              className="hero-img-large"
              width="800"
            />
          </motion.div>
          <motion.div
            className="hero-img-wrapper"
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img
              src={mskmaryamlogo}
              alt="MSK and Maryam logo"
              className="hero-img-large"
              width="800"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
