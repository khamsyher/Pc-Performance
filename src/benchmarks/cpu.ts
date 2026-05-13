import type { DetailedMetrics } from '@/types';

/**
 * CPU benchmark: heavy math operations measuring single-core latency
 * and multi-core throughput via Promise.all parallelization.
 */
export const runCpuBenchmark = async (
  onProgress: (p: number) => void
): Promise<{ score: number; metrics: DetailedMetrics['cpu'] }> => {
  let ops = 0;
  const start = performance.now();
  const duration = 1500;

  // Single-core: tight math loop
  const singleStart = performance.now();
  let acc = 0;
  while (performance.now() - singleStart < 700) {
    for (let i = 0; i < 100000; i++) {
      acc += Math.sqrt(i) * Math.sin(i) + Math.cos(i * 0.5);
      ops++;
    }
    onProgress(((performance.now() - start) / duration) * 50);
    await new Promise(r => setTimeout(r, 0));
  }
  const singleElapsed = performance.now() - singleStart;
  const singleOps = ops;

  // Multi-core simulation via Promise.all
  const cores = navigator.hardwareConcurrency || 4;
  const workerPromises: Promise<number>[] = [];
  for (let c = 0; c < Math.min(cores, 8); c++) {
    workerPromises.push(new Promise(resolve => {
      let localOps = 0;
      const ws = performance.now();
      const tick = () => {
        for (let i = 0; i < 50000; i++) {
          localOps++;
          acc += Math.tan(i * 0.001) * Math.log(i + 1);
        }
        if (performance.now() - ws < 600) setTimeout(tick, 0);
        else resolve(localOps);
      };
      tick();
    }));
  }
  const multiResults = await Promise.all(workerPromises);
  const multiOps = multiResults.reduce((a, b) => a + b, 0);

  onProgress(100);
  const totalElapsed = performance.now() - start;
  const opsPerSec = Math.round((ops + multiOps) / (totalElapsed / 1000));
  const singleCore = Math.round(singleOps / (singleElapsed / 1000) / 1000);
  const multiCore = Math.round(multiOps / 600 / 1000);
  const latencyMs = +(totalElapsed / (ops + multiOps) * 1000000).toFixed(3);

  const score = Math.min(100, Math.round((opsPerSec / 200000) * 10 + multiCore * 0.8));
  void acc;
  return {
    score: Math.max(15, Math.min(99, score)),
    metrics: { opsPerSec, singleCore, multiCore, latencyMs },
  };
};
