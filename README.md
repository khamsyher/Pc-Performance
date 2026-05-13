# PC Performance Analyzer — Frontend

A modern AI-powered computer performance benchmark suite. React 18 + TypeScript + Vite + TailwindCSS.

## Quick start

```bash
yarn install
yarn dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Available scripts

| Command | What it does |
|---|---|
| `yarn dev` | Start dev server on port 5173 with HMR |
| `yarn build` | Type-check and bundle for production into `dist/` |
| `yarn preview` | Serve the production build locally |
| `yarn lint` | Lint TypeScript and React files |

## Tech stack

- **React 18** + **TypeScript** with strict mode
- **Vite 5** as the build tool
- **TailwindCSS 3** for styling
- **Framer Motion** for animations
- **Recharts** for charts (radar, bar, area)
- **Lucide React** for icons

## Folder structure

```
src/
├── App.tsx                  # Root component with page routing
├── main.tsx                 # React mount point
├── components/              # Reusable UI primitives
│   ├── GlassCard.tsx
│   ├── NeonButton.tsx
│   ├── ScoreBadge.tsx
│   ├── CircularGauge.tsx
│   ├── ProgressBar.tsx
│   ├── AnimatedBackground.tsx
│   ├── MetricGroup.tsx
│   ├── SystemCard.tsx
│   └── Row.tsx
├── pages/                   # Top-level page components
│   ├── LandingPage.tsx      # Speedtest-style GO circle
│   ├── BenchmarkTestPage.tsx
│   ├── ResultDashboard.tsx
│   ├── ComparePage.tsx
│   ├── LeaderboardPage.tsx
│   ├── AdminPage.tsx
│   └── index.ts
├── benchmarks/              # Real performance measurement engines
│   ├── cpu.ts               # Multithreaded math kernels
│   ├── gpu.ts               # WebGL triangle stress test
│   ├── ram.ts               # Memory bandwidth + latency
│   ├── storage.ts           # localStorage I/O
│   ├── network.ts           # Ping + downlink
│   └── index.ts
├── hooks/
│   └── useBenchmark.ts      # Orchestrates the 5-stage benchmark
├── services/
│   ├── hardware.ts          # Browser hardware detection
│   ├── ai.ts                # Use case recommendations + AI summary
│   ├── api.ts               # Backend REST client
│   └── mockData.ts          # Mock leaderboard for demo
├── layouts/
│   └── AppShell.tsx         # Nav + footer wrapper
├── types/
│   └── index.ts             # Shared TypeScript types
└── styles/
    └── globals.css          # Tailwind directives + base styles
```

## How the benchmark engine works

| Component | What it measures | How |
|---|---|---|
| **CPU** | Single-core + multi-core throughput | `Math.sqrt/sin/cos` loop for single-core; `Promise.all` across hardware threads for multi-core |
| **GPU** | Frame rate, triangles/sec, shader perf | WebGL program with 30,000 triangles rendered for 2 seconds |
| **RAM** | Allocation, copy bandwidth, latency | 16MB `Float32Array` fill, 3× set, 1M random-index reads |
| **Storage** | Read/write MB/s, IOPS | 30 × 50KB blobs in `localStorage` |
| **Network** | Ping, downstream Mbps | `navigator.connection.downlink` + timed fetch |

Scores are normalized to a 0–100 scale calibrated against typical mid-range hardware. The overall score is a weighted average: CPU 30%, GPU 30%, RAM 15%, Storage 15%, Network 10%.

## Connecting to the backend

The frontend works standalone with mock data, but to enable user accounts, leaderboard submissions, and benchmark history:

```bash
cp .env.example .env
# Edit .env to point VITE_API_URL at your backend
```

The API client lives in `src/services/api.ts` and expects these endpoints:
- `POST /auth/login`, `POST /auth/register`
- `POST /benchmarks`, `GET /benchmarks/:id`, `GET /benchmarks`
- `GET /leaderboard?type=desktop&limit=50`

## Path aliases

`@/` resolves to `src/` — defined in both `vite.config.ts` and `tsconfig.app.json`. Use `import GlassCard from '@/components/GlassCard'` from anywhere in the project.

## Adding a new page

1. Create `src/pages/MyPage.tsx`
2. Export it from `src/pages/index.ts`
3. Add `'mypage'` to the `Page` union in `src/types/index.ts`
4. Add a nav entry in `src/layouts/AppShell.tsx`
5. Add a `{page === 'mypage' && <MyPage />}` branch in `src/App.tsx`

## License

MIT
