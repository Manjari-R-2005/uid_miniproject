import React, { useMemo, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getMealPlan, getPantry, getProfile } from '../../services/dataService'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts'

export default function ReportWeekly(){
  const { user } = useAuth()
  const plan = getMealPlan(user.id)
  const pantry = getPantry(user.id)
  const profile = getProfile(user.id)

  const [range, setRange] = useState({ from:'', to:'' })

  // KPIs
  const kpis = useMemo(()=>{
    const mealsPlanned = plan?.plan ? Object.values(plan.plan).reduce((acc, meals)=> acc + Object.values(meals).filter(Boolean).length, 0) : 0
    const budget = Number(pantry?.budget||0)
    const mealsPerDay = Number(profile?.mealsPerDay||3)
    return { mealsPlanned, budget, mealsPerDay }
  },[plan, pantry, profile])

  // Nutrition-ish proxy by day
  const nutrition = useMemo(()=>{
    const days = Object.entries(plan?.plan || {})
    return days.map(([day, meals])=> ({ day, count: Object.values(meals).filter(Boolean).length }))
  },[plan])

  // Pantry usage proxy
  const pantryUsage = useMemo(()=>{
    const entries = pantry ? Object.entries(pantry).filter(([k])=> !['location','budget','preferredStore','staples'].includes(k)) : []
    return entries.map(([name, qty])=> ({ name, qty: Number(qty)||0 })).slice(0,8)
  },[pantry])

  return (
    <div className="card">
      <div className="flex"><h3>Weekly Summary</h3>
        <div className="right flex">
          <label>From</label><input type="date" value={range.from} onChange={e=>setRange(r=>({...r, from:e.target.value}))} />
          <label>To</label><input type="date" value={range.to} onChange={e=>setRange(r=>({...r, to:e.target.value}))} />
        </div>
      </div>
      <div className="flex" style={{gap:16, flexWrap:'wrap'}}>
        <span className="badge">Meals Planned: {kpis.mealsPlanned}</span>
        <span className="badge">Monthly Budget: ₹{kpis.budget}</span>
        <span className="badge">Meals/Day Pref: {kpis.mealsPerDay}</span>
      </div>

      <div className="row">
        <div className="col-6">
          <div className="card">
            <h4>Meals Planned by Day</h4>
            <div style={{height:280}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={nutrition}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-6">
          <div className="card">
            <h4>Top Pantry Quantities</h4>
            <div style={{height:280}}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={pantryUsage}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="qty" stroke="#22c55e" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
