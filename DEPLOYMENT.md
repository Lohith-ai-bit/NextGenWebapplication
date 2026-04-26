# NextGen WebApplication - Unified Deployment

This is a full-stack application with Express backend and React frontend merged into a single deployable unit.

## Architecture

- **Backend**: Express.js server (Node.js)
- **Frontend**: React + Vite (compiled to static files)
- **Deployment**: Single Express server serves both API and static frontend

## Project Structure

```
root/
├── backend/
│   ├── src/
│   │   ├── index.js           (Main Express server - serves frontend + API)
│   │   ├── routes/            (API routes)
│   │   ├── db/                (Database logic)
│   │   └── middleware/        (Auth & middleware)
│   └── package.json
├── frontend/
│   ├── src/                   (React components & pages)
│   ├── dist/                  (Built files - served by Express)
│   └── package.json
├── vercel.json               (Vercel deployment config)
└── package.json              (Root build scripts)
```

## Local Development

### Option 1: Run unified (Production-like)
```bash
npm install
npm run build
npm start
# Visit http://localhost:5000
```

### Option 2: Run frontend in dev mode (with proxy)
```bash
# Terminal 1: Start backend
npm start --prefix backend

# Terminal 2: Start frontend dev server
npm run dev --prefix frontend
# Visit http://localhost:5173 (proxies /api to :5000)
```

## Deployment to Vercel

1. **Push to GitHub** (already set up)
2. **Connect to Vercel**: https://vercel.com/new
3. **Vercel automatically**:
   - Installs dependencies
   - Builds frontend (`npm run build` in frontend/)
   - Deploys Express server
   - Serves frontend from Express

## Environment Variables

Add to Vercel Project Settings:
```
NODE_ENV=production
PORT=3000
```

## Build Process

The build process:
1. `npm install` - Installs all dependencies
2. `npm run build` - Builds frontend to `frontend/dist/`
3. Express server starts and serves:
   - API routes from `/api/*`
   - Static files from `/frontend/dist/*`
   - SPA fallback for client-side routing

## API Endpoints

All API endpoints are available at:
```
https://your-domain.vercel.app/api/auth
https://your-domain.vercel.app/api/dashboard
https://your-domain.vercel.app/api/incidents
https://your-domain.vercel.app/api/resources
https://your-domain.vercel.app/api/users
https://your-domain.vercel.app/api/security
https://your-domain.vercel.app/api/health
```

## Frontend Assets

Static frontend files (CSS, JS, images) are served from:
```
https://your-domain.vercel.app/
https://your-domain.vercel.app/assets/*
```
