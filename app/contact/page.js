'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, Send, ArrowLeft, Github, Linkedin, Instagram } from 'lucide-react'

export default function Contact() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    alert('Thank you for your message! I&apos;ll get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setIsSubmitting(false)
  }

  return (
    <main className={`min-h-screen transition-all duration-500 ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      {/* Navigation */}
      <nav className={`${isDarkMode ? 'bg-gray-800/90 border-gray-700' : 'bg-white/90 border-gray-200'} backdrop-blur-sm border-b fixed top-0 w-full z-50 transition-all duration-500`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Rejean<span className="text-blue-500">.</span>
            </div>
            <div className="flex space-x-8">
              <Link href="/" className={`${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}>
                Home
              </Link>
              <Link href="/about" className={`${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}>
                About
              </Link>
              <Link href="/contact" className={`${isDarkMode ? 'text-white hover:text-blue-500' : 'text-gray-700 hover:text-blue-600'} transition-colors duration-200 font-medium`}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button and Theme Toggle */}
          <div className="flex justify-between items-center mb-12">
            <Link href="/" className={`inline-flex items-center gap-2 transition-colors duration-200 ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            
            <button
              onClick={toggleTheme}
              className={`font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                isDarkMode 
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-gray-900' 
                  : 'bg-gray-800 hover:bg-gray-900 text-white'
              }`}
            >
              {isDarkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-200'} backdrop-blur-sm border rounded-2xl p-8 lg:p-12 shadow-2xl transition-all duration-500`}>
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Get In Touch
              </h1>
              <p className={`text-xl max-w-2xl mx-auto transition-all duration-500 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Ready to start your next project? Let&apos;s discuss how we can work together to bring your ideas to life.
              </p>
              <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className={`text-2xl font-semibold mb-6 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Let&apos;s Connect
                  </h2>
                  <p className={`leading-relaxed mb-8 transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    I&apos;m always interested in new opportunities and collaborations. 
                    Whether you have a project in mind or just want to say hello, 
                    I&apos;d love to hear from you.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-500 ${isDarkMode ? 'bg-gray-700/30 border-gray-600' : 'bg-gray-100 border-gray-300'}`}>
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Mail size={24} className="text-blue-500" />
                    </div>
                    <div>
                      <p className={`text-sm transition-all duration-500 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Email</p>
                      <p className={`transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>rejean@example.com</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-500 ${isDarkMode ? 'bg-gray-700/30 border-gray-600' : 'bg-gray-100 border-gray-300'}`}>
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Phone size={24} className="text-blue-500" />
                    </div>
                    <div>
                      <p className={`text-sm transition-all duration-500 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Phone</p>
                      <p className={`transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-500 ${isDarkMode ? 'bg-gray-700/30 border-gray-600' : 'bg-gray-100 border-gray-300'}`}>
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <MapPin size={24} className="text-blue-500" />
                    </div>
                    <div>
                      <p className={`text-sm transition-all duration-500 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Location</p>
                      <p className={`transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>San Francisco, CA</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className={`text-lg font-semibold mb-4 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Follow Me
                  </h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://github.com/rejeanzapanta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-lg transition-all duration-200 ${
                        isDarkMode 
                          ? 'bg-gray-700 hover:bg-gray-600 text-gray-400 hover:text-white' 
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Github size={24} />
                    </a>
                    <a
                      href="https://linkedin.com/in/rejeanzapanta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-lg transition-all duration-200 ${
                        isDarkMode 
                          ? 'bg-gray-700 hover:bg-gray-600 text-gray-400 hover:text-white' 
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Linkedin size={24} />
                    </a>
                    <a
                      href="https://instagram.com/jinzpnt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-lg transition-all duration-200 ${
                        isDarkMode 
                          ? 'bg-gray-700 hover:bg-gray-600 text-gray-400 hover:text-white' 
                          : 'bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Instagram size={24} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className={`block text-sm font-medium mb-2 transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                      } border`}
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className={`block text-sm font-medium mb-2 transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                      } border`}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className={`block text-sm font-medium mb-2 transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                    } border`}
                    placeholder="What&apos;s this about?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                    } border`}
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message <Send size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}