
import { NavLink } from 'react-router-dom';
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from 'react-icons/fa';

import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user } = useAuth();

  const dashboardPath =
    user?.role === 'manager' ? '/manager' : '/employee';

  const displayName =
    user?.employeeName || 'Manager';

  const roleName =
    user?.role === 'manager' ? 'Manager' : 'Employee';

  return (
    <header className="cp-navbar">
      <div className="cp-navbar-container">

        {/* Brand */}
        <NavLink to={dashboardPath} className="cp-brand">
          <img
            src="https://www.crystalgroup.in/_astro/crystal-logo-black.zaqV6y7O.png"
            alt="Crystal Group Logo"
            className="cp-logo"
          />

          <span className="cp-brand-divider"></span>

          <span className="cp-product-name">
            <strong>People Lite</strong>
            <small>Performance Workspace</small>
          </span>
        </NavLink>

        {/* Navigation */}
        <nav className="cp-nav-links">
          <NavLink
            to={dashboardPath}
            className={({ isActive }) =>
              isActive ? 'cp-nav-link active' : 'cp-nav-link'
            }
          >
            Dashboard
          </NavLink>

          <a
            href="https://www.crystalgroup.in/"
            target="_blank"
            rel="noreferrer"
            className="cp-nav-link"
          >
            Company Website ↗
          </a>
        </nav>

        {/* Social Icons */}
        <div className="cp-navbar-socials">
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

          <a href="https://www.youtube.com/channel/UCULkzqQ18w8g1A6Zywg9f5g"
            target="_blank" rel="noreferrer" aria-label="YouTube">
            <FaYoutube />
          </a>
        </div>

        {/* User */}
        <div className="cp-user-info">
          <div className="cp-user-avatar">
            {displayName.charAt(0).toUpperCase()}
          </div>

          <div className="cp-user-details">
            <strong>{displayName}</strong>
            <small>{roleName}</small>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
