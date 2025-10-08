import React, { useState } from 'react'
import AutosaveIndicator from '../../components/AutosaveIndicator'
import { useAutosaveForm } from '../../utils/autosave'
import { useAuth } from '../../contexts/AuthContext'
import { upsertPantry, logEvent } from '../../services/dataService'
import ProgressStepper from '../../components/ProgressStepper'
import { toast } from 'react-toastify'

const ITEMS = [
  { key:'rice', label:'Rice (kg)' },
  { key:'wheat', label:'Wheat (kg)' },
  { key:'lentils', label:'Lentils (kg)' },
  { key:'milk', label:'Milk (L)' },
  { key:'eggs', label:'Eggs (pcs)' },
  { key:'chicken', label:'Chicken (kg)' },
  { key:'fish', label:'Fish (kg)' },
  { key:'veggies', label:'Mixed Vegetables (kg)' },
  { key:'fruits', label:'Fruits (kg)' },
  { key:'oil', label:'Cooking Oil (L)' },
  { key:'spices', label:'Spices (packs)' },
  { key:'snacks', label:'Snacks (packs)' },
]

export default function PantryForm(){
  const { user } = useAuth()
  const [form, setForm] = useState({ location:'Home', budget:0, preferredStore:'Local Market', staples:['Salt','Sugar'], ...Object.fromEntries(ITEMS.map(i=>[i.key,0])) })
  const { status } = useAutosaveForm(`pantry_${user?.id}`, form, setForm)

  const update = (key, val)=> setForm(prev=>({ ...prev, [key]: val }))

  const saveToDB = ()=>{
    upsertPantry(user.id, form)
    logEvent(user.id, 'save_pantry', {})
    localStorage.setItem('mp_form_pantry_done','true')
    toast.success('Pantry saved')
  }

  return (
    <div className="card">
      <div className="flex"><h3>Pantry Inventory</h3><ProgressStepper current={2} total={4} /><div className="right"><AutosaveIndicator status={status}/></div></div>
      <div className="row">
        <div className="col-4"><label>Location</label><input value={form.location} onChange={e=>update('location', e.target.value)} /></div>
        <div className="col-4"><label>Monthly Food Budget</label><input type="number" value={form.budget} onChange={e=>update('budget', e.target.value)} /></div>
        <div className="col-4"><label>Preferred Store</label><select value={form.preferredStore} onChange={e=>update('preferredStore', e.target.value)}><option>Local Market</option><option>Supermarket</option><option>Online</option></select></div>
        <div className="col-12"><label>Staples</label>
          <div className="flex">
            {['Salt','Sugar','Tea','Coffee','Ghee','Butter'].map(s=> (
              <label key={s} className="badge"><input type="checkbox" checked={form.staples.includes(s)} onChange={(e)=>{
                const set = new Set(form.staples); e.target.checked? set.add(s): set.delete(s); update('staples', Array.from(set))
              }} /> {s}</label>
            ))}
          </div>
        </div>
        {ITEMS.map(i=> (
          <div className="col-3" key={i.key}>
            <label>{i.label}</label>
            <input type="number" value={form[i.key]} onChange={e=>update(i.key, Number(e.target.value))} />
          </div>
        ))}
        <div className="col-12"><button onClick={saveToDB}>Save Pantry</button></div>
      </div>
    </div>
  )
}
