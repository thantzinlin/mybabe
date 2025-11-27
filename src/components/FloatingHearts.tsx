import { motion } from 'framer-motion'
import './FloatingHearts.css'

const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 }, (_, i) => i)

  return (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <motion.div
          key={heart}
          className="heart"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            scale: Math.random() * 0.5 + 0.5,
            opacity: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
          style={{
            left: `${Math.random() * 100}%`,
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  )
}

export default FloatingHearts
