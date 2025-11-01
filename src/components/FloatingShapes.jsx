import { motion } from 'framer-motion'
import './FloatingShapes.css'

const shapes = [
  { id: 1, size: 100, duration: 20, delay: 0, x: '10%', y: '20%' },
  { id: 2, size: 150, duration: 25, delay: 2, x: '80%', y: '60%' },
  { id: 3, size: 80, duration: 18, delay: 4, x: '50%', y: '80%' },
  { id: 4, size: 120, duration: 22, delay: 1, x: '70%', y: '10%' },
]

function FloatingShapes() {
  return (
    <div className="floating-shapes">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="floating-shape"
          style={{
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default FloatingShapes
