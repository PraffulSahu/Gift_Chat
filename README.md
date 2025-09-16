## ChatUI (Next.js)

Production-ready Next.js app for a chat UI. Includes Tailwind CSS v4, ESLint, and Vercel-friendly configuration.

### Prerequisites
- Node.js 18+ (recommended 20+)
- npm or yarn or pnpm

### Getting Started
```bash
npm install
npm run dev
```

App runs on http://localhost:3000

### Build and Start (Production)
```bash
npm run build
npm start
```

### Deploy to Vercel
1. Push this repo to GitHub.
2. In Vercel, import the repository.
3. Framework Preset: Next.js (auto-detected)
4. Build Command: `next build` (default)
5. Output Directory: `.vercel/output` (auto) or leave default
6. Environment variables: add any required `.env` keys if you use them.

### Scripts
- `dev`: Next.js dev server with Turbopack
- `build`: Production build
- `start`: Production server
- `lint`: Run ESLint

### Notes
- Project uses `next.config.mjs` as the single source of Next.js configuration.
- `.gitignore` excludes build artifacts and environment files.


