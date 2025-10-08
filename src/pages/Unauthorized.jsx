import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Unauthorized(){
  const loc = useLocation()
  return (
    <div className="card">
      <h3>Not authorized</h3>
      <p>You tried to open <code>{loc.pathname}</code>, but your account does not have permission.</p>
      <ul>
        <li><strong>Nutrition</strong>: User / Manager / Admin</li>
        <li><strong>Budget</strong>: Manager / Admin</li>
        <li><strong>Pantry Usage</strong>: Manager / Admin</li>
        <li><strong>Engagement</strong>: Admin</li>
      </ul>
      <div className="flex">
        <Link to="/"><button>Go to Home</button></Link>
        <Link to="/login"><button className="btn-muted">Login as different user</button></Link>
      </div>
    </div>
  )
}
