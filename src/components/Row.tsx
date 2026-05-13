import type { FC } from 'react';

interface Props {
  label: string;
  value: string;
  small?: boolean;
}

const Row: FC<Props> = ({ label, value, small }) => (
  <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-b-0">
    <span className="text-xs text-slate-400 uppercase tracking-wider">{label}</span>
    <span
      className={`font-mono text-white truncate ml-3 max-w-[60%] text-right ${small ? 'text-xs' : 'text-sm'}`}
      title={value}
    >
      {value}
    </span>
  </div>
);

export default Row;
