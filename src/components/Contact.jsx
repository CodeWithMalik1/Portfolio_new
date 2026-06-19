import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import './Contact.css'

function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Formspree configuration
    // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree form ID
    // Get it from: https://formspree.io/forms
    const formspreeEndpoint = 'https://formspree.io/f/mdkppjab'

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Contact Form Message from ${formData.name}`,
          _replyto: formData.email
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
        
        // Reset status message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000)
      } else {
        const data = await response.json()
        throw new Error(data.error || 'Form submission failed')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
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
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>
        
        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          I'm always open to discussing new projects, creative ideas, or opportunities
          to be part of your vision. Feel free to reach out!
        </motion.p>

        <div className="contact-content">
          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Your Message"
              />
            </div>
            
            {submitStatus === 'success' && (
              <motion.div
                className="success-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✅ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div
                className="error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ❌ Something went wrong. Please try again or contact me directly.
              </motion.div>
            )}
            
            <div className="form-buttons">
              <motion.button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
                whileHover={!isSubmitting ? { scale: 1.05, boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)', y: -2 } : {}}
                whileTap={!isSubmitting ? { scale: 0.95 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      style={{ display: 'inline-block' }}
                    >
                      ⏳
                    </motion.span>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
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
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round"/>
                    </motion.svg>
                  </>
                )}
              </motion.button>
              
              <motion.button
                type="button"
                onClick={handleResumeDownload}
                className="resume-btn"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4)', y: -2 }}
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
            </div>
          </motion.form>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.a
              href="mailto:malikmohammed2067@gmail.com"
              className="info-item"
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <div className="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>malikmohammed2067@gmail.com</p>
              </div>
            </motion.a>
            
            <motion.a
              href="https://www.linkedin.com/in/malik-mohammed-1683a3262/"
              target="_blank"
              rel="noopener noreferrer"
              className="info-item"
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <div className="info-icon">💼</div>
              <div>
                <h3>LinkedIn</h3>
                <p>linkedin.com/in/malik-mohammed</p>
              </div>
            </motion.a>
            
            <motion.a
              href="https://github.com/CodeWithMalik1"
              target="_blank"
              rel="noopener noreferrer"
              className="info-item"
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <div className="info-icon">🐙</div>
              <div>
                <h3>GitHub</h3>
                <p>github.com/CodeWithMalik1</p>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <p>&copy; {new Date().getFullYear()} Malik Mohammed. Built with React & Framer Motion</p>
      </motion.footer>
    </section>
  )
}

export default Contact
