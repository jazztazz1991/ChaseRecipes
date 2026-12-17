import mongoose from 'mongoose'

export async function connectToDatabase() {
  const { MONGODB_URI } = process.env
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is not set. Copy .env.example to .env and fill it in.')
    process.exit(1)
  }
  await mongoose.connect(MONGODB_URI)
}

export function disconnectFromDatabase() {
  return mongoose.disconnect()
}
