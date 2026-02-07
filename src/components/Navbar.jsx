// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import mskMaryamLogo from "../images/mskmaryamlogo.png";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `btn btn-link ${isActive ? "nav-link-active" : ""}`;

  return (
    <motion.header
      className="nav shadow-sm"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-inner container d-flex align-items-center justify-content-between py-2">
        <NavLink to="/" className="nav-brand">
          <div className="nav-left d-flex align-items-center gap-3">
            <div className="nav-logo-icon">
              <img src={mskMaryamLogo} alt="MSK and Maryam logo" />
            </div>
            <div className="nav-text-group">
              <span className="fw-bold text-uppercase nav-title-primary">
                The Blessed Union
              </span>
              <span className="fw-bold text-uppercase nav-title-arabic">
                الزّواج المبارك
              </span>
            </div>
          </div>
        </NavLink>
        <nav className="nav-links d-flex align-items-center gap-3">
          <motion.div
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <NavLink to="/our-story" className={navLinkClass}>
              Our Story
            </NavLink>
          </motion.div>
          <motion.div
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <NavLink to="/wishlist" className={navLinkClass}>
              Wishlist
            </NavLink>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <NavLink to="/rsvp" className="nav-cta btn btn-primary px-3">
              RSVP
            </NavLink>
          </motion.div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
