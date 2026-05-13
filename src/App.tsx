import { useState, type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppShell from '@/layouts/AppShell';
import AnimatedBackground from '@/components/AnimatedBackground';
import {
  BenchmarkTestPage,
  ResultDashboard,
  ComparePage,
  LeaderboardPage,
  AdminPage,
} from '@/pages';
import type { BenchmarkRun, Page } from '@/types';

const App: FC = () => {
  // Open directly on the Test page (landing is skipped)
  const [page, setPage] = useState<Page>('test');
  const [currentRun, setCurrentRun] = useState<BenchmarkRun | null>(null);

  const handleComplete = (run: BenchmarkRun) => {
    setCurrentRun(run);
    setPage('result');
  };

  const handleShare = () => {
    const url = `${window.location.origin}/share/${currentRun?.id}`;
    navigator.clipboard?.writeText(url);
    alert(`Share link copied: ${url}`);
  };

  return (
    <>
      <AnimatedBackground />
      <AppShell page={page} setPage={setPage} hasRun={Boolean(currentRun)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {page === 'test' && <BenchmarkTestPage onComplete={handleComplete} />}
            {page === 'result' && currentRun && (
              <ResultDashboard run={currentRun} onCompare={() => setPage('compare')} onShare={handleShare} />
            )}
            {page === 'compare' && <ComparePage currentRun={currentRun} />}
            {page === 'leaderboard' && <LeaderboardPage currentRun={currentRun} />}
            {page === 'admin' && <AdminPage />}
          </motion.div>
        </AnimatePresence>
      </AppShell>
    </>
  );
};

export default App;
