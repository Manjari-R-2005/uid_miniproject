// Centralized recipe catalog and ingredient breakdowns
// Each ingredient has: name, qty (number), unit (string)

export const RECIPES = [
  'Oats','Poha','Idli','Upma','Paratha','Dal Rice',
  'Grilled Chicken','Paneer Tikka','Salad','Pasta','Stir Fry','Soup'
]

export const RECIPE_INGREDIENTS = {
  'Oats': [
    { name: 'Rolled oats', qty: 1, unit: 'cup' },
    { name: 'Milk', qty: 1, unit: 'cup' },
    { name: 'Honey', qty: 1, unit: 'tbsp' },
    { name: 'Banana', qty: 1, unit: 'pc' }
  ],
  'Poha': [
    { name: 'Poha (flattened rice)', qty: 2, unit: 'cup' },
    { name: 'Onion', qty: 1, unit: 'pc' },
    { name: 'Green peas', qty: 0.5, unit: 'cup' },
    { name: 'Peanuts', qty: 2, unit: 'tbsp' },
    { name: 'Mustard seeds', qty: 0.5, unit: 'tsp' }
  ],
  'Idli': [
    { name: 'Idli batter', qty: 2, unit: 'cup' },
    { name: 'Oil', qty: 1, unit: 'tsp' }
  ],
  'Upma': [
    { name: 'Rava/Semolina', qty: 1, unit: 'cup' },
    { name: 'Onion', qty: 0.5, unit: 'pc' },
    { name: 'Mustard seeds', qty: 0.5, unit: 'tsp' },
    { name: 'Green chili', qty: 1, unit: 'pc' }
  ],
  'Paratha': [
    { name: 'Wheat flour', qty: 1, unit: 'cup' },
    { name: 'Potato (mashed)', qty: 1, unit: 'pc' },
    { name: 'Ghee/Oil', qty: 1, unit: 'tbsp' }
  ],
  'Dal Rice': [
    { name: 'Rice', qty: 1, unit: 'cup' },
    { name: 'Lentils (dal)', qty: 0.5, unit: 'cup' },
    { name: 'Turmeric', qty: 0.25, unit: 'tsp' },
    { name: 'Salt', qty: 0.5, unit: 'tsp' }
  ],
  'Grilled Chicken': [
    { name: 'Chicken breast', qty: 200, unit: 'g' },
    { name: 'Olive oil', qty: 1, unit: 'tbsp' },
    { name: 'Garlic', qty: 2, unit: 'clove' }
  ],
  'Paneer Tikka': [
    { name: 'Paneer', qty: 200, unit: 'g' },
    { name: 'Yogurt', qty: 0.5, unit: 'cup' },
    { name: 'Tikka masala', qty: 1, unit: 'tbsp' }
  ],
  'Salad': [
    { name: 'Lettuce', qty: 2, unit: 'cup' },
    { name: 'Tomato', qty: 1, unit: 'pc' },
    { name: 'Cucumber', qty: 0.5, unit: 'pc' },
    { name: 'Olive oil', qty: 1, unit: 'tbsp' }
  ],
  'Pasta': [
    { name: 'Pasta', qty: 100, unit: 'g' },
    { name: 'Tomato sauce', qty: 0.75, unit: 'cup' },
    { name: 'Garlic', qty: 1, unit: 'clove' }
  ],
  'Stir Fry': [
    { name: 'Mixed veggies', qty: 2, unit: 'cup' },
    { name: 'Soy sauce', qty: 1, unit: 'tbsp' },
    { name: 'Tofu/Chicken', qty: 150, unit: 'g' }
  ],
  'Soup': [
    { name: 'Vegetable stock', qty: 2, unit: 'cup' },
    { name: 'Mixed veggies', qty: 1, unit: 'cup' },
    { name: 'Salt', qty: 0.25, unit: 'tsp' }
  ]
}

// Metadata for filtering by cuisine, diet, and allergies
// cuisines: Indian, Italian, Mexican, Chinese, Mediterranean, Thai
// dietTags: Vegan, Vegetarian, Pescatarian, Omnivore
// allergens: Peanuts, Gluten, Dairy, Eggs, Soy, Shellfish
export const RECIPE_META = {
  'Oats': { cuisine: 'Mediterranean', dietTags:['Vegetarian'], allergens:['Dairy'] },
  'Poha': { cuisine: 'Indian', dietTags:['Vegetarian'], allergens:['Peanuts'] },
  'Idli': { cuisine: 'Indian', dietTags:['Vegetarian'], allergens:['Gluten'] },
  'Upma': { cuisine: 'Indian', dietTags:['Vegetarian'], allergens:[] },
  'Paratha': { cuisine: 'Indian', dietTags:['Vegetarian'], allergens:['Gluten','Dairy'] },
  'Dal Rice': { cuisine: 'Indian', dietTags:['Vegan'], allergens:[] },
  'Grilled Chicken': { cuisine: 'Mediterranean', dietTags:['Omnivore'], allergens:[] },
  'Paneer Tikka': { cuisine: 'Indian', dietTags:['Vegetarian'], allergens:['Dairy'] },
  'Salad': { cuisine: 'Mediterranean', dietTags:['Vegan'], allergens:[] },
  'Pasta': { cuisine: 'Italian', dietTags:['Vegetarian'], allergens:['Gluten','Dairy'] },
  'Stir Fry': { cuisine: 'Chinese', dietTags:['Vegan'], allergens:['Soy'] },
  'Soup': { cuisine: 'Mediterranean', dietTags:['Vegan'], allergens:[] },
}

export function getIngredientsForRecipe(name){
  return RECIPE_INGREDIENTS[name] || []
}
