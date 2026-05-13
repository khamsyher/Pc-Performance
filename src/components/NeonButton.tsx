import type { FC, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

const NeonButton: FC<Props> = ({ children, onClick, variant = 'primary', className = '', size = 'md', disabled = false }) => {
  const sizeCls = size === 'lg' ? 'px-8 py-4 text-base' : size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm';

  if (variant === 'ghost') {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${sizeCls} rounded-xl border border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06] hover:text-white hover:border-white/20 transition-all font-medium disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
      >
        <span className="flex items-center justify-center gap-2">{children}</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${sizeCls} relative rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 text-white font-semibold transition-all hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};

export default NeonButton;
