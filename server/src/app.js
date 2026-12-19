import { existsSync } from 'node:fs'
import path from 'node:path'
import express from 'express'
import { coverRouter } from './routes/cover.js'
import { recipesRouter } from './routes/recipes.js'

// In production the API also serves the built React app, so the whole site is one Render
// service with one cold start. In development Vite serves the client instead.
const clientDist = path.resolve(import.meta.dirname, '../../client/dist')

export function createApp() {
  const app = express()

  app.use(express.json())

  // Render's health check pings this, and it lets the client detect a cold start.
  app.get('/api/health', (req, res) => {
    res.json({ ok: true })
  })

  app.use('/api/recipes', recipesRouter)
  app.use('/api/cover', coverRouter)

  if (existsSync(clientDist)) {
    serveClient(app)
  }

  return app
}

function serveClient(app) {
  app.use(express.static(clientDist))

  // Deep links like /s/desserts/... are React routes, so they all get the app's index.html.
  app.get('/{*path}', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}
