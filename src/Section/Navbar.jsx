
import React, { useContext, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ThemeContext } from '../context/ThemeContext'
import { MdOutlineLightMode, MdLightMode } from "react-icons/md"
import { FiMenu, FiX } from "react-icons/fi"

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "SKILL", path: "/skill" },
    { name: "PROJECT", path: "/project" },
    { name: "EXPERIENCE", path: "/experience" },
    { name: "CONTACT", path: "/contact" }
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar-wrapper ${theme}`}>
      <nav className="navbar-container">

        {/* LOGO */}
        <NavLink to="/" className="navbar-logo " onClick={closeMenu}>
          <span className="logo-p ">P</span>
          <span className="logo-a ">A</span>
          <span className="logo-name">
            <span>rince</span>
            <span>Gupta</span>
          </span>
        </NavLink>

        {/* DESKTOP NAVIGATION */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* THEME TOGGLE */}
        <div className="navbar-theme">
          <button
            type="button"
            onClick={() => theme !== "light" && toggleTheme()}
            className={`theme-option ${theme === "light" ? "selected" : ""}`}
            aria-pressed={theme === "light"}
          >
            <MdOutlineLightMode />
            
          </button>

          <button
            type="button theme-toggle"
            onClick={() => theme !== "dark" && toggleTheme()}
            className={`theme-option ${theme === "dark" ? "selected" : ""}`}
            aria-pressed={theme === "dark"}
          >
            <MdLightMode />
           
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </nav>

      {/* MOBILE NAVIGATION BOX */}
      <div className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={closeMenu}
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

    </header>
  )
}

export default Navbar
