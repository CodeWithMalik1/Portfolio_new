import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import ParticleBackground from './ParticleBackground'
import FloatingShapes from './FloatingShapes'
import './Hero.css'

function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  const handleResumeDownload = async () => {
    try {
      // Try to fetch the resume file
      const response = await fetch('/Resume1.pdf')
      
      if (!response.ok) {
        throw new Error('Resume file not found')
      }
      
      // Get the blob data
      const blob = await response.blob()
      
      // Create a download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'Malik_Mohammed_Resume.pdf'
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      
      // Clean up after a short delay
      setTimeout(() => {
        if (document.body.contains(link)) {
          document.body.removeChild(link)
        }
        window.URL.revokeObjectURL(url)
      }, 100)
    } catch (error) {
      console.error('Error downloading resume:', error)
      // Fallback: try to open directly in new tab
      window.open('/resume.pdf', '_blank')
    }
  }

  return (
    <section id="home" className="hero">
      <ParticleBackground />
      <FloatingShapes />
      <motion.div
        className="hero-background"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          x: { type: 'spring', stiffness: 50, damping: 20 },
          y: { type: 'spring', stiffness: 50, damping: 20 },
          scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' }
        }}
      />
      <motion.div
        className="hero-background-secondary"
        animate={{
          x: -mousePosition.x * 0.5,
          y: -mousePosition.y * 0.5,
          rotate: [0, 360],
        }}
        transition={{ 
          x: { type: 'spring', stiffness: 30, damping: 20 },
          y: { type: 'spring', stiffness: 30, damping: 20 },
          rotate: { duration: 30, repeat: Infinity, ease: 'linear' }
        }}
      />
      
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="hero-greeting">
          Hi, Iam 
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="hero-name">
          <span className="gradient-text">Malik Mohammed</span>
        </motion.h1>
        
        <motion.h2 variants={itemVariants} className="hero-title">
          Data Scientist | Data Analyst
        </motion.h2>
        
        <motion.p variants={itemVariants} className="hero-description">
          Innovative Computer Engineering undergraduate with strong technical expertise in Python, Java, SQL, and Power BI. Experienced in developing machine learning models, performing data preprocessing, and applying data science methodologies to solve real-world problems. Skilled in transforming raw datasets into meaningful, actionable business insights. Adept at analytical thinking, problem-solving, and delivering data-driven solutions that support strategic decision-making.
        </motion.p>
        
        <motion.div
          variants={itemVariants}
          className="hero-buttons"
        >
          <motion.a
            href="#contact"
            className="btn btn-primary"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Get In Touch</span>
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
            >
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </motion.svg>
          </motion.a>
          <motion.a
            href="#projects"
            className="btn btn-secondary"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.a>
          <motion.button
            onClick={handleResumeDownload}
            className="btn btn-resume"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4)',
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round"/>
            </motion.svg>
            <span>Download Resume</span>
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </section>
  )
}

export default Hero
