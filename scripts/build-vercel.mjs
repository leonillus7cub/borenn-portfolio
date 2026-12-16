// Builds the site in the folder layout Vercel expects: static files, plus one function for everything else.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { build as bundle } from 'esbuild'
import { build as buildSite } from 'vite'

const OUT = '.vercel/output'
const FUNCTION = `${OUT}/functions/server.func`

process.env.HOST_TARGET = 'vercel'
await buildSite({ build: { outDir: 'dist/vercel', emptyOutDir: true } })

rmSync(OUT, { recursive: true, force: true })
mkdirSync(FUNCTION, { recursive: true })
const shell = readFileSync('dist/vercel/index.html', 'utf8')
cpSync('dist/vercel', `${OUT}/static`, { recursive: true })
rmSync(`${OUT}/static/index.html`) // the function sends the home page, with its preview tags

await bundle({
  entryPoints: ['vercel/server.js'],
  outfile: `${FUNCTION}/index.mjs`,
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  // Some packages still call require(), which an .mjs file does not have.
  banner: { js: "import { createRequire as makeRequire } from 'node:module'; const require = makeRequire(import.meta.url);" },
  plugins: [{
    name: 'app-shell',
    setup(b) {
      b.onResolve({ filter: /^app-shell$/ }, () => ({ path: 'app-shell', namespace: 'shell' }))
      b.onLoad({ filter: /.*/, namespace: 'shell' }, () => ({ contents: shell, loader: 'text' }))
    },
  }],
})

const json = (path, data) => writeFileSync(path, JSON.stringify(data, null, 2))
json(`${FUNCTION}/.vc-config.json`, {
  runtime: 'nodejs24.x',
  handler: 'index.mjs',
  launcherType: 'Nodejs',
  shouldAddHelpers: false,
  supportsResponseStreaming: true,
  regions: ['sin1'], // Singapore, the closest to Cambodia
  maxDuration: 30,
})
json(`${OUT}/config.json`, {
  version: 3,
  routes: [
    { src: '/assets/(.*)', headers: { 'cache-control': 'public, max-age=31536000, immutable' }, continue: true },
    { handle: 'filesystem' },
    { src: '/(.*)', dest: '/server' },
  ],
})

// Keep the live database up to date with the code that is about to go live.
if (process.env.VERCEL_ENV === 'production') await import('./migrate-live.mjs')
