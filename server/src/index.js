import mongoose from 'mongoose'
import { createApp } from './app.js'

const { MONGODB_URI, PORT = 3000 } = process.env

if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set. Copy .env.example to .env and fill it in.')
  process.exit(1)
}

await mongoose.connect(MONGODB_URI)

createApp().listen(PORT, () => {
  console.log(`API listening on port ${PORT}`)
})
