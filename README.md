# Borenn portfolio

Public site in Khmer and English, plus an admin at `/admin` for work, services, messages and profile.

| Part | Tool | Where |
|---|---|---|
| Frontend | Vue 3, Tailwind CSS | `src/` |
| API | Hono on Cloudflare Workers | `worker/` |
| Database | Cloudflare D1 (SQLite) | `migrations/` |
| Images | Cloudflare R2 | served from `/images/...` |

## Run it on this computer

```powershell
npm run dev
```

Open http://localhost:5180. The admin password is in `.dev.vars`, which Git ignores.
Local data and images are kept in `.wrangler/`. They are not on the internet.

On a new computer: run `npm install`, copy `.dev.vars.example` to `.dev.vars` and set a password,
run `npm run setup`, start the dev server, then run `npm run seed` in a second terminal.

## Put it online with Vercel

The same code runs on two hosts. `vercel/bindings.js` lets the worker use Turso instead of D1, and Vercel Blob instead of R2.

1. `vercel link`
2. `vercel blob create-store my-images --access private --region sin1 --yes --environment production`
3. `vercel integration add tursocloud/database` and pick the free plan
4. `vercel env add ADMIN_PASSWORD production` (use a new, long password)
5. `vercel env add SITE_URL production` (the main address, like `https://example.com`)
6. `vercel deploy --prod`. This also runs new files in `migrations/` on the live database.

The live site starts empty. To copy the content from this computer, keep the dev server on and run:

```powershell
vercel env run -e production -- node scripts/copy-to-live.mjs
```

## Put it online with Cloudflare

1. `npx wrangler login`
2. `npx wrangler d1 create borenn-portfolio`, then paste the id into `wrangler.jsonc`
3. `npx wrangler r2 bucket create borenn-portfolio-images`
4. `npx wrangler secret put ADMIN_PASSWORD` (use a new, long password)
5. `npm run db:migrate:live`
6. `npm run deploy`

The live site starts empty. Set `$env:ADMIN_PASSWORD`, then run `npm run seed -- https://your-site-address`
to add the first content, or add it by hand in `/admin`.
