# Pickleball Scheduler

A mobile-first web app to schedule and join pickleball games. No auth required.

---

## Stack

- **Frontend** — React + Vite, Axios
- **Backend** — Node.js, Express, pg
- **Database** — PostgreSQL

---

## Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL running locally

### 1. Clone & install

```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 2. Configure environment

```bash
# server/.env
PORT=5000
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/pickleball_scheduler
NODE_ENV=development

# client/.env
VITE_API_URL=http://localhost:5000
```

### 3. Create database & run migration

```bash
createdb pickleball_scheduler
cd server
node config/migrate.js
```

### 4. Start servers

```bash
# Terminal 1 — API
cd server
npm run dev

# Terminal 2 — Client
cd client
npm run dev
```

App runs at `http://localhost:3000`

---

## Deployment

## Backend - Render

1. Push `server/` to a GitHub repo (or use a monorepo)
2. Create a new Web Service on [render.com](https://render.com)
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
3. Add environment variables in Render dashboard:
   ```
   DATABASE_URL=<your_render_postgres_url>
   NODE_ENV=production
   CLIENT_URL=https://your-app.vercel.app
   PORT=5000
   ```
4. Create a **PostgreSQL** database on Render, copy the Internal Database URL to `DATABASE_URL`
5. After first deploy, run the migration via Render's shell:
   ```bash
   node config/migrate.js
   ```

## Backend - Railway (alternative)

1. Install Railway CLI: `npm i -g @railway/cli`
2. `railway login && railway init`
3. Add a PostgreSQL plugin from the Railway dashboard
4. Set env vars:
   ```
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   NODE_ENV=production
   CLIENT_URL=https://your-app.vercel.app
   ```
5. `railway up`
6. Run migration: `railway run node config/migrate.js`

---

## Frontend - Vercel

1. Push `client/` to GitHub
2. Import repo on [vercel.com](https://vercel.com)
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add environment variable:
   ```
   VITE_API_URL=https://your-api.onrender.com
   ```
4. Deploy — Vercel handles the rest on every push to main.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/games` | List upcoming games |
| POST | `/api/games` | Create a game |
| POST | `/api/games/:id/join` | Join a game |

### POST `/api/games` body

```json
{
  "location": "Riverside Park Court 3",
  "game_date": "2025-08-15",
  "game_time": "09:00",
  "max_players": 4
}
```

### Error codes

| Status | Meaning |
|--------|---------|
| 400 | Missing/invalid fields |
| 404 | Game not found |
| 409 | Game is full |
| 500 | Server error |
