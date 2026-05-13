import { useMemo, useState, type FC } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/GlassCard';
import CircularGauge from '@/components/CircularGauge';
import ScoreBadge from '@/components/ScoreBadge';
import { MOCK_LEADERBOARD } from '@/services/mockData';
import type { BenchmarkRun } from '@/types';

interface Props {
  currentRun: BenchmarkRun | null;
}

type Filter = 'all' | 'desktop' | 'laptop';

const LeaderboardPage: FC<Props> = ({ currentRun }) => {
  const [filter, setFilter] = useState<Filter>('all');

  const allRuns = useMemo(() => {
    const list = [...MOCK_LEADERBOARD];
    if (currentRun) list.push({ ...currentRun, username: 'You' });
    return list.sort((a, b) => b.scores.overall - a.scores.overall);
  }, [currentRun]);

  const filtered = filter === 'all'
    ? allRuns
    : allRuns.filter(r => r.hardware.deviceType.toLowerCase() === filter);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-black text-white">Global Leaderboard</h1>
          <p className="text-slate-400 mt-2">The fastest systems benchmarked this month.</p>
        </div>
        <div className="flex gap-2">
          {(['all', 'desktop', 'laptop'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest transition-all ${
                filter === f
                  ? 'bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white'
                  : 'bg-white/[0.03] border border-white/10 text-slate-400 hover:bg-white/[0.06]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {filtered.slice(0, 3).map((r, i) => {
          const ranks = ['🥇', '🥈', '🥉'];
          const accents = ['from-amber-400 to-yellow-500', 'from-slate-300 to-slate-500', 'from-orange-500 to-amber-700'];
          return (
            <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard
                className={`p-6 ${i === 0 ? 'border-amber-500/30 shadow-[0_0_40px_-15px_rgba(245,158,11,0.6)]' : ''} ${
                  r.username === 'You' ? 'border-fuchsia-500/40' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{ranks[i]}</div>
                  <div className={`text-xs font-black uppercase tracking-widest bg-gradient-to-r ${accents[i]} bg-clip-text text-transparent`}>
                    Rank #{i + 1}
                  </div>
                </div>
                <CircularGauge value={r.scores.overall} size={140} sublabel={r.username} />
                <div className="mt-4 text-center">
                  <div className="text-sm font-bold text-white truncate">{r.hardware.gpuRenderer}</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {r.hardware.cpuThreads} threads · {r.hardware.ramGB} GB
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Full table */}
      <GlassCard className="p-6">
        <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">All entries</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Rank', 'User', 'GPU', 'Specs', 'CPU', 'GPU', 'RAM', 'Overall'].map(h => (
                  <th key={h} className="text-left text-[10px] uppercase tracking-widest text-slate-500 font-semibold py-3 px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <motion.tr
                  key={r.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors ${
                    r.username === 'You' ? 'bg-fuchsia-500/[0.05]' : ''
                  }`}
                >
                  <td className="py-3 px-2 text-sm font-mono text-slate-400">#{i + 1}</td>
                  <td className="py-3 px-2 text-sm font-semibold text-white">
                    {r.username} {r.username === 'You' && <span className="text-[10px] text-fuchsia-400 ml-1">YOU</span>}
                  </td>
                  <td className="py-3 px-2 text-sm text-slate-300 truncate max-w-[180px]" title={r.hardware.gpuRenderer}>
                    {r.hardware.gpuRenderer}
                  </td>
                  <td className="py-3 px-2 text-xs text-slate-500">
                    {r.hardware.cpuThreads}T · {r.hardware.ramGB}GB
                  </td>
                  <td className="py-3 px-2 text-sm font-mono text-cyan-400 tabular-nums">{r.scores.cpu}</td>
                  <td className="py-3 px-2 text-sm font-mono text-pink-400 tabular-nums">{r.scores.gpu}</td>
                  <td className="py-3 px-2 text-sm font-mono text-purple-400 tabular-nums">{r.scores.ram}</td>
                  <td className="py-3 px-2">
                    <span className="inline-flex items-center gap-2">
                      <span className="text-base font-black text-white tabular-nums">{r.scores.overall}</span>
                      <ScoreBadge score={r.scores.overall} />
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};

export default LeaderboardPage;
