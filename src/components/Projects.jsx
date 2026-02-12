import React from 'react'
import { motion } from 'framer-motion'
import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaPython,
  FaBrain,
  FaChartLine
} from 'react-icons/fa'
import {
  SiDjango,
  SiTensorflow,
  SiMongodb,
  SiJavascript,
  SiNodedotjs
} from 'react-icons/si'
import { HiUserGroup } from 'react-icons/hi'
import { BiDonateHeart } from 'react-icons/bi'

const Projects = () => {
  const projects = [
    {
      title: 'Kashvi Creation - E-Commerce Platform',
      description:
        'Full-stack e-commerce website with product catalog, shopping cart, user authentication, and payment integration. Modern UI with responsive design.',
      tags: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      icons: [FaReact, SiJavascript, SiNodedotjs],
      gradient: 'from-neon-blue to-cyan-500',
      github: 'https://github.com/RudraSuthar09/KASHVI-CREATION',
      demo: '#',
    },
    {
      title: 'oTree Experiment - IIM Bangalore',
      description:
        'Behavioral economics research platform for studying Biased AI in Financial Decision Making. Developed during internship at IIM Bangalore using oTree framework.',
      tags: ['Python', 'oTree', 'Django', 'Research'],
      icons: [FaPython, SiDjango, FaChartLine],
      gradient: 'from-neon-purple to-purple-500',
      github: 'https://github.com/RudraSuthar09/Biased_AI_-_Financial_Descision_Making',
      demo: '#',
    },
    {
      title: 'oTree Admin Dashboard - IIMB',
      description:
        'Comprehensive admin dashboard for managing oTree experiments with real-time data visualization, participant tracking, and experiment controls.',
      tags: ['JavaScript', 'React', 'Dashboard', 'Analytics'],
      icons: [FaReact, SiJavascript, FaChartLine],
      gradient: 'from-indigo-400 to-purple-600',
      github: 'https://github.com/Suhanii054/Otree_Experiment_AdminDashboard_IIMB',
      demo: '#',
    },
    {
      title: 'Sharnam - NGO Management Platform',
      description:
        'Web application for NGO management with donation tracking, volunteer coordination, and event management. Built to support social causes.',
      tags: ['JavaScript', 'React', 'Full Stack', 'Social Impact'],
      icons: [FaReact, BiDonateHeart, HiUserGroup],
      gradient: 'from-neon-green to-green-500',
      github: 'https://github.com/RudraSuthar09/Sharnam_project_for_ngo',
      demo: '#',
    },
    {
      title: 'Tomato - Food Delivery Platform',
      description:
        'Full-stack food delivery application with restaurant listings, order management, real-time tracking, and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      icons: [FaReact, SiNodedotjs, SiMongodb],
      gradient: 'from-yellow-400 to-orange-500',
      github: 'https://github.com/RudraSuthar09/Tomato-web-app',
      demo: '#',
    },
    {
      title: 'Data Analyst AI Chatbot',
      description:
        'AI-powered chatbot for data analysis using NLP and machine learning. Provides insights, visualizations, and automated reporting from datasets.',
      tags: ['Python', 'NLP', 'Machine Learning', 'AI'],
      icons: [FaPython, FaBrain, SiTensorflow],
      gradient: 'from-neon-pink to-pink-500',
      github: 'https://github.com/RudraSuthar09/Data-Analyst-Chatbot',
      demo: '#',
    },
  ]

  const handleLinkClick = (e, url) => {
    e.preventDefault()
    e.stopPropagation()
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{' '}
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto mb-4" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my full-stack web development, research, and machine learning projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glow-border rounded-xl overflow-hidden bg-gray-900/50 backdrop-blur-sm group cursor-pointer relative"
              onClick={(e) => {
                if (e.target.closest('button')) return
                window.open(project.github, '_blank', 'noopener,noreferrer')
              }}
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

              <div className="p-6">
                {/* Icons */}
                <div className="flex gap-3 mb-4">
                  {project.icons.map((Icon, i) => (
                    <Icon
                      key={i}
                      className={`text-3xl bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
                    />
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs bg-gray-800 text-gray-300 rounded-full border border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <button
                    onClick={(e) => handleLinkClick(e, project.github)}
                    className="flex items-center gap-2 text-gray-400 hover:text-neon-blue transition-colors p-2 -m-2 rounded"
                  >
                    <FaGithub className="text-xl" />
                    <span>Code</span>
                  </button>

                  {project.demo !== '#' && (
                    <button
                      onClick={(e) => handleLinkClick(e, project.demo)}
                      className="flex items-center gap-2 text-gray-400 hover:text-neon-purple transition-colors p-2 -m-2 rounded"
                    >
                      <FaExternalLinkAlt className="text-lg" />
                      <span>Demo</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/RudraSuthar09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
          >
            <FaGithub className="text-xl" />
            View All Projects on GitHub
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
