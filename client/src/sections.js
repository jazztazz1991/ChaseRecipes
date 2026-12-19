// Binder sections in tab order. `tag` is the recipe tag that puts a recipe in the section.
// Colors match the real plastic dividers, which repeat (two yellow, two orange).
export const SECTIONS = [
  { id: 'appetizers', tag: 'appetizer', name: 'Appetizers', color: '#f2c94c' },
  { id: 'veggies-and-salads', tag: 'veggie-salad', name: 'Veggies & Salads', color: '#f2994a' },
  { id: 'rice-and-potatoes', tag: 'rice-potato', name: 'Rice & Potatoes', color: '#f2c94c' },
  { id: 'casseroles', tag: 'casserole', name: 'Casseroles', color: '#f2994a' },
  { id: 'entrees', tag: 'entree', name: 'Entrees', color: '#f4f1ea' },
  { id: 'desserts', tag: 'dessert', name: 'Desserts', color: '#5b8fd9' },
  { id: 'miscellaneous', tag: 'misc', name: 'Miscellaneous', color: '#d9534f' },
]

export function findSection(id) {
  return SECTIONS.find((section) => section.id === id)
}

export function sectionOfRecipe(recipe) {
  return SECTIONS.find((section) => recipe.tags.includes(section.tag))
}

export function recipesInSection(recipes, section) {
  return recipes.filter((recipe) => recipe.tags.includes(section.tag))
}

export function recipePath(recipe) {
  return `/s/${sectionOfRecipe(recipe).id}/${recipe.slug}`
}
