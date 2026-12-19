// Loads the binder cover from the gitignored scans/cover/ folder into MongoDB: the words
// from cover.json and the photo from photo.jpg. Re-running replaces the current cover.
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { connectToDatabase, disconnectFromDatabase } from '../src/db.js'
import { Cover } from '../src/models/Cover.js'

const coverDir = path.resolve(import.meta.dirname, '../../scans/cover')

const text = JSON.parse(await readFile(path.join(coverDir, 'cover.json'), 'utf8'))
const photo = { data: await readFile(path.join(coverDir, 'photo.jpg')), contentType: 'image/jpeg' }

await connectToDatabase()
await Cover.findOneAndReplace({}, { ...text, photo }, { upsert: true, runValidators: true })
await disconnectFromDatabase()

console.log(`Cover set: "${text.title}" with a ${Math.round(photo.data.length / 1024)} KB photo`)
