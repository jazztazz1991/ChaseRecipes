// Atlas's free tier has no automatic backups, so this exports every recipe, plus the cover,
// to a dated JSON file in BACKUP_DIR. Restore with `npm run restore -- <file>`.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { connectToDatabase, disconnectFromDatabase } from '../src/db.js'
import { Cover } from '../src/models/Cover.js'
import { Recipe } from '../src/models/Recipe.js'

const { BACKUP_DIR } = process.env
if (!BACKUP_DIR) {
  console.error('BACKUP_DIR is not set. Add the folder to save backups in to server/.env.')
  process.exit(1)
}

await connectToDatabase()
const recipes = await Recipe.find().sort({ slug: 1 }).lean()
const cover = await Cover.findOne()
await disconnectFromDatabase()

// Includes the time so several backups on the same day don't overwrite each other.
const stamp = new Date().toLocaleString('sv-SE').replace(' ', '_').replaceAll(':', '-')
const file = path.join(BACKUP_DIR, `recipes-backup-${stamp}.json`)

await mkdir(BACKUP_DIR, { recursive: true })
await writeFile(
  file,
  JSON.stringify({ exportedAt: new Date(), count: recipes.length, recipes, cover: coverForBackup(cover) }, null, 2),
)

console.log(`Backed up ${recipes.length} recipes${cover ? ' and the cover' : ''} to ${file}`)

// The photo is stored as base64 so the backup stays a plain JSON file.
function coverForBackup(cover) {
  if (!cover) return null
  const { _id, photo, ...text } = cover.toObject()
  return { ...text, photo: photo?.data && { data: photo.data.toString('base64'), contentType: photo.contentType } }
}
