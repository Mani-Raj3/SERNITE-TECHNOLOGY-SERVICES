
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiArrowUpRight
} from "react-icons/fi";

import Logo from "../common/Logo";
import "./Navbar.css";

const services = [
  {
    name: "Web Development",
    path: "/services/web-development"
  },
  {
    name: "Software Development",
    path: "/services/software-development"
  },
  {
    name: "Mobile App Development",
    path: "/services/mobile-app-development"
  },
  {
    name: "Android Development",
    path: "/services/android-development"
  },
  {
    name: "iOS Development",
    path: "/services/ios-development"
  },
  {
    name: "Cloud Computing",
    path: "/services/cloud-computing"
  },
  {
    name: "AI & Machine Learning",
    path: "/services/ai-ml"
  },
  {
    name: "UI/UX Design",
    path: "/services/ui-ux-design"
  },
  {
    name: "E-commerce",
    path: "/services/ecommerce"
  },
  {
    name: "CRM & ERP",
    path: "/services/crm-erp"
  }
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">

        {/* Logo */}
        <Link to="/" onClick={closeMenu}>
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          {/* Services Dropdown */}
          <div className="nav-dropdown">

            <button
              className="dropdown-toggle"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services
              <FiChevronDown />
            </button>

            <div className={`dropdown-menu ${
              servicesOpen ? "show" : ""
            }`}>

              <Link
                to="/services"
                className="dropdown-all"
                onClick={closeMenu}
              >
                View All Services
              </Link>

              {services.map((service) => (
                <Link
                  key={service.path}
                  to={service.path}
                  onClick={closeMenu}
                >
                  {service.name}
                </Link>
              ))}

              <Link to="/technologies" onClick={closeMenu}>
                Technologies
              </Link>

            </div>
          </div>

          <NavLink to="/industries" onClick={closeMenu}>
            Industries
          </NavLink>

          <NavLink to="/portfolio" onClick={closeMenu}>
            Portfolio
          </NavLink>

          <NavLink to="/careers" onClick={closeMenu}>
            Careers
          </NavLink>

          <NavLink to="/blog" onClick={closeMenu}>
            Blog
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* Mobile Quote Button */}
          <Link
            to="/request-quote"
            className="mobile-quote"
            onClick={closeMenu}
          >
            Request a Quote
          </Link>

        </nav>

        {/* Desktop CTA */}
        <Link
          to="/request-quote"
          className="navbar-cta"
        >
          Get a Quote
          <FiArrowUpRight />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
