import type { FC, ReactNode } from 'react';
import { Gauge, Zap, BarChart3, GitCompare, Trophy, Lock, LogIn, Database, Globe } from 'lucide-react';
import NeonButton from '@/components/NeonButton';
import type { Page } from '@/types';

interface Props {
  page: Page;
  setPage: (p: Page) => void;
  hasRun: boolean;
  children: ReactNode;
}

const AppShell: FC<Props> = ({ page, setPage, hasRun, children }) => {
  // Home removed — app opens directly on Test
  const navItems: { key: Page; label: string; icon: typeof Zap; disabled?: boolean }[] = [
    { key: 'test', label: 'Test', icon: Zap },
    { key: 'result', label: 'Results', icon: BarChart3, disabled: !hasRun },
    { key: 'compare', label: 'Compare', icon: GitCompare, disabled: !hasRun },
    { key: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { key: 'admin', label: 'Admin', icon: Lock },
  ];

  return (
    <div className="min-h-screen text-white relative">
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage('test')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(168,85,247,0.6)]">
              <Gauge className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-white">PC PERFORMANCE</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-fuchsia-400 -mt-0.5">Analyzer · v3.0</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(n => (
              <button
                key={n.key}
                onClick={() => !n.disabled && setPage(n.key)}
                disabled={n.disabled}
                className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 ${
                  page === n.key
                    ? 'bg-white/[0.06] text-white border border-white/10'
                    : n.disabled
                    ? 'text-slate-600 cursor-not-allowed'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <n.icon className="w-3.5 h-3.5" /> {n.label}
              </button>
            ))}
          </div>
          <NeonButton size="sm" variant="ghost">
            <LogIn className="w-3.5 h-3.5" /> Sign In
          </NeonButton>
        </div>
      </nav>

      <main>{children}</main>

      <footer className="border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Database className="w-3.5 h-3.5" />
            <span>Built on React · TypeScript · Vite · TailwindCSS · Recharts · Framer Motion</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Globe className="w-3.5 h-3.5" />
            <span>Powered by browser APIs — no data leaves your machine without consent</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;
