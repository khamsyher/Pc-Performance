import type { DetailedMetrics } from '@/types';

/**
 * RAM benchmark: measures allocation throughput, copy bandwidth, and random-access latency
 * across a 16MB Float32Array.
 */
export const runRamBenchmark = async (
  onProgress: (p: number) => void
): Promise<{ score: number; metrics: DetailedMetrics['ram'] }> => {
  const SIZE = 4 * 1024 * 1024; // 4M float32 = 16MB

  // Allocation
  const allocStart = performance.now();
  const a = new Float32Array(SIZE);
  for (let i = 0; i < SIZE; i++) a[i] = i * 0.5;
  const allocMs = performance.now() - allocStart;
  const allocMBps = Math.round(16 / (allocMs / 1000));
  onProgress(33);
  await new Promise(r => setTimeout(r, 0));

  // Copy
  const copyStart = performance.now();
  const b = new Float32Array(SIZE);
  for (let pass = 0; pass < 3; pass++) b.set(a);
  const copyMs = performance.now() - copyStart;
  const copyMBps = Math.round((16 * 3) / (copyMs / 1000));
  onProgress(66);
  await new Promise(r => setTimeout(r, 0));

  // Random access (latency)
  const latStart = performance.now();
  let sum = 0;
  const iters = 1000000;
  for (let i = 0; i < iters; i++) sum += b[(i * 7919) % SIZE];
  const latMs = performance.now() - latStart;
  const latencyNs = +((latMs * 1000000) / iters).toFixed(1);
  void sum;
  onProgress(100);

  const score = Math.max(20, Math.min(99, Math.round(copyMBps / 100 + allocMBps / 80)));
  return { score, metrics: { allocMBps, copyMBps, latencyNs } };
};
