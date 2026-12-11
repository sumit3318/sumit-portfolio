
import { useState } from 'react'
import contactImg from '../assets/contact.png'
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPhoneAlt, FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import { profile } from '../data/profile'

const Contact = ({ darkMode }) => {
  // idle | sending | success | error
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [draft, setDraft] = useState(null)

  const mailtoFor = (d) =>
    `mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(
      `${d.message}\n\n- ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}`
    )}`

  // Web3Forms routes messages to the email address linked to the public access key.
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const f = new FormData(form)
    const first = String(f.get('first') || '').trim()
    const last = String(f.get('last') || '').trim()
    const d = {
      name: `${first} ${last}`.trim(),
      email: String(f.get('email') || '').trim(),
      phone: String(f.get('phone') || '').trim() || 'Not provided',
      message: String(f.get('message') || '').trim(),
      subject: `Portfolio message from ${first} ${last}`,
    }
    setDraft(d)
    setErrorMsg('')
    if (!first || !last || !d.email || !d.message) {
      setErrorMsg('Please complete all required fields.')
      setStatus('error')
      return
    }
    if (f.get('_honey')) {
      setErrorMsg('Submission rejected. Please try again.')
      setStatus('error')
      return
    }
    const key = profile.web3formsKey.trim()
    if (!key) {
      setErrorMsg('Online messaging is not configured yet.')
      setStatus('error')
      return
    }
    setStatus('sending')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: key,
          subject: d.subject,
          from_name: 'Sumit Portfolio',
          name: d.name,
          first_name: first,
          last_name: last,
          email: d.email,
          phone: d.phone,
          message: d.message,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success !== true) throw new Error('Submission failed')
      setStatus('success')
      form.reset()
      setDraft(null)
    } catch (err) {
      setErrorMsg(err.name === 'AbortError'
        ? 'The request timed out. Please try again or contact me directly.'
        : 'Please try again or contact me directly.')
      setStatus('error')
    } finally {
      clearTimeout(timeout)
    }
  }
  const links = [
    { icon: FaEnvelope, text: profile.email, href: `mailto:${profile.email}` },
    ...(profile.showPhone ? [{ icon: FaPhoneAlt, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` }] : []),
    { icon: FaLinkedin, text: 'LinkedIn', href: profile.linkedin },
    { icon: FaGithub, text: 'GitHub', href: profile.github },
    { icon: FaInstagram, text: 'Instagram', href: profile.instagram },
    { icon: FaFacebook, text: 'Facebook', href: profile.facebook },
    ...(profile.showPhone ? [{ icon: FaWhatsapp, text: 'WhatsApp', href: profile.whatsapp }] : []),
    { icon: FaMapMarkerAlt, text: profile.location },
  ]
  return (
    <section 
    id="contact"
    className="py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-10 md:mb-12"
            data-aos='fade-up'>
                <h2 
                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3"
                style={{
                    color: darkMode ? 'white' : '#1f2937'
                }}>
                    Get In <span 
                    style={{
                       background: 'linear-gradient(to right, #f97316, #f59e0b)',
                       WebkitBackgroundClip: 'text',
                       backgroundClip: 'text',
                       color: 'transparent' 
                    }}>
                        Touch
                    </span>
                </h2>
                <p
                className="text-base sm:text-lg md:text-xl"
                style={{
                    color: darkMode ? '#d1d5db' : '#6b7280'
                }}>
                   Open to Python Developer, SAP ABAP, Software Development and Data Analytics roles 
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
                <div className="flex justify-center order-2 lg:order-1"
                data-aos='fade-right'>
                    <img src={contactImg} alt="Contact" 
                    className='w-full max-w-xs sm:max-w-sm lg:max-w-md h-auto object-contain'/>
                </div>
                <form
                onSubmit={handleSubmit}
                style={{
                    background: darkMode 
                    ? 'linear-gradient(to right, #1f2937, #111827)'
                    : 'linear-gradient(to right, #ffffff, #f9fafb)',
                    borderColor: darkMode ? '#374151' : '#e5e7eb'
                }}
                className='rounded-xl p-4 sm:p-5 md:p-6 lg:p-8 border shadow-lg order-1 lg:order-2'
                data-aos='fade-left'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4'>
                        {/* First name */}
                        <input type="text" 
                        placeholder='First Name'
                        name='first' aria-label='First name' autoComplete='given-name' maxLength={80}
                        style={{
                            backgroundColor: darkMode ? '#374151' : '#faede3',
                            borderColor: darkMode ? '#4b5563' : '#d1d5db',
                            color: darkMode ? 'white' : '#1f2937'
                        }}
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all'
                        required/>

                        {/* last name */}
                        <input type="text" 
                        placeholder='Last Name'
                        name='last' aria-label='Last name' autoComplete='family-name' maxLength={80}
                        style={{
                            backgroundColor: darkMode ? '#374151' : '#faede3',
                            borderColor: darkMode ? '#4b5563' : '#d1d5db',
                            color: darkMode ? 'white' : '#1f2937'
                        }}
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all'
                        required/>
                    </div>
                    
                    {/* Email Address */}
                    <input type="email" 
                        placeholder='Email Address'
                        name='email' aria-label='Email address' autoComplete='email' maxLength={254}
                        style={{
                            backgroundColor: darkMode ? '#374151' : '#faede3',
                            borderColor: darkMode ? '#4b5563' : '#d1d5db',
                            color: darkMode ? 'white' : '#1f2937'
                        }}
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all mb-3 sm:mb-4'
                        required/>

                        {/* Phone Number */}
                        <input type="tel" 
                        placeholder='Phone Number (optional)'
                        name='phone' aria-label='Phone number (optional)' autoComplete='tel' maxLength={40}
                        style={{
                            backgroundColor: darkMode ? '#374151' : '#faede3',
                            borderColor: darkMode ? '#4b5563' : '#d1d5db',
                            color: darkMode ? 'white' : '#1f2937'
                        }}
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all mb-3 sm:mb-4'/>

                        {/* Message */}
                        <textarea
                        rows='4' 
                        placeholder='Your Message'
                        name='message' aria-label='Your message' maxLength={5000}
                        style={{
                            backgroundColor: darkMode ? '#374151' : '#faede3',
                            borderColor: darkMode ? '#4b5563' : '#d1d5db',
                            color: darkMode ? 'white' : '#1f2937'
                        }}
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all mb-3 sm:mb-6 resize-none'
                        required/>
                        <p className='mb-3 text-xs' style={{color: darkMode ? '#d1d5db' : '#4b5563'}}>Your details are sent via Web3Forms so I can respond to your enquiry. Phone number is optional.</p>
                        <input type='text' name='_honey' tabIndex={-1} autoComplete='off' style={{display:'none'}} />
                        <button
                        type='submit'
                        disabled={status === 'sending'}
                        style={{
                            background: 'linear-gradient(to right, #f97316, #f59e0b)'
                        }}
                        className='w-full py-2 sm:py-3 text-white font-semibold rounded-lg text-sm sm:text-base hover:shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed'>
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>
                        <div aria-live='polite' className='mt-3 text-sm text-center'>
                            {status === 'success' && <p className='text-green-500'>Thank you! Your message was submitted successfully.</p>}
                            {status === 'error' && (
                                <div className='text-red-400'>
                                    <p>Could not send automatically. {errorMsg}</p>
                                    <p className='mt-1'>
                                        <a href={draft ? mailtoFor(draft) : `mailto:${profile.email}`} className='underline font-semibold'>
                                            Click here to send it from your email app
                                        </a>
                                        {' '}or write to {profile.email}.
                                    </p>
                                </div>
                            )}
                        </div>
                </form>
            </div>

            <div className='flex flex-wrap justify-center gap-x-8 gap-y-3 mt-10' data-aos='fade-up'>
                {links.map(({ icon: Icon, text, href }) => {
                    const inner = (<><Icon className='text-orange-500' /><span>{text}</span></>)
                    const cls = 'inline-flex items-center gap-2 text-sm sm:text-base'
                    const st = { color: darkMode ? '#d1d5db' : '#4b5563' }
                    return href
                      ? <a key={text} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel='noreferrer' className={cls + ' hover:text-orange-500 transition-colors'} style={st}>{inner}</a>
                      : <span key={text} className={cls} style={st}>{inner}</span>
                })}
            </div>
        </div>
    </section>
  );
};

export default Contact
