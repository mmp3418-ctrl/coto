import { AnimatePresence, motion } from 'framer-motion'
import { BrandLogo } from './BrandLogo'

interface PageTransitionProps {
  visible: boolean
}

export function PageTransition({ visible }: PageTransitionProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[rgba(11,11,12,0.92)] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          aria-hidden={!visible}
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-8"
          >
            <BrandLogo size="xl" withText linkToHome={false} />
            <div className="relative h-[3px] w-48 overflow-hidden rounded-full bg-[rgba(212,175,55,0.18)]">
              <div
                className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-[#9E7B1E] via-[#F3D06B] to-[#D4AF37]"
                style={{ animation: 'progress-silk 1.1s ease-in-out infinite' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
