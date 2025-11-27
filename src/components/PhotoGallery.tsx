import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { XMarkIcon } from '@heroicons/react/24/solid'
import './PhotoGallery.css'

// Your photos - Place your girlfriend's photos in the public/images/ folder
// Name them: photo-1.jpg, photo-2.jpg, photo-3.jpg, etc.
const photos = [
  {
    id: 1,
    url: '/images/photo-1.jpg',
    caption: 'That beautiful smile that makes my heart skip a beat',
  },
  {
    id: 2,
    url: '/images/photo-2.jpg',
    caption: 'Your eyes tell a thousand stories',
  },
  {
    id: 3,
    url: '/images/photo-3.jpg',
    caption: 'Every moment with you is magical',
  },
  {
    id: 4,
    url: '/images/photo-4.jpg',
    caption: 'You light up my world',
  },
  {
    id: 5,
    url: '/images/photo-5.jpg',
    caption: 'My favorite person in the whole world',
  },
  {
    id: 6,
    url: '/images/photo-6.jpg',
    caption: 'I love you more than anything in the world',
  },
]

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<typeof photos[0] | null>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="photo-gallery" ref={ref}>
      <motion.div
        className="gallery-header"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2>Your Beautiful Moments</h2>
        {/* <p>I love you so much babe . I want to spent all my life with you. I promise to be your forever partner.  </p> */}
      </motion.div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            className="gallery-item"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ 
              duration: 0.5, 
              delay: index * 0.1,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.3 }
            }}
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="photo-wrapper">
              <img src={photo.url} alt={photo.caption} />
              <div className="photo-overlay">
                <p>{photo.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="close-button"
                onClick={() => setSelectedPhoto(null)}
              >
                <XMarkIcon className="close-icon" />
              </button>
              <img src={selectedPhoto.url} alt={selectedPhoto.caption} />
              <p className="lightbox-caption">{selectedPhoto.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default PhotoGallery
