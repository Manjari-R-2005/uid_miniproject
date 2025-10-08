export function readJSON(key, fallback){
  try { const v = localStorage.getItem(key); return v? JSON.parse(v): (fallback ?? null) } catch { return fallback ?? null }
}
export function writeJSON(key, value){
  localStorage.setItem(key, JSON.stringify(value))
}
export function remove(key){ localStorage.removeItem(key) }
