
import { useEffect, useRef, useState } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  DownloadIcon
} from "lucide-react";

import { profile } from "../data/profile";
import "./Navbar.css";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" }
];

const resumes = import.meta.glob("../assets/cv/*.pdf", {
  eager: true,
  import: "default"
});

const resume = Object.values(resumes)[0];

const Navbar = ({ darkMode, toggleDarkMode }) => {

  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Scroll progress and active section detection
  useEffect(() => {

    let frame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {

        const scrollTop = window.scrollY;

        const documentHeight =
          document.documentElement.scrollHeight -
          window.innerHeight;

        const progress = documentHeight > 0
          ? Math.min(100, Math.max(0,
              (scrollTop / documentHeight) * 100
            ))
          : 0;

        setScrollProgress(progress);
        setScrolled(scrollTop > 30);

        let currentSection = "home";

        navItems.forEach((item) => {

          const section = document.getElementById(item.id);

          if (
            section &&
            section.getBoundingClientRect().top <= 160
          ) {
            currentSection = item.id;
          }

        });

        if (
          documentHeight > 0 &&
          scrollTop >= documentHeight - 5
        ) {
          currentSection = "contact";
        }

        setActiveSection(currentSection);
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };

  }, []);

  // Close mobile menu on Escape or outside click
  useEffect(() => {

    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1100) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      window.removeEventListener("resize", handleResize);
    };

  }, [isMenuOpen]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (

    <header
      ref={navRef}
      className={`
        premium-navbar
        ${darkMode ? "pn-dark" : "pn-light"}
        ${scrolled ? "pn-scrolled" : ""}
      `}
    >

      {/* Website Scroll Progress */}
      <div
        className="pn-progress"
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        className="pn-container"
        aria-label="Main navigation"
      >

        {/* Logo */}
        <a
          href="#home"
          className="pn-logo"
          onClick={() => handleNavClick("home")}
        >
          {profile.firstName}<span>.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="pn-desktop-links">

          {navItems.map((item) => (

            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`
                pn-link
                ${activeSection === item.id
                  ? "pn-active"
                  : ""}
              `}
              aria-current={
                activeSection === item.id
                  ? "location"
                  : undefined
              }
            >
              {item.name}
            </a>

          ))}

        </div>

        {/* Right Side Actions */}
        <div className="pn-actions">

          {/* Theme Toggle */}
          <button
            type="button"
            className="pn-theme-button"
            onClick={toggleDarkMode}
            aria-label={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {darkMode
              ? <Sun size={20} />
              : <Moon size={20} />
            }
          </button>

          {/* Download Resume */}
          {resume && (
            <a
              href={resume}
              download="Sumit_Kumar_Resume.pdf"
              className="pn-resume"
            >
              <DownloadIcon size={16} />
              <span>Resume</span>
            </a>
          )}

          {/* Hire Me */}
          <a
            href="#contact"
            className="pn-hire"
            onClick={() => handleNavClick("contact")}
          >
            Hire Me
            <ArrowUpRight size={17} />
          </a>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="pn-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={
              isMenuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={isMenuOpen}
            aria-controls="pn-mobile-menu"
          >
            {isMenuOpen
              ? <X size={25} />
              : <Menu size={25} />
            }
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (

        <nav
          id="pn-mobile-menu"
          className="pn-mobile-menu"
          aria-label="Mobile navigation"
        >

          {navItems.map((item, index) => (

            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`
                pn-mobile-link
                ${activeSection === item.id
                  ? "pn-active"
                  : ""}
              `}
              aria-current={
                activeSection === item.id
                  ? "location"
                  : undefined
              }
              style={{ animationDelay: `${index * 40}ms` }}
            >
              {item.name}
              <ArrowUpRight size={16} />
            </a>

          ))}

          {resume && (
            <a
              href={resume}
              download="Sumit_Kumar_Resume.pdf"
              className="pn-mobile-resume"
              onClick={() => setIsMenuOpen(false)}
            >
              <DownloadIcon size={18} />
              Download Resume
            </a>
          )}

          <a
            href="#contact"
            className="pn-hire pn-mobile-hire"
            onClick={() => handleNavClick("contact")}
          >
            Hire Me
            <ArrowUpRight size={18} />
          </a>

        </nav>

      )}

    </header>

  );
};

export default Navbar;
