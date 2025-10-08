import React, { useMemo, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getMealPlan } from '../../services/dataService'

const COST = {
  Oats: 30,
  Poha: 25,
  Idli: 20,
  Upma: 20,
  Paratha: 25,
  'Dal Rice': 40,
  'Grilled Chicken': 120,
  'Paneer Tikka': 100,
  Salad: 50,
  Pasta: 60,
  'Stir Fry': 70,
  Soup: 40,
}

export default function ReportBudget(){
  const { user } = useAuth()
  const plan = getMealPlan(user.id)
  const [q, setQ] = useState('')
  const [minCount, setMinCount] = useState(0)
  const [sortBy, setSortBy] = useState('cost')

  const rows = useMemo(()=>{
    const counts = {}
    if(plan?.plan){
      Object.values(plan.plan).forEach(day=>{
        Object.values(day).forEach(r=>{ if(r){ counts[r]=(counts[r]||0)+1 } })
      })
    }
    let list = Object.entries(counts).map(([recipe, count])=>({ recipe, count, unitCost: COST[recipe]||50, cost: (COST[recipe]||50)*count }))
    if(q) list = list.filter(r=> r.recipe.toLowerCase().includes(q.toLowerCase()))
    if(minCount>0) list = list.filter(r=> r.count>=minCount)
    list.sort((a,b)=> sortBy==='cost'? b.cost-a.cost : b.count-a.count)
    const total = list.reduce((s,r)=> s+r.cost, 0)
    return { list, total }
  },[plan, q, minCount, sortBy])

  return (
    <div className="card">
      <h3>Budget Report</h3>
      <div className="flex">
        <input placeholder="Search recipe" value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:220}} />
        <label>Min count</label>
        <input type="number" value={minCount} onChange={e=>setMinCount(Number(e.target.value))} style={{maxWidth:120}} />
        <label>Sort by</label>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          <option value="cost">Total Cost</option>
          <option value="count">Count</option>
        </select>
        <button className="btn-muted" onClick={()=>window.print()}>Print</button>
      </div>
      <table className="table">
        <thead><tr><th>Recipe</th><th>Count</th><th>Unit Cost</th><th>Total Cost</th></tr></thead>
        <tbody>
          {rows.list.length===0? <tr><td colSpan={4}>No data. Create a meal plan.</td></tr> : rows.list.map(r=> (
            <tr key={r.recipe}><td>{r.recipe}</td><td>{r.count}</td><td>₹{r.unitCost}</td><td>₹{r.cost}</td></tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan={3} style={{textAlign:'right'}}>Total</td><td>₹{rows.total}</td></tr>
        </tfoot>
      </table>
    </div>
  )
}
