# Production Launch Steps

This project is Arabic-first. Keep all files UTF-8 and verify Arabic UI text after every production change.

## 1. Secrets

- Do not commit `.env`, certificates, private keys, SQL dumps, or local repair scripts.
- Rotate any secrets that were previously committed or shared:
  - Database user/password
  - Owner/system account passwords
  - `SECRET_COINS_KEY`
  - LiveKit keys and tokens
  - YouTube API key
- Set production values through the server environment or a private `.env` file on the server only.

## 2. Required Environment

Use `.env.example` as the template, then set real production values:

- `NODE_ENV=production`
- `PORT=3002`
- `ALLOWED_ORIGINS=https://your-domain.com,https://www.your-domain.com`
- `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`
- `SECRET_COINS_KEY`
- `SOCKET_REDIS_ENABLED=1` and `REDIS_URL=redis://127.0.0.1:6379` when Redis is installed and running
- `AUTO_DB_BACKUP_ENABLED=0` unless a separate backup path and permission policy is ready

## 3. Database

- Create the production database manually or restore a clean production dump.
- Do not restore test users, test ledgers, or old local tokens into production.
- Run `/readyz` after deployment. It must return `ok: true` before opening traffic.

## 4. Process Manager

- Use PM2 with `ecosystem.config.js`.
- Confirm the process is running with one primary instance first.
- Confirm logs do not expose passwords, tokens, or raw secret values.

## 5. Reverse Proxy

- Put the Node process behind Nginx or Apache with HTTPS.
- Forward WebSocket upgrade headers to port `3002`.
- Keep `trust proxy` enabled only behind the trusted proxy.

## 6. Manual Smoke Test

- `/healthz`
- `/readyz`
- Home page render
- Login
- Room join and chat send
- Private message
- Image upload
- Admin panel access
- Wallet topup request
- Agent topup panel
- Gift send and ledger entries
- Arabic text display on desktop and mobile

## 7. Known Local Blockers Seen During This Pass

- Local `.env` database credentials were rejected by MySQL.
- Redis was not running on `127.0.0.1:6379`.
- The server syntax check passes with Node `v20.19.0`.
