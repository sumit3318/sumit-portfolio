
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { ArrowUpRight, DownloadIcon, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import heroArt from '../assets/hero.png'
import './Hero.css'

const cvs = import.meta.glob('../assets/cv/*.pdf', {
  eager: true,
  import: 'default'
})

const CV = Object.values(cvs)[0]

const Hero = ({ darkMode }) => (
  <section
    id="home"
    aria-labelledby="cinematic-title"
    className={`cinematic-hero ${darkMode ? 'ch-dark' : 'ch-light'}`}
  >
    <div className="ch-ambient" aria-hidden="true" />

    <div className="ch-layout">

      {/* Left Side Content */}
      <div className="ch-copy">

        <div className="ch-status">
          <span />
          Available for entry-level roles
        </div>

        <p className="ch-greeting">
          Hey, I'm <strong>{profile.name}</strong>
        </p>

        <h1 id="cinematic-title">
          Python<br />
          Developer<span>.</span>
        </h1>

        <p className="ch-specialties">
          SAP ABAP <span> / </span>
          SQL <span> / </span>
          Data Analytics
        </p>

        <p className="ch-description">
          I build practical software, work with enterprise systems,
          and turn data into meaningful insights. A Computer Science
          &amp; Engineering graduate ready to contribute and grow.
        </p>

        {/* Action Buttons */}
        <div className="ch-actions">

          <a href="#projects" className="ch-button ch-primary">
            Explore my work
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>

          <a href="#contact" className="ch-button ch-outline">
            <Mail size={19} aria-hidden="true" />
            Hire me
          </a>

          {CV && (
            <a
              href={CV}
              download={`${profile.name.replace(/\s+/g, '_')}_CV.pdf`}
              className="ch-resume"
            >
              <DownloadIcon size={18} aria-hidden="true" />
              Resume
            </a>
          )}

        </div>

        {/* Location and Social Links */}
        <div className="ch-foot">

          <div className="ch-location">
            <MapPin size={17} aria-hidden="true" />
            {profile.location}
            <span className="ch-separator">·</span>
            B.Tech CSE 2026
          </div>

          <div className="ch-socials">

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin aria-hidden="true" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>

            <span>Let's connect</span>

          </div>

        </div>

      </div>

      {/* Right Side 3D Character */}
      <div className="ch-visual">

        <div className="ch-orbit ch-orbit-one" aria-hidden="true" />
        <div className="ch-orbit ch-orbit-two" aria-hidden="true" />
        <div className="ch-orbit ch-orbit-three" aria-hidden="true" />

        <span className="ch-spark ch-spark-one" aria-hidden="true">
          ✦
        </span>

        <span className="ch-spark ch-spark-two" aria-hidden="true">
          ✧
        </span>

        {/* Floating Technology Icons */}

        <div className="ch-tech ch-tech-python" aria-hidden="true">
          <span>Py</span>
          <small>PYTHON</small>
        </div>

        <div className="ch-tech ch-tech-sql" aria-hidden="true">
          <span>SQL</span>
          <small>DATABASES</small>
        </div>

        <div className="ch-tech ch-tech-sap" aria-hidden="true">
          <span>SAP</span>
          <small>ABAP</small>
        </div>

        <img
          className="ch-character"
          src={heroArt}
          alt="Illustrated developer in an orange hoodie working on a laptop"
          width="500"
          height="500"
          fetchPriority="high"
        />

        <div className="ch-visual-caption">
          <span className="ch-caption-dot" />
          CODE <span>·</span> CREATE <span>·</span> SOLVE
        </div>

      </div>

    </div>

    <a className="ch-scroll" href="#about">
      Discover more
      <span aria-hidden="true">↓</span>
    </a>

  </section>
)

export default Hero
