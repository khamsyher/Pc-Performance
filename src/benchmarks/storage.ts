import type { DetailedMetrics } from '@/types';

/**
 * Storage benchmark: writes 30 × 50KB blobs to localStorage, then reads them back
 * three times. Measures read/write MB/s and synthetic IOPS.
 */
export const runStorageBenchmark = async (
  onProgress: (p: number) => void
): Promise<{ score: number; metrics: DetailedMetrics['storage'] }> => {
  const KEY_PREFIX = '__bench_';
  const PAYLOAD_SIZE = 50000;
  const payload = 'x'.repeat(PAYLOAD_SIZE);
  const COUNT = 30;

  // Write
  const wStart = performance.now();
  for (let i = 0; i < COUNT; i++) {
    try { localStorage.setItem(KEY_PREFIX + i, payload); } catch { /* quota */ }
    if (i % 5 === 0) onProgress((i / COUNT) * 50);
  }
  const wMs = performance.now() - wStart;
  const writeMBps = Math.round(((COUNT * PAYLOAD_SIZE) / 1024 / 1024) / (wMs / 1000) * 100) / 100;

  // Read
  const rStart = performance.now();
  let total = 0;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < COUNT; i++) {
      const v = localStorage.getItem(KEY_PREFIX + i);
      if (v) total += v.length;
      if (i % 5 === 0) onProgress(50 + ((pass * COUNT + i) / (COUNT * 3)) * 50);
    }
  }
  const rMs = performance.now() - rStart;
  const readMBps = Math.round(((COUNT * PAYLOAD_SIZE * 3) / 1024 / 1024) / (rMs / 1000) * 100) / 100;
  const iops = Math.round((COUNT * 4) / ((wMs + rMs) / 1000));

  for (let i = 0; i < COUNT; i++) localStorage.removeItem(KEY_PREFIX + i);
  void total;
  onProgress(100);

  const score = Math.max(20, Math.min(99, Math.round(readMBps * 5 + writeMBps * 8)));
  return { score, metrics: { readMBps, writeMBps, iops } };
};
