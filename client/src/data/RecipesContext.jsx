import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { sectionOfRecipe } from '../sections.js'

const RecipesContext = createContext(null)

async function loadRecipes() {
  try {
    const response = await fetch('/api/recipes')
    if (!response.ok) throw new Error(`The server responded with ${response.status}`)
    const recipes = await response.json()
    // Every page links to recipes through their section tab, so a recipe whose tags match
    // no section has nowhere to live in the binder until its tag is fixed.
    return { status: 'ready', recipes: recipes.filter(sectionOfRecipe), error: null }
  } catch (error) {
    return { status: 'error', recipes: [], error }
  }
}

// Loads the recipe list once for the whole binder: tabs, contents, sections and search all share it.
export function RecipesProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', recipes: [], error: null })

  useEffect(() => {
    loadRecipes().then(setState)
  }, [])

  const reload = useCallback(() => {
    setState((current) => ({ ...current, status: 'loading' }))
    loadRecipes().then(setState)
  }, [])

  return <RecipesContext.Provider value={{ ...state, reload }}>{children}</RecipesContext.Provider>
}

// oxlint-disable-next-line react/only-export-components -- the hook belongs with its provider
export function useRecipes() {
  return useContext(RecipesContext)
}
