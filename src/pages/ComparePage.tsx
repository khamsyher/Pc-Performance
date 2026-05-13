import { useState, type FC } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GitCompare } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import SystemCard from '@/components/SystemCard';
import { MOCK_LEADERBOARD } from '@/services/mockData';
import type { BenchmarkRun } from '@/types';

interface Props {
  currentRun: BenchmarkRun | null;
}

const ComparePage: FC<Props> = ({ currentRun }) => {
  const [target, setTarget] = useState<BenchmarkRun>(MOCK_LEADERBOARD[0]);

  if (!currentRun) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <GitCompare className="w-12 h-12 mx-auto text-slate-500 mb-4" />
        <h1 className="text-3xl font-black text-white mb-2">No benchmark to compare</h1>
        <p className="text-slate-400">Run a benchmark first, then return here to compare against other systems.</p>
      </div>
    );
  }

  const compareData = [
    { metric: 'CPU', you: currentRun.scores.cpu, them: target.scores.cpu },
    { metric: 'GPU', you: currentRun.scores.gpu, them: target.scores.gpu },
    { metric: 'RAM', you: currentRun.scores.ram, them: target.scores.ram },
    { metric: 'Storage', you: currentRun.scores.storage, them: target.scores.storage },
    { metric: 'Network', you: currentRun.scores.network, them: target.scores.network },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-black text-white mb-2">Side-by-side comparison</h1>
      <p className="text-slate-400 mb-8">Match your machine against any system from the leaderboard.</p>

      <GlassCard className="p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs uppercase tracking-widest text-slate-400">Compare against:</span>
          {MOCK_LEADERBOARD.slice(0, 5).map(lb => (
            <button
              key={lb.id}
              onClick={() => setTarget(lb)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                target.id === lb.id
                  ? 'bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-300'
                  : 'bg-white/[0.03] border border-white/10 text-slate-400 hover:bg-white/[0.06]'
              }`}
            >
              {lb.username}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <SystemCard run={currentRun} label="Your System" accent="fuchsia" />
        <SystemCard run={target} label={target.username || 'Target'} accent="cyan" />
      </div>

      <GlassCard className="p-6">
        <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Score comparison</h3>
        <div style={{ height: 360 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={compareData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="metric" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: 'rgba(10,12,25,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }}
                cursor={{ fill: 'rgba(168,85,247,0.05)' }}
              />
              <Bar dataKey="you" fill="#a855f7" radius={[8, 8, 0, 0]} name="You" />
              <Bar dataKey="them" fill="#06b6d4" radius={[8, 8, 0, 0]} name={target.username} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
        {compareData.map(d => {
          const diff = d.you - d.them;
          const winning = diff > 0;
          return (
            <GlassCard key={d.metric} className="p-4 text-center">
              <div className="text-xs uppercase tracking-widest text-slate-400 mb-1">{d.metric}</div>
              <div className={`text-2xl font-black tabular-nums ${
                winning ? 'text-emerald-400' : diff < 0 ? 'text-rose-400' : 'text-slate-400'
              }`}>
                {winning ? '+' : ''}{diff}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                {winning ? 'Faster' : diff < 0 ? 'Slower' : 'Equal'}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};

export default ComparePage;
