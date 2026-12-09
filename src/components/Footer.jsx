
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from 'react-icons/fa';

import './Footer.css';

function Footer() {
  return (
    <footer className="cp-footer">
      <div className="cp-footer-container">

        <div className="cp-footer-brand">
          <h2>Crystal <span>People Lite</span></h2>
          <p>
            A simple performance workspace for monthly employee
            reviews, feedback and growth.
          </p>

          <div className="cp-social-links">
            <a href="https://www.linkedin.com/company/crystal-logistic-cool-chain-ltd/"
              target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="https://www.instagram.com/crystalgroup.in"
              target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="https://www.facebook.com/"
              target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="https://www.youtube.com/@CrystalLogisticCoolChainLtd"
              target="_blank" rel="noreferrer" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="cp-footer-contact">
          <h3>Contact Crystal Group</h3>

          <p>
            <FaEnvelope />
            <a href="mailto:marketing@crystalgroup.in">
              marketing@crystalgroup.in
            </a>
          </p>

          <p>
            <FaPhoneAlt />
            <a href="tel:+919136121497">+91 91361 21497</a>
          </p>

          <p>
            <FaMapMarkerAlt />
            Mumbai, Maharashtra, India
          </p>

          <a
            className="cp-footer-website"
            href="https://www.crystalgroup.in/"
            target="_blank"
            rel="noreferrer"
          >
            Visit Official Website ↗
          </a>
        </div>

      </div>

      <div className="cp-footer-bottom">
        <p>© {new Date().getFullYear()} Crystal People Lite</p>
        <p>Internal Hiring Prototype · Not an official production platform</p>
      </div>
    </footer>
  );
}

export default Footer;
