import type { FC } from 'react';
import type { BenchmarkRun } from '@/types';
import GlassCard from './GlassCard';
import CircularGauge from './CircularGauge';

interface Props {
  run: BenchmarkRun;
  label: string;
  accent: 'fuchsia' | 'cyan';
}

const SystemCard: FC<Props> = ({ run, label, accent }) => (
  <GlassCard className={accent === 'fuchsia' ? 'p-6 border-fuchsia-500/30' : 'p-6 border-cyan-500/30'}>
    <div className={`text-xs uppercase tracking-widest mb-3 ${accent === 'fuchsia' ? 'text-fuchsia-400' : 'text-cyan-400'}`}>
      {label}
    </div>
    <div className="flex items-center gap-4 mb-4">
      <CircularGauge value={run.scores.overall} size={120} label="Overall" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-bold text-white truncate" title={run.hardware.gpuRenderer}>
          {run.hardware.gpuRenderer}
        </div>
        <div className="text-xs text-slate-400 mt-1">
          {run.hardware.cpuThreads} threads · {run.hardware.ramGB} GB RAM
        </div>
        <div className="text-xs text-slate-500 mt-1">
          {run.hardware.os} · {run.hardware.deviceType}
        </div>
      </div>
    </div>
    <div className="grid grid-cols-5 gap-2 text-center">
      {[
        ['CPU', run.scores.cpu],
        ['GPU', run.scores.gpu],
        ['RAM', run.scores.ram],
        ['SSD', run.scores.storage],
        ['NET', run.scores.network],
      ].map(([k, v]) => (
        <div key={k as string}>
          <div className="text-[10px] uppercase tracking-widest text-slate-500">{k}</div>
          <div className="text-lg font-bold text-white tabular-nums">{v}</div>
        </div>
      ))}
    </div>
  </GlassCard>
);

export default SystemCard;
