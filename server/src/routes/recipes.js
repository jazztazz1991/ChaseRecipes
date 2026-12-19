import { Router } from 'express'
import { Recipe } from '../models/Recipe.js'

// Ingredient names are included so the client can search by ingredient without loading every full recipe.
const LIST_FIELDS = 'slug title from tags approved servings prepMinutes cookMinutes ingredientGroups.items.item'

export const recipesRouter = Router()

recipesRouter.get('/', async (req, res) => {
  const recipes = await Recipe.find().select(LIST_FIELDS).sort({ title: 1 }).lean()
  res.json(recipes)
})

recipesRouter.get('/:slug', async (req, res) => {
  const recipe = await Recipe.findOne({ slug: req.params.slug }).lean()
  if (!recipe) {
    return res.status(404).json({ error: 'Recipe not found' })
  }
  res.json(recipe)
})
