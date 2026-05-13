export type TestKey = 'cpu' | 'gpu' | 'ram' | 'storage' | 'network';

export type Page = 'landing' | 'test' | 'result' | 'compare' | 'leaderboard' | 'admin';

export interface HardwareInfo {
  cpuThreads: number;
  ramGB: number;
  gpuRenderer: string;
  gpuVendor: string;
  resolution: string;
  pixelRatio: number;
  browser: string;
  os: string;
  deviceType: string;
  userAgent: string;
}

export interface BenchmarkScores {
  cpu: number;
  gpu: number;
  ram: number;
  storage: number;
  network: number;
  overall: number;
}

export interface DetailedMetrics {
  cpu: { opsPerSec: number; singleCore: number; multiCore: number; latencyMs: number };
  gpu: { fps: number; trianglesPerSec: number; shaderPerf: number };
  ram: { allocMBps: number; copyMBps: number; latencyNs: number };
  storage: { readMBps: number; writeMBps: number; iops: number };
  network: { ping: number; downloadMbps: number; uploadMbps: number };
}

export interface BenchmarkRun {
  id: string;
  date: string;
  hardware: HardwareInfo;
  scores: BenchmarkScores;
  metrics: DetailedMetrics;
  username?: string;
}

export interface UseCaseRecommendation {
  name: string;
  suitable: boolean;
  rating: number;
  icon: string;
}
