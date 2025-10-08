// Simple AI-like summary generator for missing ingredients
// Input: { plannedMeals: [{ name, ingredients:[{name, qty, unit}] }], pantry:[{name, qty}] }
// Output: { missing: { name: qty }, text: string }
export function generateGrocerySummary({ plannedMeals = [], pantry = [] } = {}){
  const have = new Map((pantry||[]).map(p => [String(p.name||'').toLowerCase(), Number(p.qty)||0]))
  const need = {}
  for(const meal of plannedMeals){
    for(const ing of (meal.ingredients||[])){
      const key = String(ing.name||'').toLowerCase()
      const qty = Number(ing.qty)||1
      const available = have.get(key) || 0
      if(available < qty){ need[key] = Math.max(need[key]||0, qty - available) }
    }
  }
  const lines = Object.entries(need).map(([n,q])=>`- ${n}: ${q}`)
  const text = lines.length ? `You are missing:\n${lines.join('\n')}` : 'You have everything needed for this week.'
  return { missing: need, text }
}
