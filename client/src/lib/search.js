function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '')
    .toLowerCase()
}

function searchableText(recipe) {
  const ingredients = recipe.ingredientGroups.flatMap((group) => group.items.map((item) => item.item))
  return normalize([recipe.title, recipe.from ?? '', ...ingredients].join(' '))
}

// Every word typed must appear somewhere in the title, credit or ingredients,
// so "cream cheese olives" narrows results instead of widening them.
export function searchRecipes(recipes, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  return recipes.filter((recipe) => {
    const text = searchableText(recipe)
    return words.every((word) => text.includes(word))
  })
}
