// Restores recipes, and the cover if the backup has one, from a file made by backup-recipes.js.
// Each recipe is replaced by slug with its saved timestamps kept. Recipes added after the backup are left alone.
import { readFile } from 'node:fs/promises'
import { connectToDatabase, disconnectFromDatabase } from '../src/db.js'
import { Cover } from '../src/models/Cover.js'
import { Recipe } from '../src/models/Recipe.js'

const file = process.argv[2]
if (!file) {
  console.error('Usage: npm run restore -- <path to recipes-backup-*.json>')
  process.exit(1)
}

const { recipes, cover } = JSON.parse(await readFile(file, 'utf8'))

await connectToDatabase()

let failed = 0
for (const { _id, ...recipe } of recipes) {
  try {
    await Recipe.findOneAndReplace({ slug: recipe.slug }, recipe, {
      upsert: true,
      runValidators: true,
      timestamps: false,
    })
  } catch (error) {
    failed++
    console.error(`Failed  ${recipe.slug}: ${error.message}`)
  }
}

if (cover) {
  await restoreCover(cover)
}

await disconnectFromDatabase()
console.log(`Restored ${recipes.length - failed} of ${recipes.length} recipes${cover ? ' and the cover' : ''} from ${file}`)
process.exitCode = failed ? 1 : 0

async function restoreCover({ photo, ...text }) {
  const restored = { ...text, photo: photo && { data: Buffer.from(photo.data, 'base64'), contentType: photo.contentType } }
  await Cover.findOneAndReplace({}, restored, { upsert: true, runValidators: true, timestamps: false })
}
