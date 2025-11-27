import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HeartIcon, SparklesIcon } from '@heroicons/react/24/solid'
import './App.css'
import PhotoGallery from './components/PhotoGallery'
import Hero from './components/Hero'
import LoveMessage from './components/LoveMessage'
import FloatingHearts from './components/FloatingHearts'

function App() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="app">
      <FloatingHearts />
      
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Hero />
            <LoveMessage />
            <PhotoGallery />
            
            <footer className="footer">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="footer-content"
              >
                <HeartIcon className="heart-icon" />
                <p>Made with love, just for you</p>
                <SparklesIcon className="sparkle-icon" />
              </motion.div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
