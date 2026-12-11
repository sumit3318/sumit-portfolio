import { useEffect, useState } from "react"
import './index.css'
import AOS from "aos"
import 'aos/dist/aos.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import bgPhoto from "./assets/profile/background.webp"

const App = () => {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100
    });
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    AOS.refresh()
  }, [darkMode])

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark');
  }; 
  return (
    <div className={
      darkMode 
      ? 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
      : 'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
    }>
      {/* Faint fixed photo behind every section; fades in when the page opens */}
      <div
        aria-hidden="true"
        className="bg-photo pointer-events-none fixed inset-y-0 inset-x-0 mx-auto z-0 bg-no-repeat bg-center bg-cover"
        style={{
          backgroundImage: `url(${bgPhoto})`,
          width: 'min(100vw, 91.4vh)',
          '--photo-opacity': darkMode ? 0.12 : 0.07,
        }}
      />
      <div className="relative z-10">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode}/>
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode}/>
      <Skills darkMode={darkMode}/>
      <Projects darkMode={darkMode}/>
      <Experience darkMode={darkMode}/>
      <Contact darkMode={darkMode}/>
      <Footer darkMode={darkMode}/>
      </div>
    </div>
  )
}

export default App
