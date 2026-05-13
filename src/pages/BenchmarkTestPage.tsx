import { useMemo, useState, type FC } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Monitor, MemoryStick, HardDrive, Wifi } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import ProgressBar from '@/components/ProgressBar';
import Row from '@/components/Row';
import { useBenchmark } from '@/hooks/useBenchmark';
import { detectHardware } from '@/services/hardware';
import type { BenchmarkRun, TestKey } from '@/types';

interface Props {
  onComplete: (run: BenchmarkRun) => void;
}

const BenchmarkTestPage: FC<Props> = ({ onComplete }) => {
  const { phase, currentTest, progress, liveFps, partialScores, canvasRef, start } = useBenchmark();
  const hardware = useMemo(() => detectHardware(), []);
  const [hovering, setHovering] = useState(false);

  const tests: { key: TestKey; label: string; icon: typeof Cpu; color: string }[] = [
    { key: 'cpu', label: 'CPU Stress Test', icon: Cpu, color: 'from-cyan-400 to-blue-500' },
    { key: 'gpu', label: 'GPU Render Test', icon: Monitor, color: 'from-fuchsia-400 to-pink-500' },
    { key: 'ram', label: 'Memory Bandwidth', icon: MemoryStick, color: 'from-purple-400 to-indigo-500' },
    { key: 'storage', label: 'Storage I/O', icon: HardDrive, color: 'from-amber-400 to-orange-500' },
    { key: 'network', label: 'Network Speed', icon: Wifi, color: 'from-emerald-400 to-cyan-500' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {phase === 'ready' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* ─── BIG ANIMATED GO CIRCLE — at the top, before everything else ─── */}
          <GlassCard className="p-12 mb-8" glow>
            <div className="flex flex-col items-center">
              <motion.button
                onClick={() => start(onComplete)}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                whileTap={{ scale: 0.95 }}
                className="relative focus:outline-none group"
                aria-label="Launch benchmark"
              >
                <svg width="280" height="280" viewBox="0 0 280 280" className="block">
                  <defs>
                    <linearGradient id="benchGoRing" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="50%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                    <filter id="benchGoGlow">
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Outer continuously pulsing halo */}
                  <motion.circle
                    cx="140" cy="140" r="130"
                    fill="none"
                    stroke="url(#benchGoRing)"
                    strokeWidth="1"
                    opacity="0.3"
                    animate={{ r: [125, 135, 125], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Main vibrant ring */}
                  <circle
                    cx="140" cy="140" r="115"
                    fill="none"
                    stroke="url(#benchGoRing)"
                    strokeWidth="3"
                    filter="url(#benchGoGlow)"
                    opacity={hovering ? 1 : 0.9}
                    style={{ transition: 'opacity 0.3s' }}
                  />

                  {/* Continuously rotating tick marks */}
                  <motion.g
                    style={{ transformOrigin: '140px 140px' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  >
                    {Array.from({ length: 60 }).map((_, i) => {
                      const angle = (i / 60) * Math.PI * 2;
                      const x1 = 140 + Math.cos(angle) * 125;
                      const y1 = 140 + Math.sin(angle) * 125;
                      const x2 = 140 + Math.cos(angle) * (i % 5 === 0 ? 133 : 130);
                      const y2 = 140 + Math.sin(angle) * (i % 5 === 0 ? 133 : 130);
                      return (
                        <line
                          key={i}
                          x1={x1} y1={y1} x2={x2} y2={y2}
                          stroke="rgba(168,85,247,0.5)"
                          strokeWidth={i % 5 === 0 ? 1.5 : 0.5}
                        />
                      );
                    })}
                  </motion.g>

                  {/* Inner counter-rotating ring of dots */}
                  <motion.g
                    style={{ transformOrigin: '140px 140px' }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    {Array.from({ length: 12 }).map((_, i) => {
                      const angle = (i / 12) * Math.PI * 2;
                      const x = 140 + Math.cos(angle) * 100;
                      const y = 140 + Math.sin(angle) * 100;
                      return (
                        <circle
                          key={i}
                          cx={x} cy={y} r="1.5"
                          fill="rgba(34,211,238,0.6)"
                        />
                      );
                    })}
                  </motion.g>
                </svg>

                {/* GO text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <motion.span
                    className="text-7xl font-light tracking-[0.05em] text-white"
                    animate={hovering ? { scale: 1.06 } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      fontFamily: '"Space Grotesk", system-ui',
                      textShadow: hovering
                        ? '0 0 24px rgba(168,85,247,0.8), 0 0 8px rgba(34,211,238,0.6)'
                        : '0 0 12px rgba(168,85,247,0.4)',
                    }}
                  >
                    GO
                  </motion.span>
                </div>
              </motion.button>

              <h2 className="text-3xl font-black text-white mt-8 mb-2">Ready to begin</h2>
              <p className="text-slate-400 text-center max-w-md">
                Click the circle above to launch the full benchmark suite. Takes about 45 seconds.
                Keep this tab focused for accurate results.
              </p>
            </div>
          </GlassCard>

          {/* ─── HEADING — moved below the action ─── */}
          <h1 className="text-4xl font-black text-white mb-2">System Detected</h1>
          <p className="text-slate-400 mb-8">Confirm your hardware before launching the benchmark suite.</p>

          {/* ─── HARDWARE CARDS ─── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassCard className="p-6">
              <div className="text-xs uppercase tracking-widest text-slate-400 mb-3">Compute</div>
              <Row label="CPU Threads" value={`${hardware.cpuThreads}`} />
              <Row label="Memory" value={`${hardware.ramGB} GB`} />
              <Row label="GPU Vendor" value={hardware.gpuVendor} />
              <Row label="GPU Renderer" value={hardware.gpuRenderer} small />
            </GlassCard>
            <GlassCard className="p-6">
              <div className="text-xs uppercase tracking-widest text-slate-400 mb-3">Environment</div>
              <Row label="Operating System" value={hardware.os} />
              <Row label="Browser" value={hardware.browser} />
              <Row label="Resolution" value={`${hardware.resolution} @ ${hardware.pixelRatio}x`} />
              <Row label="Device Type" value={hardware.deviceType} />
            </GlassCard>
          </div>
        </motion.div>
      )}

      {phase !== 'ready' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-[0.3em] text-fuchsia-400 mb-2">
              {phase === 'done' ? 'Complete' : 'Running'}
            </div>
            <h1 className="text-4xl font-black text-white">
              {phase === 'done' ? 'Analysis complete' : currentTest ? tests.find(t => t.key === currentTest)?.label : 'Initializing'}
            </h1>
          </div>

          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className={currentTest === 'gpu' ? 'mx-auto rounded-xl border border-white/10 mb-6' : 'hidden'}
          />

          {currentTest === 'gpu' && (
            <GlassCard className="p-5 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-slate-400">Live Frame Rate</span>
                <span className="text-3xl font-black text-fuchsia-400 tabular-nums">
                  {liveFps || '—'}<span className="text-sm text-slate-500 ml-1">FPS</span>
                </span>
              </div>
            </GlassCard>
          )}

          <div className="space-y-3">
            {tests.map(t => {
              const isActive = currentTest === t.key;
              const isDone = progress[t.key] >= 100;
              const score = (partialScores as Record<string, number>)[t.key];
              return (
                <GlassCard
                  key={t.key}
                  className={`p-5 transition-all ${
                    isActive ? 'border-fuchsia-500/40 shadow-[0_0_30px_-10px_rgba(217,70,239,0.5)]' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0 ${
                        isActive ? 'animate-pulse' : ''
                      } ${!isActive && !isDone ? 'opacity-30' : ''}`}
                    >
                      <t.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-sm font-semibold text-white">{t.label}</span>
                        <span className="text-xs font-mono text-slate-400 tabular-nums">
                          {isDone && score !== undefined ? `Score: ${score}` : `${Math.round(progress[t.key])}%`}
                        </span>
                      </div>
                      <ProgressBar value={progress[t.key]} showValue={false} />
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {phase === 'done' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-8">
              <div className="text-slate-400 mb-2">Loading dashboard…</div>
              <div className="inline-block w-8 h-8 rounded-full border-2 border-fuchsia-500/30 border-t-fuchsia-500 animate-spin" />
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default BenchmarkTestPage;
