import { useMemo, type FC } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Share2, Download, GitCompare, Cpu, Monitor, MemoryStick, HardDrive, Wifi } from 'lucide-react';
import GlassCard from '@/components/GlassCard';
import NeonButton from '@/components/NeonButton';
import CircularGauge from '@/components/CircularGauge';
import ScoreBadge from '@/components/ScoreBadge';
import MetricGroup from '@/components/MetricGroup';
import { recommendUseCases, generateAiSummary } from '@/services/ai';
import type { BenchmarkRun } from '@/types';

interface Props {
  run: BenchmarkRun;
  onCompare: () => void;
  onShare: () => void;
}

const ResultDashboard: FC<Props> = ({ run, onCompare, onShare }) => {
  const { scores, metrics, hardware } = run;
  const recs = useMemo(() => recommendUseCases(scores), [scores]);
  const aiSummary = useMemo(() => generateAiSummary(scores, hardware), [scores, hardware]);

  const radarData = [
    { metric: 'CPU', score: scores.cpu },
    { metric: 'GPU', score: scores.gpu },
    { metric: 'RAM', score: scores.ram },
    { metric: 'Storage', score: scores.storage },
    { metric: 'Network', score: scores.network },
  ];

  const componentScores = [
    { key: 'cpu', label: 'CPU', icon: Cpu, score: scores.cpu, color: '#06b6d4', detail: `${metrics.cpu.singleCore}k ops/s · ${metrics.cpu.multiCore}k multi` },
    { key: 'gpu', label: 'GPU', icon: Monitor, score: scores.gpu, color: '#ec4899', detail: `${metrics.gpu.fps} FPS · ${(metrics.gpu.trianglesPerSec / 1e6).toFixed(1)}M tri/s` },
    { key: 'ram', label: 'RAM', icon: MemoryStick, score: scores.ram, color: '#a855f7', detail: `${metrics.ram.copyMBps} MB/s copy · ${metrics.ram.latencyNs}ns` },
    { key: 'storage', label: 'Storage', icon: HardDrive, score: scores.storage, color: '#f59e0b', detail: `${metrics.storage.readMBps} MB/s read · ${metrics.storage.iops} IOPS` },
    { key: 'network', label: 'Network', icon: Wifi, score: scores.network, color: '#10b981', detail: `${metrics.network.downloadMbps} Mbps · ${metrics.network.ping}ms ping` },
  ];

  const sorted = [...componentScores].sort((a, b) => b.score - a.score);
  const strengths = sorted.slice(0, 2);
  const weaknesses = sorted.slice(-2).reverse();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-fuchsia-400 mb-2">Benchmark Result</div>
          <h1 className="text-4xl font-black text-white">Performance Profile</h1>
          <p className="text-slate-400 mt-2">{new Date(run.date).toLocaleString()} · ID {run.id.slice(-8)}</p>
        </div>
        <div className="flex gap-2">
          <NeonButton variant="ghost" onClick={onShare}><Share2 className="w-4 h-4" /> Share</NeonButton>
          <NeonButton variant="ghost"><Download className="w-4 h-4" /> Export PDF</NeonButton>
          <NeonButton onClick={onCompare}><GitCompare className="w-4 h-4" /> Compare</NeonButton>
        </div>
      </div>

      <GlassCard className="p-8 mb-6 relative overflow-hidden" glow>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-fuchsia-500/5" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 items-center">
          <div className="flex items-center justify-center">
            <CircularGauge value={scores.overall} size={240} label="Overall Score" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <ScoreBadge score={scores.overall} />
              <span className="text-xs text-slate-400 uppercase tracking-wider">Tier rating</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">AI Analysis</h2>
            <p className="text-slate-300 leading-relaxed mb-6">{aiSummary}</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-emerald-400 mb-2">Strengths</div>
                {strengths.map(s => (
                  <div key={s.key} className="flex items-center gap-2 text-sm text-slate-200 mb-1">
                    <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} /> {s.label} ({s.score})
                  </div>
                ))}
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-amber-400 mb-2">Weaknesses</div>
                {weaknesses.map(s => (
                  <div key={s.key} className="flex items-center gap-2 text-sm text-slate-200 mb-1">
                    <s.icon className="w-3.5 h-3.5" style={{ color: s.color }} /> {s.label} ({s.score})
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {componentScores.map(c => (
          <GlassCard key={c.key} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <c.icon className="w-5 h-5" style={{ color: c.color }} />
              <ScoreBadge score={c.score} />
            </div>
            <div className="text-xs uppercase tracking-widest text-slate-400 mb-1">{c.label}</div>
            <div className="text-3xl font-black text-white tabular-nums mb-1">{c.score}</div>
            <div className="text-[11px] text-slate-500 mb-3 truncate" title={c.detail}>{c.detail}</div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: c.color }}
                initial={{ width: 0 }}
                animate={{ width: `${c.score}%` }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <GlassCard className="p-6">
          <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Performance radar</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} />
                <Radar dataKey="score" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Component breakdown</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={componentScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: 'rgba(10,12,25,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }}
                  cursor={{ fill: 'rgba(168,85,247,0.05)' }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {componentScores.map(entry => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <h3 className="text-2xl font-bold text-white mb-1">Recommended workloads</h3>
      <p className="text-slate-400 mb-5">Twelve common use cases scored against your machine.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {recs.map(r => (
          <GlassCard key={r.name} className={`p-4 ${r.suitable ? 'border-emerald-500/20' : 'border-rose-500/20'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{r.icon}</span>
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                r.suitable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
              }`}>
                {r.suitable ? 'OK' : 'Limited'}
              </span>
            </div>
            <div className="text-sm font-semibold text-white">{r.name}</div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 h-1 rounded-full bg-white/5 overflow-hidden">
                <div
                  className={`h-full ${
                    r.suitable
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                      : 'bg-gradient-to-r from-rose-500 to-amber-500'
                  }`}
                  style={{ width: `${r.rating}%` }}
                />
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">{r.rating}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-6">
        <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-4">Detailed metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <MetricGroup title="CPU" entries={[
            ['Single-core', `${metrics.cpu.singleCore}k ops/s`],
            ['Multi-core', `${metrics.cpu.multiCore}k ops/s`],
            ['Latency', `${metrics.cpu.latencyMs} ms`],
          ]} />
          <MetricGroup title="GPU" entries={[
            ['Frame rate', `${metrics.gpu.fps} FPS`],
            ['Triangles/s', `${(metrics.gpu.trianglesPerSec / 1e6).toFixed(1)}M`],
            ['Shader perf', `${metrics.gpu.shaderPerf}`],
          ]} />
          <MetricGroup title="RAM" entries={[
            ['Copy', `${metrics.ram.copyMBps} MB/s`],
            ['Allocate', `${metrics.ram.allocMBps} MB/s`],
            ['Latency', `${metrics.ram.latencyNs} ns`],
          ]} />
          <MetricGroup title="Storage" entries={[
            ['Read', `${metrics.storage.readMBps} MB/s`],
            ['Write', `${metrics.storage.writeMBps} MB/s`],
            ['IOPS', `${metrics.storage.iops}`],
          ]} />
          <MetricGroup title="Network" entries={[
            ['Download', `${metrics.network.downloadMbps} Mbps`],
            ['Upload', `${metrics.network.uploadMbps} Mbps`],
            ['Ping', `${metrics.network.ping} ms`],
          ]} />
        </div>
      </GlassCard>
    </div>
  );
};

export default ResultDashboard;
