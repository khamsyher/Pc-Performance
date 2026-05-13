import type { BenchmarkRun } from '@/types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

/**
 * Thin fetch wrapper with auth-token forwarding.
 * Returns parsed JSON or throws with the server's error message.
 */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('auth_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string> | undefined),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || `${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: { id: string; email: string; username: string; role: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (email: string, username: string, password: string) =>
    request<{ token: string; user: { id: string; email: string; username: string; role: string } }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, username, password }),
    }),

  // Benchmarks
  submitBenchmark: (run: Omit<BenchmarkRun, 'id' | 'date'>) =>
    request<BenchmarkRun>('/benchmarks', { method: 'POST', body: JSON.stringify(run) }),
  getBenchmark: (id: string) => request<BenchmarkRun>(`/benchmarks/${id}`),
  getMyBenchmarks: () => request<BenchmarkRun[]>('/benchmarks'),

  // Leaderboard
  getLeaderboard: (type: 'all' | 'desktop' | 'laptop' = 'all', limit = 50) =>
    request<BenchmarkRun[]>(`/leaderboard?type=${type}&limit=${limit}`),
};
