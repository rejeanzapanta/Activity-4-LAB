'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Github, Linkedin, Mail, ArrowRight, Sparkles, Instagram } from 'lucide-react'

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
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
              <Link href="/" className="text-white hover:text-blue-500 transition-colors duration-200 font-medium">
                Home
              </Link>
              <Link href="/about" className={`${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}>
                About
              </Link>
              <Link href="/contact" className={`${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className={`${isDarkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-200'} backdrop-blur-sm border rounded-2xl p-8 lg:p-12 shadow-2xl transition-all duration-500`}>
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              
              {/* Profile Picture */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                    <div className={`w-full h-full rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} p-2 flex items-center justify-center transition-all duration-500`}>
                      <div className={`w-full h-full rounded-full ${isDarkMode ? 'bg-gradient-to-br from-gray-700 to-gray-600' : 'bg-gradient-to-br from-blue-100 to-purple-100'} flex items-center justify-center border-2 ${isDarkMode ? 'border-gray-600' : 'border-gray-300'} transition-all duration-500`}>
                        <span className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'} transition-all duration-500`}>
                          RZ
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="mb-2">
                  <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
                    BSIT Student
                  </span>
                </div>
                
                <h1 className={`text-4xl lg:text-5xl font-bold mb-4 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Rejean Zapanta
                </h1>
                
                <p className={`text-xl mb-2 transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  3rd Year BSIT Student
                </p>
                
                <p className={`text-lg mb-8 max-w-2xl leading-relaxed transition-all duration-500 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Currently pursuing Bachelor of Science in Information Technology at Gordon College. 
                  Passionate about frontend development and creating user-friendly web experiences. 
                  Always eager to learn new technologies and work on meaningful projects.
                </p>

                {/* Interactive Button - Theme Toggle */}
                <div className="mb-8">
                  <button
                    onClick={toggleTheme}
                    className={`font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto lg:mx-0 ${
                      isDarkMode 
                        ? 'bg-yellow-500 hover:bg-yellow-600 text-gray-900' 
                        : 'bg-gray-800 hover:bg-gray-900 text-white'
                    }`}
                  >
                    {isDarkMode ? (
                      <>
                        <span>☀️</span>
                        Switch to Light Mode
                      </>
                    ) : (
                      <>
                        <span>🌙</span>
                        Switch to Dark Mode
                      </>
                    )}
                  </button>
                </div>

                {/* Social Links */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="flex space-x-4">
                    <a
                      href="https://github.com/rejeanzapanta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} p-3 rounded-lg transition-all duration-200 group`}
                    >
                      <Github size={24} className={`${isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-gray-900'}`} />
                    </a>
                    <a
                      href="https://linkedin.com/in/rejeanzapanta"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} p-3 rounded-lg transition-all duration-200 group`}
                    >
                      <Linkedin size={24} className={`${isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-gray-900'}`} />
                    </a>
                    <a
                      href="https://instagram.com/jinzpnt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} p-3 rounded-lg transition-all duration-200 group`}
                    >
                      <Instagram size={24} className={`${isDarkMode ? 'text-gray-400 group-hover:text-white' : 'text-gray-600 group-hover:text-gray-900'}`} />
                    </a>
                  </div>
                  
                  <Link href="/about" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center gap-2">
                    Learn More <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}