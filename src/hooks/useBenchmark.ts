import { useState, useRef, useCallback } from 'react';
import {
  runCpuBenchmark,
  runGpuBenchmark,
  runRamBenchmark,
  runStorageBenchmark,
  runNetworkBenchmark,
} from '@/benchmarks';
import { detectHardware } from '@/services/hardware';
import type { BenchmarkRun, BenchmarkScores, DetailedMetrics, TestKey } from '@/types';

type Phase = 'ready' | 'running' | 'done';

/**
 * Orchestrates the full 5-stage benchmark sequence with live progress reporting.
 * Returns the controls and observable state for the test page.
 */
export const useBenchmark = () => {
  const [phase, setPhase] = useState<Phase>('ready');
  const [currentTest, setCurrentTest] = useState<TestKey | null>(null);
  const [progress, setProgress] = useState<Record<TestKey, number>>({ cpu: 0, gpu: 0, ram: 0, storage: 0, network: 0 });
  const [liveFps, setLiveFps] = useState(0);
  const [partialScores, setPartialScores] = useState<Partial<BenchmarkScores>>({});
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const start = useCallback(async (onComplete: (run: BenchmarkRun) => void) => {
    setPhase('running');
    const metrics = {} as DetailedMetrics;
    const scores = {} as BenchmarkScores;
    const hardware = detectHardware();

    // CPU
    setCurrentTest('cpu');
    const cpuRes = await runCpuBenchmark(p => setProgress(prev => ({ ...prev, cpu: p })));
    metrics.cpu = cpuRes.metrics;
    scores.cpu = cpuRes.score;
    setPartialScores(s => ({ ...s, cpu: cpuRes.score }));

    // GPU
    setCurrentTest('gpu');
    if (canvasRef.current) {
      const gpuRes = await runGpuBenchmark(p => setProgress(prev => ({ ...prev, gpu: p })), canvasRef.current);
      metrics.gpu = gpuRes.metrics;
      scores.gpu = gpuRes.score;
      setPartialScores(s => ({ ...s, gpu: gpuRes.score }));
      setLiveFps(gpuRes.metrics.fps);
    }

    // RAM
    setCurrentTest('ram');
    const ramRes = await runRamBenchmark(p => setProgress(prev => ({ ...prev, ram: p })));
    metrics.ram = ramRes.metrics;
    scores.ram = ramRes.score;
    setPartialScores(s => ({ ...s, ram: ramRes.score }));

    // Storage
    setCurrentTest('storage');
    const stRes = await runStorageBenchmark(p => setProgress(prev => ({ ...prev, storage: p })));
    metrics.storage = stRes.metrics;
    scores.storage = stRes.score;
    setPartialScores(s => ({ ...s, storage: stRes.score }));

    // Network
    setCurrentTest('network');
    const nRes = await runNetworkBenchmark(p => setProgress(prev => ({ ...prev, network: p })));
    metrics.network = nRes.metrics;
    scores.network = nRes.score;
    setPartialScores(s => ({ ...s, network: nRes.score }));

    // Overall — weighted average favoring CPU/GPU
    scores.overall = Math.round(
      scores.cpu * 0.3 + scores.gpu * 0.3 + scores.ram * 0.15 + scores.storage * 0.15 + scores.network * 0.1
    );

    setPhase('done');
    setCurrentTest(null);

    const run: BenchmarkRun = {
      id: `run_${Date.now()}`,
      date: new Date().toISOString(),
      hardware,
      scores,
      metrics,
    };

    setTimeout(() => onComplete(run), 800);
  }, []);

  return { phase, currentTest, progress, liveFps, partialScores, canvasRef, start };
};
