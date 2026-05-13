import { useMemo, useState, type FC } from 'react';
import { motion } from 'framer-motion';
import { CircleCheck, Settings, User, Globe, HelpCircle, UserPlus, History, ChevronDown } from 'lucide-react';
import { detectHardware } from '@/services/hardware';
import type { Page } from '@/types';

interface Props {
  onStart: () => void;
  onNav: (page: Page) => void;
}

/**
 * Landing page modeled on the Speedtest.net layout:
 * - Top nav with logo (left) and English/Apps/Learn/Data/About/Help/Profile (right)
 * - Centered GO circle as the action button
 * - ETL/IP info row beneath the circle
 * - Multi/Single connection toggle
 * - "Create an Account" + "Results History" pill buttons in the footer
 */
const LandingPage: FC<Props> = ({ onStart, onNav }) => {
  const hardware = useMemo(() => detectHardware(), []);
  const [hovering, setHovering] = useState(false);
  const [connectionMode, setConnectionMode] = useState<'multi' | 'single'>('multi');

  return (
    <div className="min-h-screen flex flex-col bg-[#0c1424]">
      {/* ─── TOP NAV ─── */}
      <header className="px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNav('landing')}>
          <CircleCheck className="w-6 h-6 text-white" strokeWidth={1.5} />
          <span className="text-white font-bold text-xl tracking-wide">
            SPEEDTEST<sup className="text-[8px] ml-0.5">™</sup>
          </span>
        </div>

        <nav className="flex items-center gap-8">
          <button className="flex items-center gap-1 text-white text-sm hover:text-cyan-400 transition-colors">
            English <ChevronDown className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onNav('test')} className="text-white text-sm hover:text-cyan-400 transition-colors">
            Apps
          </button>
          <button onClick={() => onNav('admin')} className="text-white text-sm hover:text-cyan-400 transition-colors">
            Learn
          </button>
          <button onClick={() => onNav('leaderboard')} className="text-white text-sm hover:text-cyan-400 transition-colors">
            Data
          </button>
          <button className="text-white text-sm hover:text-cyan-400 transition-colors">About</button>
          <button className="text-slate-400 hover:text-white transition-colors" aria-label="Help">
            <HelpCircle className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className="text-slate-400 hover:text-white transition-colors" aria-label="Profile">
            <User className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-8">
        <div className="flex items-center gap-12 mb-12">
          <button
            onClick={() => onNav('leaderboard')}
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm uppercase tracking-[0.2em] transition-colors"
          >
            <CircleCheck className="w-4 h-4" strokeWidth={1.5} /> Results
          </button>
          <button
            onClick={() => onNav('admin')}
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm uppercase tracking-[0.2em] transition-colors"
          >
            <Settings className="w-4 h-4" strokeWidth={1.5} /> Settings
          </button>
        </div>

        <motion.button
          onClick={onStart}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          whileTap={{ scale: 0.96 }}
          className="relative focus:outline-none"
          aria-label="Start benchmark test"
        >
          <svg width="280" height="280" viewBox="0 0 280 280" className="block">
            <motion.circle
              cx="140" cy="140" r="135"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1"
              opacity={hovering ? 0.4 : 0}
              animate={hovering ? { r: [130, 140, 130] } : { r: 135 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transition: 'opacity 0.3s' }}
            />
            <circle
              cx="140" cy="140" r="125"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.5"
              opacity={hovering ? 1 : 0.9}
              style={{
                transition: 'opacity 0.3s',
                filter: hovering ? 'drop-shadow(0 0 8px rgba(34,211,238,0.6))' : 'none',
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.span
              className="text-6xl font-normal text-white tracking-wide"
              animate={hovering ? { scale: 1.04 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              style={{ fontFamily: '"Space Grotesk", system-ui' }}
            >
              GO
            </motion.span>
          </div>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 flex items-center gap-16"
        >
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-white text-sm font-medium">{(hardware.os.split(' ')[0] || 'ETL').toUpperCase()}</div>
              <div className="text-slate-500 text-xs mt-1 font-mono">
                {hardware.cpuThreads}.{hardware.ramGB}.{Math.round(hardware.pixelRatio * 100)}.192
              </div>
            </div>
            <div className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center">
              <User className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center">
              <Globe className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-white text-sm font-medium truncate max-w-[280px]" title={hardware.gpuRenderer}>
                {hardware.gpuRenderer === 'Unknown GPU' ? 'Detecting GPU…' : hardware.gpuRenderer}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex flex-col items-center"
        >
          <div className="text-slate-500 text-xs mb-3">Connections</div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setConnectionMode('multi')}
              className={`text-base font-medium transition-colors ${
                connectionMode === 'multi' ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Multi
            </button>
            <button
              onClick={() => setConnectionMode(connectionMode === 'multi' ? 'single' : 'multi')}
              className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center hover:border-slate-400 transition-colors"
              aria-label="Toggle connection mode"
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <path
                  d={connectionMode === 'multi'
                    ? 'M1 4 L14 4 L14 1 L19 7 L14 13 L14 10 L1 10 Z'
                    : 'M19 4 L6 4 L6 1 L1 7 L6 13 L6 10 L19 10 Z'}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => setConnectionMode('single')}
              className={`text-base font-medium transition-colors ${
                connectionMode === 'single' ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Single
            </button>
          </div>
        </motion.div>
      </div>

      {/* ─── FOOTER ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="border-t border-slate-800/50 bg-[#0a1020] py-8"
      >
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => onNav('admin')}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 transition-all text-sm font-medium"
          >
            <UserPlus className="w-4 h-4" strokeWidth={1.5} /> Create an Account
          </button>
          <button
            onClick={() => onNav('leaderboard')}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 transition-all text-sm font-medium"
          >
            <History className="w-4 h-4" strokeWidth={1.5} /> Results History
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
