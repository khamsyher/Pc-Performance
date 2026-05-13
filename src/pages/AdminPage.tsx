import { motion } from 'framer-motion';
import type { FC } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Lock, Users, Activity, Gauge, Server, Eye } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import NeonButton from '@/components/NeonButton';
import { MOCK_LEADERBOARD } from '@/services/mockData';

const AdminPage: FC = () => {
  const totalRuns = MOCK_LEADERBOARD.length * 1247;

  const userGrowth = [
    { day: 'Mon', users: 1200, runs: 3400 },
    { day: 'Tue', users: 1380, runs: 3920 },
    { day: 'Wed', users: 1610, runs: 4280 },
    { day: 'Thu', users: 1490, runs: 4100 },
    { day: 'Fri', users: 1890, runs: 5210 },
    { day: 'Sat', users: 2240, runs: 6180 },
    { day: 'Sun', users: 2410, runs: 6840 },
  ];

  const gpuDist = [
    { name: 'NVIDIA', share: 62, color: '#10b981' },
    { name: 'AMD', share: 22, color: '#ef4444' },
    { name: 'Intel', share: 9, color: '#3b82f6' },
    { name: 'Apple', share: 7, color: '#a855f7' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-2">
        <Lock className="w-5 h-5 text-fuchsia-400" />
        <span className="text-xs uppercase tracking-[0.3em] text-fuchsia-400">Admin</span>
      </div>
      <h1 className="text-4xl font-black text-white">Operations dashboard</h1>
      <p className="text-slate-400 mt-2 mb-8">Real-time platform metrics and user analytics.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Users', value: '184,302', delta: '+12.4%', icon: Users, color: 'text-emerald-400' },
          { label: 'Total Runs', value: totalRuns.toLocaleString(), delta: '+8.7%', icon: Activity, color: 'text-cyan-400' },
          { label: 'Avg Score', value: '67.3', delta: '+2.1', icon: Gauge, color: 'text-fuchsia-400' },
          { label: 'API Calls/day', value: '2.1M', delta: '+18.9%', icon: Server, color: 'text-amber-400' },
        ].map(k => (
          <GlassCard key={k.label} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <k.icon className={`w-5 h-5 ${k.color}`} />
              <span className="text-xs font-mono text-emerald-400">{k.delta}</span>
            </div>
            <div className="text-3xl font-black text-white tabular-nums">{k.value}</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">{k.label}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Activity (7 days)</h3>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowth}>
                <defs>
                  <linearGradient id="usersG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="runsG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ background: 'rgba(10,12,25,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
                <Area type="monotone" dataKey="users" stroke="#a855f7" fill="url(#usersG)" strokeWidth={2} />
                <Area type="monotone" dataKey="runs" stroke="#06b6d4" fill="url(#runsG)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">GPU vendor share</h3>
          {gpuDist.map(g => (
            <div key={g.name} className="mb-3 last:mb-0">
              <div className="flex justify-between mb-1.5">
                <span className="text-sm text-white">{g.name}</span>
                <span className="text-sm font-mono text-slate-400">{g.share}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: g.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${g.share}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm uppercase tracking-widest text-slate-400">Recent benchmark runs</h3>
          <div className="flex gap-2">
            <NeonButton variant="ghost" size="sm">Export</NeonButton>
            <NeonButton variant="ghost" size="sm">Filter</NeonButton>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['ID', 'User', 'Hardware', 'Score', 'Status', 'Action'].map(h => (
                  <th key={h} className="text-left text-[10px] uppercase tracking-widest text-slate-500 font-semibold py-3 px-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_LEADERBOARD.map(r => (
                <tr key={r.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="py-3 px-2 text-xs font-mono text-slate-400">{r.id}</td>
                  <td className="py-3 px-2 text-sm text-white">{r.username}</td>
                  <td className="py-3 px-2 text-xs text-slate-400 truncate max-w-[200px]">{r.hardware.gpuRenderer}</td>
                  <td className="py-3 px-2"><span className="text-base font-black text-white">{r.scores.overall}</span></td>
                  <td className="py-3 px-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] uppercase font-bold tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Verified
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <button className="p-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};

export default AdminPage;
