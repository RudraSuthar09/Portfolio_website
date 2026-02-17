import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaBrain, FaFileAlt } from 'react-icons/fa'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent animate-gradient whitespace-nowrap">Rudra Suthar</span>
          </motion.h1>

          <motion.div
            className="text-xl md:text-2xl text-gray-400 mb-6 space-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="flex items-center gap-2">
              <FaCode className="text-neon-blue" />
              Aspiring Software Developer
            </p>
            <p className="flex items-center gap-2">
              <FaBrain className="text-neon-purple" />
              ML & Deep Learning Enthusiast
            </p>
          </motion.div>

          <motion.p
            className="text-gray-300 text-lg mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Intern at <span className="text-neon-blue font-semibold">IIM Bangalore</span>, 
            working on oTree and Django projects. Passionate about building full-stack applications 
            and exploring the frontiers of AI/ML.
          </motion.p>

          {/* Social Links */}
          <motion.div
            className="flex gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {[
              { icon: FaGithub, link: 'https://github.com/RudraSuthar09', color: 'hover:text-neon-blue' },
              { icon: FaLinkedin, link: '#', color: 'hover:text-neon-purple' },
              { icon: FaEnvelope, link: '#contact', color: 'hover:text-neon-pink' },
              { icon: FaFileAlt, link: 'https://drive.google.com/file/d/1iwPx0Nbzb_eLI-27hE3mRH5VNldOVWci/view?usp=sharing', color: 'hover:text-neon-blue', target: '_blank' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target={social.target}
                rel={social.target === '_blank' ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className={`text-3xl text-gray-400 ${social.color} transition-colors duration-300`}
              >
                <social.icon />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex gap-4 flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-neon-purple rounded-lg font-semibold hover:bg-neon-purple/10 transition-all duration-300"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side - Photo with Animated Border */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative hidden md:flex items-center justify-center"
        >
          <div className="relative w-96 h-96 lg:w-[450px] lg:h-[450px]">
            {/* Animated Rotating Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-2 border-neon-blue/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-2 border-neon-purple/30 rounded-full m-6"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-2 border-neon-pink/30 rounded-full m-12"
            />

            {/* Photo Container with Glowing Border - LARGER SIZE */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="absolute inset-0 m-16 rounded-full overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #00f3ff, #b829fc, #ff2e97, #00f3ff)',
                backgroundSize: '300% 300%',
                animation: 'gradient-rotate 4s ease infinite',
                padding: '4px',
              }}
            >
              <div className="w-full h-full rounded-full height=20px overflow-hidden bg-gray-200 relative">
                <img
                  src="/photobang.jpeg"
                  alt="Rudra Suthar"
                  className="w-full h-full object-cover object-center scale-80"
                  style={{
                    objectPosition: 'center 90%', // Adjust this to position your face
                  }}
                  onError={(e) => {
                    // Fallback if image not found
                    e.target.style.display = 'none'
                    const placeholder = document.createElement('div')
                    placeholder.className = 'absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-neon-blue/20 to-neon-purple/20'
                    placeholder.innerHTML = `
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-32 h-32 text-neon-blue mb-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p class="text-gray-400 text-sm">Add your photo as<br/><span class="text-neon-blue">/public/your-photo.jpg</span></p>
                    `
                    e.target.parentElement.appendChild(placeholder)
                  }}
                />
              </div>
            </motion.div>

            {/* Floating Code Icons */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 right-8 bg-gray-900 p-4 rounded-full border-2 border-neon-blue shadow-lg shadow-neon-blue/50 z-10"
            >
              <FaCode className="text-3xl text-neon-blue" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-8 -left-2 bg-gray-900 p-4 rounded-full border-2 border-neon-purple shadow-lg shadow-neon-purple/50 z-10"
            >
              <FaBrain className="text-3xl text-neon-purple" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero