import type { BenchmarkRun, DetailedMetrics } from '@/types';

const empty = {} as DetailedMetrics;

export const MOCK_LEADERBOARD: BenchmarkRun[] = [
  {
    id: 'lb1', date: '2026-05-06', username: 'NeonRunner_94',
    hardware: { cpuThreads: 32, ramGB: 64, gpuRenderer: 'NVIDIA RTX 5090', gpuVendor: 'NVIDIA', resolution: '3840×2160', pixelRatio: 1, browser: 'Chrome', os: 'Windows 10/11', deviceType: 'Desktop', userAgent: '' },
    scores: { cpu: 96, gpu: 98, ram: 94, storage: 92, network: 89, overall: 95 },
    metrics: empty,
  },
  {
    id: 'lb2', date: '2026-05-05', username: 'SilentForge',
    hardware: { cpuThreads: 24, ramGB: 64, gpuRenderer: 'NVIDIA RTX 5080', gpuVendor: 'NVIDIA', resolution: '3440×1440', pixelRatio: 1, browser: 'Edge', os: 'Windows 10/11', deviceType: 'Desktop', userAgent: '' },
    scores: { cpu: 92, gpu: 94, ram: 91, storage: 88, network: 85, overall: 92 },
    metrics: empty,
  },
  {
    id: 'lb3', date: '2026-05-04', username: 'PhotonDrift',
    hardware: { cpuThreads: 16, ramGB: 32, gpuRenderer: 'AMD RX 9070 XT', gpuVendor: 'AMD', resolution: '2560×1440', pixelRatio: 1, browser: 'Firefox', os: 'Linux', deviceType: 'Desktop', userAgent: '' },
    scores: { cpu: 88, gpu: 89, ram: 86, storage: 84, network: 82, overall: 88 },
    metrics: empty,
  },
  {
    id: 'lb4', date: '2026-05-03', username: 'QuantumLeaper',
    hardware: { cpuThreads: 16, ramGB: 32, gpuRenderer: 'Apple M4 Max', gpuVendor: 'Apple', resolution: '3024×1964', pixelRatio: 2, browser: 'Safari', os: 'macOS', deviceType: 'Desktop', userAgent: '' },
    scores: { cpu: 89, gpu: 82, ram: 88, storage: 95, network: 80, overall: 87 },
    metrics: empty,
  },
  {
    id: 'lb5', date: '2026-05-02', username: 'VoidWalker',
    hardware: { cpuThreads: 12, ramGB: 32, gpuRenderer: 'NVIDIA RTX 4070', gpuVendor: 'NVIDIA', resolution: '2560×1440', pixelRatio: 1, browser: 'Chrome', os: 'Windows 10/11', deviceType: 'Desktop', userAgent: '' },
    scores: { cpu: 78, gpu: 82, ram: 75, storage: 78, network: 76, overall: 79 },
    metrics: empty,
  },
  {
    id: 'lb6', date: '2026-05-01', username: 'CrimsonByte',
    hardware: { cpuThreads: 8, ramGB: 16, gpuRenderer: 'NVIDIA RTX 4060', gpuVendor: 'NVIDIA', resolution: '1920×1080', pixelRatio: 1, browser: 'Chrome', os: 'Windows 10/11', deviceType: 'Laptop', userAgent: '' },
    scores: { cpu: 68, gpu: 70, ram: 65, storage: 72, network: 74, overall: 70 },
    metrics: empty,
  },
  {
    id: 'lb7', date: '2026-04-30', username: 'GlitchPanda',
    hardware: { cpuThreads: 8, ramGB: 16, gpuRenderer: 'Intel Arc A770', gpuVendor: 'Intel', resolution: '1920×1080', pixelRatio: 1, browser: 'Edge', os: 'Windows 10/11', deviceType: 'Desktop', userAgent: '' },
    scores: { cpu: 62, gpu: 60, ram: 58, storage: 65, network: 70, overall: 63 },
    metrics: empty,
  },
];
