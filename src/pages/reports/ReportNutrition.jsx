import React, { useMemo } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getMealPlan } from '../../services/dataService'
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

export default function ReportNutrition(){
  const { user } = useAuth()
  const plan = getMealPlan(user.id)

  const data = useMemo(()=>{
    // count occurrences of recipes as proxy to calories distribution by meal
    const counts = { Breakfast:0, Lunch:0, Dinner:0 }
    if(plan?.plan){
      Object.values(plan.plan).forEach(meals=>{
        Object.entries(meals).forEach(([meal, recipe])=>{ if(recipe) counts[meal]++ })
      })
    }
    return Object.entries(counts).map(([name, value])=>({ name, value }))
  },[plan])

  return (
    <div className="card">
      <h3>Nutrition Summary</h3>
      <p className="small">Approximate distribution of planned meals (as a proxy to calories).</p>
      <div style={{height:300}}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#22d3ee" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
