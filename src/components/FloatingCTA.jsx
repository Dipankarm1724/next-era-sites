import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-8 right-8 z-40"
        >
          <Link
            to="/contact"
            className="flex items-center space-x-2 bg-accent text-primary px-6 py-4 rounded-full shadow-2xl hover:bg-primary hover:text-accent transition-all duration-300 transform hover:scale-110 group"
          >
            <MessageCircle className="w-5 h-5 group-hover:animate-bounce" />
            <span className="font-semibold hidden sm:inline">Get a Quote</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
