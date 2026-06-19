import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'EV Market Analysis Dashboard',
    date: '01/2026',
    description: 'End-to-end electric vehicle market analysis using SQL, Python, and Power BI. Built KPI cards, market share views, and a dynamic vehicle explorer to compare brands, battery performance, driving range, sales trends, and customer ratings across the EV landscape.',
    technologies: ['SQL', 'Power BI', 'Python', 'DAX', 'Data Analytics'],
    image: '⚡',
    github: 'https://github.com/CodeWithMalik1/Ev_Market_Analysis',
    demo: null,
    demoLabel: 'View Live Dashboard'
  },
  {
    id: 2,
    title: 'SmartETA – Food Delivery Time Prediction',
    date: '01/2026',
    description: 'AI-powered food delivery ETA prediction system using regression models trained on order, weather, distance, and preparation-time features. Includes model training in Jupyter, a saved ML pipeline, and a deployable Python app for real-time delivery time estimates.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'],
    image: '🍔',
    github: 'https://github.com/CodeWithMalik1/SmartETA-Food-Delivery-Time-Prediction-System',
    demo: null,
    demoLabel: 'View Live Demo'
  },
  {
    id: 3,
    title: 'Gaming & Academic Performance Analysis',
    date: '12/2025',
    description: 'Exploratory data analysis of 8,000 student records to study how gaming hours, addiction scores, sleep, attendance, and device usage affect academic performance and stress levels. Delivered correlation analysis, visual insights, and behavioral patterns using Python data science libraries.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA'],
    image: '🎮',
    github: 'https://github.com/CodeWithMalik1/Gaming-Academic-Performance',
    demo: null,
    demoLabel: 'View Analysis'
  },
  {
    id: 4,
    title: 'Customer Behavior Analysis',
    date: '11/2025',
    description: 'Analyzed 3,900 purchase records with 18 features to uncover customer shopping patterns and revenue drivers. Performed data cleaning and preprocessing in Python, including missing value imputation, column standardization, and creation of engineered features. Built an interactive Power BI dashboard summarizing insights through dynamic charts, slicers, and category-wise comparisons.',
    technologies: ['Python', 'SQL', 'Power BI', 'Data Preprocessing'],
    image: '📊',
    github: 'https://github.com/CodeWithMalik1/Customer_behavior_Analysis',
    demo: 'https://app.powerbi.com/view?r=eyJrIjoiOTZiYzE3NjktMmQxMC00ZTI1LWJmYTYtMjliNWMxODQ4ZWQwIiwidCI6ImNjMzA2NzcyLWJmMmUtNDA3YS1hOTkwLTVjMWExZWZlZjk4YyJ9',
    demoLabel: 'View Live Dashboard'
  },
  {
    id: 5,
    title: 'Automated Housing Price Prediction Pipeline',
    date: '10/2025',
    description: 'Built an automated ML pipeline for housing price prediction using Scikit-learn and Joblib. Integrated preprocessing, feature scaling, encoding, and Random Forest model training. Automated prediction generation with saved model and pipeline for future inference.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Machine Learning'],
    image: '🏠',
    github: 'https://github.com/CodeWithMalik1/ML-PROJECTS/tree/main/California_House_Prediction',
    demo: null,
    demoLabel: 'View Live Demo'
  },
  {
    id: 6,
    title: 'Iris Flower Classification using Random Forest',
    date: '10/2025',
    description: 'Developed an Iris flower classification model using Random Forest and Scikit-learn. Processed and analyzed data using Pandas and NumPy. Evaluated model performance with accuracy metrics and validated predictions on test data.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'],
    image: '🌸',
    github: 'https://github.com/CodeWithMalik1/ML-PROJECTS/tree/main/IRIS%20PROJECT',
    demo: null,
    demoLabel: 'View Live Demo'
  },
  {
    id: 7,
    title: 'WeatherApp',
    date: '9/2025',
    description: 'Developed a responsive weather forecasting web app that displays real-time weather data using an external API. Implemented modular React components for maintainability. Enhanced user experience with dynamic UI updates, responsive design, and optimized performance using Vite.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vite', 'API Integration'],
    image: '🌤️',
    github: 'https://github.com/CodeWithMalik1',
    demo: 'https://rad-marzipan-4dcaea.netlify.app/',
    demoLabel: 'View Live Demo'
  }
]

function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -15, scale: 1.02 }}
            >
              <motion.div 
                className="project-icon"
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {project.image}
              </motion.div>
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-date">{project.date}</span>
              </div>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.demo && (
                  <motion.a 
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    whileHover={{ x: 5, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                    {project.demoLabel || 'View Live Demo'}
                  </motion.a>
                )}
                <motion.a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  whileHover={{ x: 5, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                  View Code
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
