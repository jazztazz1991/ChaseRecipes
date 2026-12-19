import mongoose from 'mongoose'

// A fixed unit list keeps quantities comparable, which servings scaling and
// shopping-list merging depend on. A null unit means a plain count ("2 tomatoes").
export const UNITS = ['tsp', 'tbsp', 'cup', 'oz', 'lb', 'dash', 'package', 'can', 'loaf']

// Ingredient items have their own `id` field, so Mongoose's automatic `_id`/`id` are turned off.
const subdocOptions = { _id: false, id: false }

const ingredientSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    qty: { type: Number, default: null },
    unit: { type: String, enum: UNITS, default: null },
    item: { type: String, required: true, trim: true },
    note: { type: String, trim: true },
    // "Serve with" extras the directions mention but the card didn't list.
    optional: { type: Boolean, default: false },
  },
  subdocOptions,
)

// Per serving, as printed on the binder cards. Stored for later use; not shown on the site yet.
const nutritionSchema = new mongoose.Schema(
  {
    calories: Number,
    saturatedFatG: Number,
    totalFatG: Number,
    proteinG: Number,
    carbohydratesG: Number,
    cholesterolMg: Number,
    sodiumMg: Number,
    fiberG: Number,
    ironMg: Number,
    vitaminAIu: Number,
    vitaminCMg: Number,
    alcoholG: Number,
  },
  subdocOptions,
)

const ingredientGroupSchema = new mongoose.Schema(
  {
    name: { type: String, default: null, trim: true },
    items: { type: [ingredientSchema], required: true },
  },
  subdocOptions,
)

const stepSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    uses: { type: [String], default: [] },
  },
  subdocOptions,
)

const recipeSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    from: { type: String, default: null, trim: true },
    sourceUrl: { type: String, default: null },
    servings: { type: Number, default: null },
    prepMinutes: { type: Number, default: null },
    cookMinutes: { type: Number, default: null },
    tags: { type: [String], default: [] },
    ingredientGroups: { type: [ingredientGroupSchema], default: [] },
    steps: { type: [stepSchema], default: [] },
    notes: { type: String, default: null },
    // Kept apart from the printed notes so the site can show it in handwriting, as on the card.
    handwrittenNotes: { type: String, default: null, trim: true },
    // Grandma's own favorites, from her praise on the cards. Shown as an "approved" stamp.
    approved: { type: Boolean, default: false },
    nutrition: { type: nutritionSchema, default: null },
  },
  { timestamps: true, versionKey: false },
)

export const Recipe = mongoose.model('Recipe', recipeSchema)
