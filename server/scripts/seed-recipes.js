// Loads reviewed recipe files from the root recipes/ folder into MongoDB.
// Each recipe is replaced by slug, so re-running after a fix updates it instead of duplicating it.
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import mongoose from 'mongoose'
import { Recipe } from '../src/models/Recipe.js'

const recipesDir = path.resolve(import.meta.dirname, '../../recipes')

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is not set. Copy .env.example to .env and fill it in.')
  process.exit(1)
}

const files = (await readdir(recipesDir)).filter((file) => file.endsWith('.json'))
if (files.length === 0) {
  console.log(`No recipe files found in ${recipesDir}`)
  process.exit(0)
}

await mongoose.connect(process.env.MONGODB_URI)

let failed = 0
for (const file of files) {
  try {
    const recipe = JSON.parse(await readFile(path.join(recipesDir, file), 'utf8'))
    await Recipe.findOneAndReplace({ slug: recipe.slug }, recipe, { upsert: true, runValidators: true })
    console.log(`Seeded  ${recipe.slug}`)
  } catch (error) {
    failed++
    console.error(`Failed  ${file}: ${error.message}`)
  }
}

await mongoose.disconnect()
console.log(`\n${files.length - failed} of ${files.length} recipes seeded.`)
process.exitCode = failed ? 1 : 0
