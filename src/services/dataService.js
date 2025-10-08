import { readJSON, writeJSON } from '../utils/storage'

const DB_KEY = 'mp_db'

function readDB(){ return readJSON(DB_KEY, { profiles:{}, pantry:{}, mealPlans:{}, orders:{}, events:[] }) }
function writeDB(db){ writeJSON(DB_KEY, db) }

export function upsertProfile(userId, data){ const db = readDB(); db.profiles[userId]=data; writeDB(db) }
export function getProfile(userId){ const db = readDB(); return db.profiles[userId] || null }

export function upsertPantry(userId, data){ const db = readDB(); db.pantry[userId]=data; writeDB(db) }
export function getPantry(userId){ const db = readDB(); return db.pantry[userId] || null }

export function upsertMealPlan(userId, data){ const db = readDB(); db.mealPlans[userId]=data; writeDB(db) }
export function getMealPlan(userId){ const db = readDB(); return db.mealPlans[userId] || null }

export function upsertOrder(userId, data){ const db = readDB(); db.orders[userId]=data; writeDB(db) }
export function getOrder(userId){ const db = readDB(); return db.orders[userId] || null }

export function logEvent(userId, type, payload){ const db = readDB(); db.events.push({ ts: Date.now(), userId, type, ...payload }); writeDB(db) }
export function getEvents(){ const db = readDB(); return db.events }
export function getAll(){ return readDB() }
