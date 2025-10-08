import React, { useMemo, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getPantry } from '../../services/dataService'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function ReportPantry(){
  const { user } = useAuth()
  const pantry = getPantry(user.id) || {}
  const [q, setQ] = useState('')

  const rows = useMemo(()=>{
    const keys = Object.keys(pantry).filter(k=> typeof pantry[k]==='number')
    let list = keys.map(k=> ({ item:k, qty: pantry[k] }))
    if(q) list = list.filter(r=> r.item.toLowerCase().includes(q.toLowerCase()))
    list.sort((a,b)=> b.qty-a.qty)
    return list
  },[pantry, q])

  const chartData = rows.slice(0,8).map(r=> ({ name:r.item, qty:r.qty }))

  return (
    <div className="card">
      <h3>Pantry Usage</h3>
      <div className="flex">
        <input placeholder="Search item" value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:220}} />
        <span className="badge">Items: {rows.length}</span>
      </div>
      <div style={{height:280, marginTop:10}}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" hide />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="qty" stroke="#22d3ee" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <table className="table">
        <thead><tr><th>Item</th><th>Quantity</th></tr></thead>
        <tbody>
          {rows.length===0? <tr><td colSpan={2}>No pantry data. Fill pantry form.</td></tr> : rows.map(r=> (
            <tr key={r.item}><td>{r.item}</td><td>{r.qty}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
