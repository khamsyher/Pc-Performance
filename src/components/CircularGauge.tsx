import { useEffect, useState, type FC } from 'react';

interface Props {
  value: number;
  size?: number;
  label?: string;
  sublabel?: string;
}

/**
 * Animated circular score gauge. Eases from 0 to `value` over ~1.5s on mount.
 */
const CircularGauge: FC<Props> = ({ value, size = 200, label, sublabel }) => {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const dur = 1500;
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimated(value * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [value]);

  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (animated / 100) * c;
  const grad = `gauge-grad-${size}-${label || 'x'}`;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${grad})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ filter: 'drop-shadow(0 0 8px rgba(168,85,247,0.5))' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-5xl font-black bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent tabular-nums">
          {Math.round(animated)}
        </div>
        {label && <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mt-1">{label}</div>}
        {sublabel && <div className="text-xs text-slate-500 mt-0.5">{sublabel}</div>}
      </div>
    </div>
  );
};

export default CircularGauge;
