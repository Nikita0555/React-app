import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo2.png'
import { HashLink } from 'react-router-hash-link'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar container dark-nav">
      <HashLink smooth to="#hero" onClick={closeMenu} className="logo-link">
        <img src={logo} alt="Bardiya Medical Store logo" className="logo" />
      </HashLink>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'open' : ''}`}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li>
          <HashLink smooth to="#hero" className="Link" onClick={closeMenu}>
            Home
          </HashLink>
        </li>
        <li>
          <HashLink smooth to="#doctors" className="Link" onClick={closeMenu}>
            Our Doctors
          </HashLink>
        </li>
        <li>
          <HashLink smooth to="#about" className="Link" onClick={closeMenu}>
            About us
          </HashLink>
        </li>
        <li>
          <HashLink smooth to="#services" className="Link" onClick={closeMenu}>
            Services
          </HashLink>
        </li>
        <li>
          <Link to="/contact" className="Link" onClick={closeMenu}>
            Contact us
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar