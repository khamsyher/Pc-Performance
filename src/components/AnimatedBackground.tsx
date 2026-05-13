import { motion } from 'framer-motion';
import type { FC } from 'react';

/**
 * Fixed full-viewport background — animated radial gradient blobs over a faint grid.
 * Sits below all content via z-[-10].
 */
const AnimatedBackground: FC = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 bg-ink" />
    <motion.div
      className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', filter: 'blur(60px)' }}
      animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute top-1/2 -right-40 w-[700px] h-[700px] rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)', filter: 'blur(80px)' }}
      animate={{ x: [0, -100, 0], y: [0, -80, 0] }}
      transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute -bottom-60 left-1/3 w-[500px] h-[500px] rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)', filter: 'blur(70px)' }}
      animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
    />
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }}
    />
  </div>
);

export default AnimatedBackground;
