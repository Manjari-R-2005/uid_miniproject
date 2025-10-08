import React, { useState } from 'react'
import { useAutosaveForm } from '../../utils/autosave'
import AutosaveIndicator from '../../components/AutosaveIndicator'
import { useAuth } from '../../contexts/AuthContext'
import { upsertProfile, logEvent } from '../../services/dataService'
import ProgressStepper from '../../components/ProgressStepper'
import { toast } from 'react-toastify'

export default function PreferencesForm(){
  const { user } = useAuth()
  const [form, setForm] = useState({
    name:'', age:'', gender:'', height:'', weight:'', goal:'Maintain', activity:'Sedentary',
    diet:'Balanced', allergies:[], cuisines:[], mealsPerDay:3, cookTime:30, budget:2000,
    startDate:'', endDate:'', timezone:'', photo:'', notes:'', wakeTime:'', sleepTime:'',
    waterTarget:8, caffeineLimit:2, snacks:true
  })
  const { status } = useAutosaveForm(`preferences_${user?.id}`, form, setForm)

  const toggle = (key, value)=>{
    const arr = new Set(form[key]); arr.has(value)? arr.delete(value): arr.add(value)
    setForm({...form, [key]: Array.from(arr)})
  }

  const saveToDB = ()=>{
    upsertProfile(user.id, form)
    logEvent(user.id, 'save_preferences', {})
    localStorage.setItem('mp_form_preferences_done','true')
    toast.success('Preferences saved')
  }

  return (
    <div className="card">
      <div className="flex"><h3>Dietary Preferences</h3><ProgressStepper current={1} total={4} /><div className="right"><AutosaveIndicator status={status}/></div></div>
      <div className="row">
        <div className="col-6"><label>Full Name</label><input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></div>
        <div className="col-3"><label>Age</label><input type="number" value={form.age} onChange={e=>setForm({...form, age:e.target.value})} /></div>
        <div className="col-3"><label>Gender</label><select value={form.gender} onChange={e=>setForm({...form, gender:e.target.value})}><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></div>
        <div className="col-3"><label>Height (cm)</label><input type="number" value={form.height} onChange={e=>setForm({...form, height:e.target.value})} /></div>
        <div className="col-3"><label>Weight (kg)</label><input type="number" value={form.weight} onChange={e=>setForm({...form, weight:e.target.value})} /></div>
        <div className="col-3"><label>Goal</label><select value={form.goal} onChange={e=>setForm({...form, goal:e.target.value})}><option>Lose</option><option>Maintain</option><option>Gain</option></select></div>
        <div className="col-3"><label>Activity</label><select value={form.activity} onChange={e=>setForm({...form, activity:e.target.value})}><option>Sedentary</option><option>Light</option><option>Moderate</option><option>Active</option></select></div>
        <div className="col-3"><label>Diet Type</label><select value={form.diet} onChange={e=>setForm({...form, diet:e.target.value})}><option>Balanced</option><option>Vegan</option><option>Vegetarian</option><option>Keto</option><option>Paleo</option></select></div>
        <div className="col-12"><label>Allergies</label>
          <div className="flex">
            {['Peanuts','Gluten','Dairy','Eggs','Soy','Shellfish'].map(a=> (
              <label key={a} className="badge"><input type="checkbox" checked={form.allergies.includes(a)} onChange={()=>toggle('allergies',a)} /> {a}</label>
            ))}
          </div>
        </div>
        <div className="col-12"><label>Cuisine Preferences</label>
          <div className="flex">
            {['Indian','Italian','Mexican','Chinese','Mediterranean','Thai'].map(c=> (
              <label key={c} className="badge"><input type="checkbox" checked={form.cuisines.includes(c)} onChange={()=>toggle('cuisines',c)} /> {c}</label>
            ))}
          </div>
        </div>
        <div className="col-3"><label>Meals per day</label><input type="number" value={form.mealsPerDay} onChange={e=>setForm({...form, mealsPerDay:e.target.value})} /></div>
        <div className="col-3"><label>Max cook time (min)</label><input type="number" value={form.cookTime} onChange={e=>setForm({...form, cookTime:e.target.value})} /></div>
        <div className="col-3"><label>Monthly budget</label><input type="number" value={form.budget} onChange={e=>setForm({...form, budget:e.target.value})} /></div>
        <div className="col-3"><label>Timezone</label><input value={form.timezone} onChange={e=>setForm({...form, timezone:e.target.value})} /></div>
        <div className="col-3"><label>Start date</label><input type="date" value={form.startDate} onChange={e=>setForm({...form, startDate:e.target.value})} /></div>
        <div className="col-3"><label>End date</label><input type="date" value={form.endDate} onChange={e=>setForm({...form, endDate:e.target.value})} /></div>
        <div className="col-3"><label>Wake time</label><input type="time" value={form.wakeTime} onChange={e=>setForm({...form, wakeTime:e.target.value})} /></div>
        <div className="col-3"><label>Sleep time</label><input type="time" value={form.sleepTime} onChange={e=>setForm({...form, sleepTime:e.target.value})} /></div>
        <div className="col-3"><label>Water (glasses)</label><input type="number" value={form.waterTarget} onChange={e=>setForm({...form, waterTarget:e.target.value})} /></div>
        <div className="col-3"><label>Caffeine limit</label><input type="number" value={form.caffeineLimit} onChange={e=>setForm({...form, caffeineLimit:e.target.value})} /></div>
        <div className="col-3"><label>Snacks allowed</label><select value={form.snacks? 'Yes':'No'} onChange={e=>setForm({...form, snacks: e.target.value==='Yes'})}><option>Yes</option><option>No</option></select></div>
        <div className="col-12"><label>Notes</label><textarea rows="3" value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} /></div>
        <div className="col-12"><button onClick={saveToDB}>Save Profile</button></div>
      </div>
    </div>
  )
}
