import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './Skills.css'

const skills = [
  { name: 'Python', level: 90, color: '#3776ab' },
  { name: 'SQL', level: 85, color: '#336791' },
  { name: 'Power BI', level: 85, color: '#f2c811' },
  { name: 'Machine Learning', level: 85, color: '#ff6f00' },
  { name: 'Data Analysis', level: 88, color: '#6366f1' },
  { name: 'Java', level: 80, color: '#ed8b00' },
  { name: 'React.js', level: 75, color: '#61dafb' },
  { name: 'Git/GitHub', level: 85, color: '#24292e' },
]

function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Skills & Technologies
        </motion.h2>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10, rotate: [0, -2, 2, 0] }}
            >
              <div className="skill-header">
                <h3>{skill.name}</h3>
              </div>
              <div className="skill-bar-container">
                <motion.div
                  className="skill-bar"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  style={{ backgroundColor: skill.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-tags"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3>Tools & Technologies:</h3>
          <div className="tags">
            {['Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'DAX', 'Power Query', 'EDA', 'Jupyter Notebook', 'Streamlit', 'Data Preprocessing', 'Power BI Dashboards'].map((tag, index) => (
              <motion.span
                key={tag}
                className="tag"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
