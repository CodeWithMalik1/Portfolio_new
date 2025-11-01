import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './About.css'

function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        
        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Innovative Computer Engineering undergraduate skilled in Python, Java, JavaScript, and React.js, 
              with hands-on experience in AI/ML model development, data preprocessing, and web application design. 
              Built scalable projects like a Housing Price Prediction model and Weather App integrating real-time data.
            </p>
            <p>
              Strong foundation in data structures, algorithms, and system design, with a passion for 
              creating impactful, AI-driven solutions. I specialize in building automated ML pipelines, 
              developing classification models, and creating responsive web applications with modern technologies.
            </p>
            <p>
              Currently focused on expanding my expertise in machine learning, scalable system design, 
              and full-stack development. Always eager to work on challenging projects that combine 
              AI/ML with practical web applications.
            </p>
          </motion.div>
          
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="image-wrapper">
              <div className="image-placeholder">
                <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
                  <circle cx="100" cy="100" r="80" fill="url(#gradient)" opacity="0.3"/>
                  <path d="M100 60L115 85L140 90L120 110L125 135L100 125L75 135L80 110L60 90L85 85L100 60Z" fill="url(#gradient)"/>
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="200" y2="200">
                      <stop offset="0%" stopColor="#6366f1"/>
                      <stop offset="100%" stopColor="#ec4899"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <motion.div
                className="image-border"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
