
import {
  FaCode,
  FaDatabase,
  FaChartBar,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaBriefcase
} from "react-icons/fa";

import aboutArt from "../assets/about.png";
import { profile } from "../data/profile";
import "./About.css";

// Automatically use a professional photo when available
const photos = import.meta.glob(
  "../assets/profile/photo.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default"
  }
);

const photo = Object.values(photos)[0];

const expertise = [
  {
    number: "01",
    icon: FaCode,
    title: "Software Development",
    description:
      "Building practical applications using Python, SQL and full-stack technologies.",
    skills: ["Python", "SQL", "React.js"]
  },
  {
    number: "02",
    icon: FaDatabase,
    title: "SAP ABAP",
    description:
      "Working with enterprise systems, ALV reports, DDIC and Module Pool programming.",
    skills: ["ABAP", "ALV", "DDIC"]
  },
  {
    number: "03",
    icon: FaChartBar,
    title: "Data Analytics",
    description:
      "Transforming raw data into meaningful insights through analysis and visualization.",
    skills: ["Pandas", "NumPy", "Power BI"]
  }
];

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={`premium-about ${
        darkMode ? "pa-dark" : "pa-light"
      }`}
    >
      <div className="pa-container">

        {/* Section Heading */}

        <header className="pa-heading">

          <div className="pa-eyebrow">
            <span />
            GET TO KNOW ME
            <span />
          </div>

          <h2 id="about-title">
            Beyond the <span>Code.</span>
          </h2>

          <p>
            A little about who I am, what I do,
            and where I want to go.
          </p>

        </header>

        {/* Main Bento Grid */}

        <div className="pa-bento">

          {/* Profile Card */}

          <article className="pa-card pa-profile">

            <div className="pa-card-top">
              <span>DEVELOPER PROFILE</span>
              <span>2026</span>
            </div>

            <div className="pa-portrait">

              <div
                className="pa-portrait-glow"
                aria-hidden="true"
              />

              <img
                src={photo || aboutArt}
                className={
                  photo
                    ? "pa-real-photo"
                    : "pa-illustration"
                }
                alt={
                  photo
                    ? profile.name
                    : "Illustrated developer avatar"
                }
                loading="lazy"
              />

            </div>

            <div className="pa-profile-info">

              <h3>{profile.name}</h3>

              <p>Computer Science Graduate</p>

              <div className="pa-available">
                <span />
                Open to opportunities
              </div>

              <div className="pa-socials">

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FaLinkedin />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <FaGithub />
                </a>

              </div>

            </div>

          </article>

          {/* About Introduction */}

          <article className="pa-card pa-story">

            <span className="pa-label">
              MY STORY
            </span>

            <h3>
              Turning ideas into
              <span> real-world solutions.</span>
            </h3>

            <p>{profile.aboutText}</p>

            <a
              href="#projects"
              className="pa-text-link"
            >
              Explore my projects
              <FaArrowRight />
            </a>

          </article>

          {/* Education Card */}

          <article className="pa-card pa-education">

            <div className="pa-icon">
              <FaGraduationCap />
            </div>

            <span className="pa-label">
              EDUCATION
            </span>

            <h3>B.Tech CSE</h3>

            <p>
              Budge Budge Institute of Technology
            </p>

            <p>MAKAUT, Kolkata</p>

            <div className="pa-year">
              2022 — 2026
            </div>

          </article>

          {/* Location Card */}

          <article className="pa-card pa-location">

            <div className="pa-icon">
              <FaMapMarkerAlt />
            </div>

            <span className="pa-label">
              BASED IN
            </span>

            <h3>Bengaluru</h3>

            <p>Karnataka, India</p>

            <div className="pa-location-footer">
              Open to on-site, hybrid and
              remote opportunities.
            </div>

          </article>

          {/* Technical Expertise */}

          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="pa-card pa-expertise"
                key={item.title}
              >

                <div className="pa-expertise-top">

                  <div className="pa-icon">
                    <Icon />
                  </div>

                  <span className="pa-number">
                    {item.number}
                  </span>

                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="pa-tags">

                  {item.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}

                </div>

              </article>
            );
          })}

          {/* Career Objective */}

          <article className="pa-card pa-career">

            <div className="pa-career-content">

              <div className="pa-eyebrow">
                <FaBriefcase />
                MY NEXT CHAPTER
              </div>

              <h3>
                Ready to build something
                <span> meaningful.</span>
              </h3>

              <p>
                I am seeking entry-level opportunities
                in Python Development, SAP ABAP,
                Software Development and Data Analytics,
                where I can apply my technical skills,
                learn from experienced professionals
                and contribute to real-world projects.
              </p>

              <div className="pa-actions">

                <a
                  href="#contact"
                  className="pa-primary-button"
                >
                  Let's Connect
                  <FaArrowRight />
                </a>

                <a
                  href="#experience"
                  className="pa-outline-button"
                >
                  My Experience
                </a>

              </div>

            </div>

            <div
              className="pa-career-art"
              aria-hidden="true"
            >
              <FaCode />
            </div>

          </article>

        </div>

      </div>

    </section>
  );
};

export default About;
