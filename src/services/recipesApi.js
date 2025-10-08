// Mock recipe suggestion API based on pantry items
// Usage: suggestRecipes(pantryArray)
// pantryArray: [{ name: 'rice', qty: 1 }, ...]

export function suggestRecipes(pantry = []){
  const have = new Set((pantry||[]).map(p => (p.name||'').toLowerCase()))
  const all = [
    { title:'Veggie Pasta', needs:['pasta','tomato','garlic'] },
    { title:'Chicken Stir Fry', needs:['chicken','soy sauce','rice'] },
    { title:'Omelette', needs:['egg','cheese','milk'] },
    { title:'Tomato Soup', needs:['tomato','onion','garlic'] },
    { title:'Fried Rice', needs:['rice','egg','soy sauce'] },
  ]
  const scored = all.map(r => ({
    ...r,
    match: r.needs.filter(n => have.has(n)).length,
  }))
  // return items that have at least one ingredient in pantry, sorted by match desc
  return scored.filter(r => r.match>0).sort((a,b)=> b.match - a.match)
}
