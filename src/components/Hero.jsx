import { FaLinkedin, FaGithub, FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import hero from '../assets/hero.png'
import hi from '../assets/hi.png'
import { DownloadIcon, Mail } from 'lucide-react'
import { profile } from '../data/profile'

// Drop your photo at src/assets/profile/photo.(png|jpg|jpeg|webp) and it replaces the cartoon.
const photos = import.meta.glob('../assets/profile/photo.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
const photo = Object.values(photos)[0]
// Drop your CV at src/assets/cv/<anything>.pdf and the Download Resume button appears.
const cvs = import.meta.glob('../assets/cv/*.pdf', { eager: true, import: 'default' })
const CV = Object.values(cvs)[0]

const Hero = ({darkMode}) => {
  const socialIcons = [
    {icon: FaLinkedin, alt: 'LinkedIn', link: profile.linkedin},
    {icon: FaGithub, alt: 'GitHub', link: profile.github},
    {icon: FaInstagram, alt: 'Instagram', link: profile.instagram},
    {icon: FaFacebook, alt: 'Facebook', link: profile.facebook},
    ...(profile.showPhone ? [{icon: FaWhatsapp, alt: 'WhatsApp', link: profile.whatsapp}] : []),
  ];

  const darkTheme = {
    textPrimary: 'text-white',
    textSecondary: 'text-gray-300',
    buttonSecondary: `text-white border-2 border-orange-500 hover:bg-orange-600`,
    decorativeCircle: 'bg-orange-500 opacity-10',
  };

  const lightTheme = {
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-700',
    buttonSecondary: `text-gray-800 border-2 border-orange-500 hover:bg-orange-500 hover:text-white`,
    decorativeCircle: 'bg-orange-400 opacity-20',
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div className='relative overflow-hidden min-h-screen flex flex-col'>
      <section
      id='home'
      data-aos='fade-up'
      className='body-font z-10'>
        <div className='container mx-auto flex px-4 sm:px-8 lg:px-14 py-12 lg:py-32 flex-col lg:flex-row items-center justify-between lg:mt-0 mt-14'>
          <div className='lg:w-1/2 w-full flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0'>
            <div className='flex justify-center lg:justify-start gap-4 sm:gap-6 mb-6 sm:mb-7 w-full'>
              {socialIcons.map(({icon: Icon, alt, link}) => (
                <a
                key={alt}
                href={link}
                target='_blank'
                rel='noreferrer'
                aria-label={alt}
                className={`transform hover:scale-110 hover:text-orange-500 transition-all duration-300 ${theme.textPrimary}`}>
                  <Icon aria-hidden='true' className='w-8 h-8 sm:w-9 sm:h-9' />
                </a>
              ))}
            </div>
            <h1 className={`title-font text-3xl sm:text-4xl lg:text-5xl mb-3 font-bold ${theme.textPrimary}`}
            data-aos='fade-up'
            data-aos-delay='500'>
              Hi, I'm {profile.name}
            </h1>
            <p className='text-lg sm:text-xl font-semibold mb-4 text-transparent bg-linear-to-r from-orange-400 to-amber-500 bg-clip-text'
            data-aos='fade-up'
            data-aos-delay='550'>
              {profile.role}
            </p>
            <p className={`mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg ${theme.textSecondary}`}
            data-aos='fade-up'
            data-aos-delay='600'>
              {profile.heroText}
            </p>
            {/* Button */}
            <div className='w-full pt-4 sm:pt-6'>
              <div className='flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4'
              data-aos='fade-up'
              data-aos-delay='700'
              >
                {CV && (
                  <a href={CV} download={`${profile.name.replace(' ', '_')}_CV.pdf`} className='w-full sm:w-auto inline-flex items-center justify-center text-white bg-linear-to-r from-orange-500 to-amber-500 border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform'>
                      <DownloadIcon className='w-4 h-4 sm:h-5 sm:w-5 mr-2'/>
                      Download Resume
                  </a>
                )}
                <a href="#contact" className={`w-full sm:w-auto inline-flex items-center ${CV ? theme.buttonSecondary : 'text-white bg-linear-to-r from-orange-500 to-amber-500 hover:shadow-[0_0_40px_rgb(255,165,0,0.7)]'} justify-center py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform`}>
                    <Mail className='w-4 h-4 sm:w-5 sm:h-5 mr-2'/>
                    Contact Me
                </a>
              </div>
            </div>
          </div>
          {/* Image */}
          <div className='lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center'
          data-aos='fade-left'
          data-aos-delay='400'
          >
            <div className='relative w-4/5 sm:w-3/4 lg:w-full'>
              {photo ? (
                <div className='relative aspect-square rounded-full overflow-hidden border-4 border-orange-500/70 shadow-[0_0_60px_rgba(249,115,22,0.35)]'>
                  <img src={photo} alt={profile.name} className='w-full h-full object-cover'/>
                </div>
              ) : (
                <>
                  <div className='relative overflow-hidden'>
                    <img
                    src={hero}
                    alt="Illustration"
                    className='w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500'/>
                  </div>
                  <img
                    src={hi}
                    alt=""
                    className='absolute -top-4 sm:top-4 left-6 sm:left-20 w-14 h-14 sm:w-20 sm:h-20 object-contain animate-bounce opacity-90 z-10'/>
                </>
              )}
            </div>
          </div>
        </div>
        <div className={`absolute -top-20 -left-20 w-40 h-40 sm:w-64 sm:h-64 ${theme.decorativeCircle} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000 hidden sm:block`}>

        </div>
      </section>
    </div>
  )
}

export default Hero
