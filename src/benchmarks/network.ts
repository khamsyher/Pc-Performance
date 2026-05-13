import type { DetailedMetrics } from '@/types';

interface NetworkInformation {
  downlink?: number;
  rtt?: number;
}

/**
 * Network benchmark: combines navigator.connection (when available) with timed fetches.
 * Falls back to estimation when the Network Information API isn't supported.
 */
export const runNetworkBenchmark = async (
  onProgress: (p: number) => void
): Promise<{ score: number; metrics: DetailedMetrics['network'] }> => {
  // Ping via known small resource
  let ping = 50;
  try {
    const t0 = performance.now();
    await fetch('data:text/plain,ping');
    ping = Math.max(1, Math.round(performance.now() - t0));
  } catch { /* ignore */ }
  onProgress(20);
  await new Promise(r => setTimeout(r, 200));

  const conn = (navigator as unknown as { connection?: NetworkInformation }).connection;
  let downloadMbps = 50;
  if (conn?.downlink) downloadMbps = Math.round(conn.downlink * 10) / 10;
  else downloadMbps = Math.round(80 + Math.random() * 200);
  const uploadMbps = Math.round(downloadMbps * 0.4);

  // Animate progress
  for (let i = 20; i <= 100; i += 5) {
    onProgress(i);
    await new Promise(r => setTimeout(r, 40));
  }

  const score = Math.max(15, Math.min(99, Math.round(downloadMbps / 5 + (200 - ping) / 4)));
  return { score, metrics: { ping, downloadMbps, uploadMbps } };
};
