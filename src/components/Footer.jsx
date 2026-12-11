import { FaGithub, FaHeart, FaLinkedin, FaEnvelope, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { profile } from "../data/profile";



const Footer = ({ darkMode }) => {
    const currentYear = new Date().getFullYear();
  return (
    <footer 
    style={{
        background: darkMode 
        ? 'linear-gradient(to bottom, #000000, #111827)'
        : 'linear-gradient(to bottom, #f3f4f6, #e5e7db)',
        borderColor: darkMode ? '#374151' : '#d1d5db'
    }}
    className="border-t"
    >
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 
                    className="text-2xl font-bold mb-2 text-orange-500 dark:text-white">
                        {profile.name}
                    </h3>
                    <p
                    className="text-sm"
                    style={{
                        color: darkMode ? '#9ca3af' : '#6b7280'
                    }}>
                        {profile.role}
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                    {[
                      [FaGithub, 'GitHub', profile.github],
                      [FaLinkedin, 'LinkedIn', profile.linkedin],
                      [FaInstagram, 'Instagram', profile.instagram],
                      [FaFacebook, 'Facebook', profile.facebook],
                      ...(profile.showPhone ? [[FaWhatsapp, 'WhatsApp', profile.whatsapp]] : []),
                      [FaEnvelope, 'Email', `mailto:${profile.email}`],
                    ].map(([Icon, label, href]) => (
                      <a key={label} href={href} aria-label={label} title={label} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 hover:bg-orange-500 hover:text-white transition-all bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-[#374151]">
                        <Icon aria-hidden="true" />
                      </a>
                    ))}
                </div>
                <div className="text-center md:text-right">
                    <p className="text-sm flex items-center justify-end gap-1 text-[#6b7280] dark:text-[#9ca3af]">
                        © {currentYear} Made with
                        <FaHeart className="text-red-500"/>
                        by <span className="mt-1 text-[#f97316]">
                            {profile.firstName}
                        </span>
                    </p>

                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer
