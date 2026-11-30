import { createApp } from './app.js'
import { connectToDatabase } from './db.js'

const { PORT = 3000 } = process.env

await connectToDatabase()

createApp().listen(PORT, () => {
  console.log(`API listening on port ${PORT}`)
})
