import express from 'express'
import { recipesRouter } from './routes/recipes.js'

export function createApp() {
  const app = express()

  app.use(express.json())

  // Render's health check pings this, and it lets the client detect a cold start.
  app.get('/api/health', (req, res) => {
    res.json({ ok: true })
  })

  app.use('/api/recipes', recipesRouter)

  return app
}
