import React, { useMemo, useState } from 'react'
import { getEvents } from '../../services/dataService'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

function formatDay(ts){ const d = new Date(ts); return d.toISOString().slice(0,10) }

export default function ReportEngagement(){
  const [typeFilter, setTypeFilter] = useState('all')
  const events = getEvents()

  const types = Array.from(new Set(events.map(e=>e.type)))

  const data = useMemo(()=>{
    const byDay = {}
    events
      .filter(e=> typeFilter==='all' ? true : e.type===typeFilter)
      .forEach(e=>{ const day = formatDay(e.ts); byDay[day]=(byDay[day]||0)+1 })
    return Object.entries(byDay).sort(([a],[b])=>a<b?-1:1).map(([name, value])=>({ name, value }))
  },[events, typeFilter])

  return (
    <div className="card">
      <h3>User Engagement</h3>
      <div className="flex">
        <label>Event Type</label>
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
          <option value="all">All</option>
          {types.map(t=> <option key={t} value={t}>{t}</option>)}
        </select>
        <span className="badge">Total Events: {events.length}</span>
      </div>
      <div style={{height:300, marginTop:10}}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Area type="monotone" dataKey="value" stroke="#22d3ee" fillOpacity={1} fill="url(#colorV)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
