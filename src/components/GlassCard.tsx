import type { FC, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

/**
 * Glassmorphism card — frosted blur backdrop with subtle inner gradient.
 * Use `glow` for cards that should draw the eye.
 */
const GlassCard: FC<Props> = ({ children, className = '', glow = false }) => (
  <div
    className={`relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl ${
      glow ? 'shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)]' : ''
    } ${className}`}
  >
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
    <div className="relative">{children}</div>
  </div>
);

export default GlassCard;
