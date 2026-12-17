// Kitchen measures read as fractions ("1¼ cups"), not decimals ("1.25 cups").
const FRACTIONS = [
  [1 / 8, '⅛'],
  [1 / 4, '¼'],
  [1 / 3, '⅓'],
  [1 / 2, '½'],
  [2 / 3, '⅔'],
  [3 / 4, '¾'],
]

const UNIT_NAMES = {
  tsp: ['teaspoon', 'teaspoons'],
  tbsp: ['tablespoon', 'tablespoons'],
  cup: ['cup', 'cups'],
  oz: ['ounce', 'ounces'],
  lb: ['pound', 'pounds'],
  dash: ['dash', 'dashes'],
  package: ['package', 'packages'],
  can: ['can', 'cans'],
  loaf: ['loaf', 'loaves'],
}

export function formatQuantity(qty) {
  if (qty == null) return ''
  const whole = Math.floor(qty)
  const remainder = qty - whole
  if (remainder < 0.01) return String(whole)

  const fraction = FRACTIONS.find(([value]) => Math.abs(remainder - value) < 0.02)
  if (!fraction) return String(Math.round(qty * 100) / 100)
  return whole ? `${whole}${fraction[1]}` : fraction[1]
}

export function formatUnit(unit, qty) {
  if (!unit) return ''
  const [singular, plural] = UNIT_NAMES[unit] ?? [unit, unit]
  return qty > 1 ? plural : singular
}

export function formatMinutes(minutes) {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`
}
