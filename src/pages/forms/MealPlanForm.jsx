import React, { useMemo, useState } from 'react'
import AutosaveIndicator from '../../components/AutosaveIndicator'
import { useAutosaveForm } from '../../utils/autosave'
import { useAuth } from '../../contexts/AuthContext'
import { upsertMealPlan, logEvent, getPantry, getProfile } from '../../services/dataService'
import { RECIPES, RECIPE_META } from '../../utils/recipes'
import ProgressStepper from '../../components/ProgressStepper'
import { toast } from 'react-toastify'

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const MEALS = ['Breakfast','Lunch','Dinner']

export default function MealPlanForm(){
  const { user } = useAuth()
  const initial = Object.fromEntries(DAYS.map(d=>[d, Object.fromEntries(MEALS.map(m=>[m,'']) )]))
  const [form, setForm] = useState({ weekStart:'', caloriesTarget:2000, plan: initial })
  const { status } = useAutosaveForm(`mealplan_${user?.id}`, form, setForm)

  const profile = getProfile(user.id) || {}
  const pantry = getPantry(user.id) || {}

  const suggestions = useMemo(()=>{
    const cuisinesPref = new Set(profile.cuisines || [])
    const allergiesPref = new Set(profile.allergies || [])
    const dietPref = profile.diet || 'Balanced'

    const dietOk = (meta)=>{
      if(dietPref === 'Vegan') return meta.dietTags?.includes('Vegan')
      if(dietPref === 'Vegetarian') return meta.dietTags?.some(t=> t==='Vegetarian' || t==='Vegan')
      // Balanced/Keto/Paleo/other -> don't hard restrict here; could be extended later
      return true
    }

    const cuisineOk = (meta)=>{
      if(cuisinesPref.size === 0) return true
      return cuisinesPref.has(meta.cuisine)
    }

    const allergyOk = (meta)=>{
      const a = new Set(meta.allergens||[])
      for(const al of allergiesPref){ if(a.has(al)) return false }
      return true
    }

    const filtered = RECIPES.filter(name=>{
      const meta = RECIPE_META[name] || {}
      return dietOk(meta) && cuisineOk(meta) && allergyOk(meta)
    })

    return filtered.length ? filtered : RECIPES
  },[profile])

  const update = (d, m, val)=> setForm(prev=>({ ...prev, plan: { ...prev.plan, [d]: { ...prev.plan[d], [m]: val } } }))

  const saveToDB = ()=>{
    upsertMealPlan(user.id, form)
    logEvent(user.id, 'save_mealplan', {})
    localStorage.setItem('mp_form_meal_done','true')
    toast.success('Meal plan saved')
  }

  

  return (
    <div className="card">
      <div className="flex"><h3>Weekly Meal Plan</h3><ProgressStepper current={3} total={4} /><div className="right"><AutosaveIndicator status={status}/></div></div>
      <div className="row">
        <div className="col-4"><label>Week start date</label><input type="date" value={form.weekStart} onChange={e=>setForm({...form, weekStart:e.target.value})} /></div>
        <div className="col-4"><label>Daily calories target</label><input type="number" value={form.caloriesTarget} onChange={e=>setForm({...form, caloriesTarget:Number(e.target.value)})} /></div>
        <div className="col-4"><label>Suggested recipes</label>
          <select value="" onChange={()=>{}}>
            <option>Based on pantry & preferences</option>
            {suggestions.map(r=> <option key={r}>{r}</option>)}
          </select>
        </div>
        {DAYS.map(d=> (
          <div className="col-12" key={d}>
            <h4>{d}</h4>
            <div className="row">
              {MEALS.map(m=> (
                <div className="col-4" key={m}>
                  <label>{m}</label>
                  <select value={form.plan[d][m]} onChange={e=>update(d,m,e.target.value)}>
                    <option value="">Select recipe</option>
                    {suggestions.map(r=> <option key={r}>{r}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="col-12"><button onClick={saveToDB}>Save Meal Plan</button></div>
      </div>
    </div>
  )
}
