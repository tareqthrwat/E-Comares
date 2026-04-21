import { memo } from 'react'
import { motion } from 'framer-motion'

const pageTransitionProps = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
}

function PageTransition({ children, className = '' }) {
  return (
    <motion.main {...pageTransitionProps} className={className}>
      {children}
    </motion.main>
  )
}

export default memo(PageTransition)
