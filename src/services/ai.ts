import type { BenchmarkScores, HardwareInfo, UseCaseRecommendation } from '@/types';

/**
 * Maps benchmark scores to 12 common workloads with a 0–100 rating each.
 * Weights are calibrated against typical hardware requirements for each use case.
 */
export const recommendUseCases = (scores: BenchmarkScores): UseCaseRecommendation[] => {
  const { cpu, gpu, ram, storage, network } = scores;
  return [
    { name: 'Office Work', suitable: cpu > 30 && ram > 25, rating: Math.round(cpu * 0.4 + ram * 0.4 + storage * 0.2), icon: '💼' },
    { name: 'Web Development', suitable: cpu > 45 && ram > 40, rating: Math.round(cpu * 0.5 + ram * 0.3 + storage * 0.2), icon: '💻' },
    { name: 'Casual Gaming', suitable: gpu > 35 && cpu > 35, rating: Math.round(gpu * 0.6 + cpu * 0.3 + ram * 0.1), icon: '🎮' },
    { name: 'Competitive Gaming', suitable: gpu > 60 && cpu > 55, rating: Math.round(gpu * 0.5 + cpu * 0.35 + network * 0.15), icon: '🏆' },
    { name: '4K Gaming', suitable: gpu > 80 && cpu > 65, rating: Math.round(gpu * 0.7 + cpu * 0.2 + ram * 0.1), icon: '🎯' },
    { name: 'Video Editing 1080p', suitable: cpu > 55 && ram > 50 && storage > 40, rating: Math.round(cpu * 0.4 + ram * 0.3 + storage * 0.2 + gpu * 0.1), icon: '🎬' },
    { name: '4K Video Editing', suitable: cpu > 75 && ram > 70 && gpu > 60, rating: Math.round(cpu * 0.35 + ram * 0.25 + gpu * 0.25 + storage * 0.15), icon: '🎥' },
    { name: '3D Rendering', suitable: cpu > 70 && gpu > 70 && ram > 60, rating: Math.round(cpu * 0.4 + gpu * 0.4 + ram * 0.2), icon: '🧊' },
    { name: 'Live Streaming', suitable: cpu > 60 && network > 50, rating: Math.round(cpu * 0.5 + network * 0.3 + gpu * 0.2), icon: '📡' },
    { name: 'AI / ML Development', suitable: gpu > 70 && ram > 65, rating: Math.round(gpu * 0.5 + ram * 0.3 + cpu * 0.2), icon: '🧠' },
    { name: 'Unreal Engine Dev', suitable: cpu > 70 && gpu > 75 && ram > 65, rating: Math.round(gpu * 0.4 + cpu * 0.35 + ram * 0.25), icon: '🎮' },
    { name: 'Music Production', suitable: cpu > 50 && ram > 45 && storage > 40, rating: Math.round(cpu * 0.45 + ram * 0.3 + storage * 0.25), icon: '🎵' },
  ];
};

/**
 * Generates a plain-language summary of the system's strengths and weaknesses.
 */
export const generateAiSummary = (scores: BenchmarkScores, hw: HardwareInfo): string => {
  const { cpu, gpu, ram, storage, overall } = scores;
  const parts: string[] = [];

  if (overall >= 80) parts.push(`This is a high-end ${hw.deviceType.toLowerCase()} system with excellent overall performance.`);
  else if (overall >= 60) parts.push(`This is a solid mid-to-high tier ${hw.deviceType.toLowerCase()} with strong performance.`);
  else if (overall >= 40) parts.push(`This is a balanced mainstream system suitable for everyday computing.`);
  else parts.push(`This is an entry-level system with modest performance characteristics.`);

  const strongest = Math.max(cpu, gpu, ram, storage);
  const weakest = Math.min(cpu, gpu, ram, storage);

  if (cpu === strongest) parts.push(`The CPU is the strongest component, ideal for compute-heavy workloads.`);
  else if (gpu === strongest) parts.push(`The GPU is exceptional, optimized for gaming and graphics work.`);
  else if (ram === strongest) parts.push(`Memory bandwidth is the standout, great for multitasking.`);

  if (gpu < 40 && cpu > 60) parts.push(`The GPU is the primary bottleneck — graphics-heavy tasks will be limited.`);
  else if (cpu < 40 && gpu > 60) parts.push(`The CPU may bottleneck the GPU in modern titles.`);

  if (gpu > 70 && cpu > 65) parts.push(`Optimized for gaming and content creation workflows.`);
  if (cpu > 70 && ram > 65) parts.push(`Excellent for development, virtualization, and AI workloads.`);

  if (weakest < 30) parts.push(`Consider upgrading the weakest component for better balance.`);

  return parts.join(' ');
};
