
import React from "react";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight
} from "react-icons/fi";

import Logo from "../common/Logo";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-main">

          {/* Company Information */}
          <div className="footer-about">

            <Link to="/">
              <Logo />
            </Link>

            <p>
              Sernite delivers modern technology solutions
              that help startups and growing businesses
              build, innovate and scale.
            </p>

            <div className="footer-socials">
              <a href="https://www.linkedin.com/"
                 target="_blank"
                 rel="noreferrer"
                 aria-label="LinkedIn">
                in
              </a>

              <a href="https://www.instagram.com/"
                 target="_blank"
                 rel="noreferrer"
                 aria-label="Instagram">
                ig
              </a>

              <a href="https://www.facebook.com/"
                 target="_blank"
                 rel="noreferrer"
                 aria-label="Facebook">
                f
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div className="footer-column">

            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/technologies">Technologies</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/projects">Our Projects</Link>
            <Link to="/careers">Careers</Link>

          </div>

          {/* Services */}
          <div className="footer-column">

            <h3>Our Services</h3>

            <Link to="/services/web-development">
              Web Development
            </Link>

            <Link to="/services/software-development">
              Software Development
            </Link>

            <Link to="/services/mobile-app-development">
              Mobile App Development
            </Link>

            <Link to="/services/cloud-computing">
              Cloud Computing
            </Link>

            <Link to="/services/ai-ml">
              AI & Machine Learning
            </Link>

            <Link to="/services/crm-erp">
              CRM & ERP
            </Link>

          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">

            <h3>Contact Us</h3>

            <p>
              <FiMail />
              <span>contact@sernite.com</span>
            </p>

            <p>
              <FiPhone />
              <span>Contact details to be confirmed</span>
            </p>

            <p>
              <FiMapPin />
              <span>Company address to be confirmed</span>
            </p>

            <Link to="/contact" className="footer-contact-link">
              Get in Touch <FiArrowUpRight />
            </Link>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Sernite Technology
            Services. All rights reserved.
          </p>

          <div>
            <Link to="/faqs">FAQs</Link>
            <Link to="/contact">Contact</Link>
          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
