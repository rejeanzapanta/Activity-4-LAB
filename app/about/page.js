'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Code2, Palette, BookOpen, Users, ArrowLeft, Cpu, Zap } from 'lucide-react'

export default function About() {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  const skills = [
    { icon: Code2, name: 'Frontend Development', technologies: ['HTML/CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'] },
    { icon: Palette, name: 'Design & Tools', technologies: ['Figma', 'Photoshop', 'VS Code', 'Git', 'Chrome DevTools'] },
    { icon: BookOpen, name: 'Academic Skills', technologies: ['Data Structures', 'Web Development', 'Database Design', 'UI/UX Principles', 'Software Engineering'] },
    { icon: Users, name: 'Soft Skills', technologies: ['Team Collaboration', 'Problem Solving', 'Time Management', 'Communication', 'Adaptability'] },
  ]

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
              <Link href="/about" className={`${isDarkMode ? 'text-white hover:text-blue-500' : 'text-gray-700 hover:text-blue-600'} transition-colors duration-200 font-medium`}>
                About
              </Link>
              <Link href="/contact" className={`${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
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
                About Me
              </h1>
              <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Personal Story */}
              <div className="space-y-8">
                <div>
                  <h2 className={`text-2xl font-semibold mb-4 flex items-center gap-3 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    <Zap className="text-blue-500" size={24} />
                    My Education
                  </h2>
                  <p className={`leading-relaxed transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    I am currently a 3rd year BSIT (Bachelor of Science in Information Technology) student at Gordon College. 
                    My journey in technology began with a curiosity about how websites and applications work, which has 
                    evolved into a passion for creating digital solutions that make people&apos;s lives easier.
                  </p>
                </div>
                
                <div>
                  <h2 className={`text-2xl font-semibold mb-4 flex items-center gap-3 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    <Cpu className="text-blue-500" size={24} />
                    My Focus
                  </h2>
                  <p className={`leading-relaxed transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    As a student, I&apos;m focusing on frontend development and user experience design. I believe in creating 
                    interfaces that are not only visually appealing but also intuitive and accessible to everyone. 
                    I&apos;m constantly learning new technologies and applying them to real-world projects.
                  </p>
                </div>
                
                <div>
                  <h2 className={`text-2xl font-semibold mb-4 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Future Goals
                  </h2>
                  <p className={`leading-relaxed transition-all duration-500 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    I aim to become a skilled frontend developer and contribute to building innovative web applications. 
                    I&apos;m particularly interested in modern frameworks and tools that help create better user experiences. 
                    After graduation, I hope to work on projects that have a positive impact on people&apos;s daily lives.
                  </p>
                </div>
              </div>

              {/* Skills Grid */}
              <div>
                <h2 className={`text-2xl font-semibold mb-6 transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Skills & Knowledge
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {skills.map((skill, index) => {
                    const IconComponent = skill.icon
                    return (
                      <div key={index} className={`rounded-xl p-6 border transition-all duration-500 ${isDarkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-100 border-gray-300'}`}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 bg-blue-500/20 rounded-lg">
                            <IconComponent size={24} className="text-blue-500" />
                          </div>
                          <h3 className={`text-xl font-semibold transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {skill.name}
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {skill.technologies.map((tech, techIndex) => (
                            <span 
                              key={techIndex}
                              className={`px-3 py-1 rounded-full text-sm border transition-all duration-500 ${
                                isDarkMode 
                                  ? 'bg-gray-600 text-gray-300 border-gray-500' 
                                  : 'bg-white text-gray-700 border-gray-300'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12 pt-8 border-t border-gray-700">
              <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 inline-flex items-center gap-2">
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}