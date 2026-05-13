import { motion } from 'framer-motion';
import type { FC } from 'react';

interface Props {
  value: number;
  label?: string;
  color?: string;
  showValue?: boolean;
}

const ProgressBar: FC<Props> = ({ value, label, color, showValue = true }) => (
  <div className="w-full">
    {label && (
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-xs text-slate-400">{label}</span>
        {showValue && <span className="text-xs font-mono text-slate-300 tabular-nums">{Math.round(value)}%</span>}
      </div>
    )}
    <div className="h-2 rounded-full bg-white/5 overflow-hidden relative">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color || 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)' }}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute top-0 h-full w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={{ x: ['-100%', '500%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  </div>
);

export default ProgressBar;
