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
              Detail-driven Data Scientist and Data Analyst with hands-on experience in Python, SQL, Power BI, and machine learning.
            </p>
            <p>
              I have delivered projects spanning EV market dashboards, food delivery ETA prediction, gaming vs. academic performance analysis, customer behavior BI, and automated ML pipelines.
            </p>
            <p>
              Passionate about turning complex datasets into clear insights through scalable analytics workflows, predictive modeling, and interactive visual storytelling.
            </p>
          </motion.div>
          
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div 
              className="image-wrapper"
              whileHover={{ scale: 1.08 }}   // hover effect added
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
            >

              <div className="image-placeholder">
                <img 
                  src="/profile.jpg"
                  alt="Profile"
                  className="profile-image"
                />
              </div>

              <motion.div
                className="image-border"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
