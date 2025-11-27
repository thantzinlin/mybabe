import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './LoveMessage.css'

const LoveMessage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  return (
    <section className="love-message" ref={ref} >
      <motion.div 
        className="message-container"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="message-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="message-title">My Dearest Love</h2>
          <div className="message-content">
            <p>
              You are the most beautiful soul I have ever known. Every moment with you feels like 
              a precious gift from heaven. Your smile brightens my darkest days, and your laughter 
              is the sweetest melody I've ever heard.
            </p>
            <p>
              In your eyes, I see my future. In your arms, I find my home. You are not just my love, 
              you are my everything - my best friend, my soulmate, my forever.
            </p>
            <p>
              I promise to love you with all my heart, to cherish every moment we share, and to stand 
              by your side always. You make me believe in true love.
            </p>
            <p className="message-signature">
              Forever and always yours ❤️
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default LoveMessage
