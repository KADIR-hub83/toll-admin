# Toll Control: Super Admin Panel (Next.js + Tailwind)

Folders: `backend/` (API + database scripts) and this Next.js app.

## Run (3 terminals)
```
cd backend && docker compose up -d && cp .env.example .env && npm install && npm run migrate && npm run seed && npm run dev
npm install
cp .env.example .env.local     # NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
npm run dev                    # http://localhost:3001
```
Sign in with `superadmin` / `ChangeMe@12345`.

Pages: Overview (platform stats, date filters, merchant revenue), Merchants (create, edit, suspend, archive, reset password, full detail with booths/employees/transactions/login history), Subscriptions (plans, assign, renew, extend, suspend, live countdown, immutable history), Administrators (Super Admin only, roles + permissions).

Production: `npm run build && npm start`, or deploy to Vercel with `NEXT_PUBLIC_API_URL=https://api.example.com/api/v1`. Add this panel's origin to the backend `CORS_ORIGINS`.
