import type { FC } from 'react';

interface Props {
  title: string;
  entries: [string, string][];
}

const MetricGroup: FC<Props> = ({ title, entries }) => (
  <div>
    <div className="text-xs font-semibold text-fuchsia-400 uppercase tracking-widest mb-2">{title}</div>
    {entries.map(([k, v]) => (
      <div key={k} className="flex items-baseline justify-between py-1.5 border-b border-white/5 last:border-b-0">
        <span className="text-xs text-slate-500">{k}</span>
        <span className="text-xs font-mono text-white tabular-nums">{v}</span>
      </div>
    ))}
  </div>
);

export default MetricGroup;
