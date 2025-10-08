import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { FiSliders, FiDatabase, FiCalendar, FiShoppingCart, FiBarChart2 } from 'react-icons/fi'

export default function Dashboard(){
  const { user } = useAuth()
  const role = user?.role
  const can = (roles)=> roles.includes(role)

  const completion = useMemo(()=>{
    const keys = ['preferences','pantry','meal','grocery']
    const done = keys.filter(k => localStorage.getItem(`mp_form_${k}_done`) === 'true').length
    return { done, total: keys.length }
  },[])

  return (
    <div className="container">
      <div className="header-gradient card">
        <h2>Welcome {user? user.name : 'Guest'}</h2>
        <p>Plan your meals, track pantry, generate a grocery list, and view insights.</p>
        <div className="badge">{completion.done}/{completion.total} forms completed</div>
      </div>

      <div className="row">
        <div className="col-3">
          <Link to="/forms/preferences">
            <div className="card"><div className="flex"><FiSliders /> <b>Start: Preferences</b></div></div>
          </Link>
        </div>
        <div className="col-3">
          <Link to="/forms/pantry">
            <div className="card"><div className="flex"><FiDatabase /> <b>Pantry</b></div></div>
          </Link>
        </div>
        <div className="col-3">
          <Link to="/forms/meal-plan">
            <div className="card"><div className="flex"><FiCalendar /> <b>Meal Plan</b></div></div>
          </Link>
        </div>
        <div className="col-3">
          <Link to="/forms/grocery-review">
            <div className="card"><div className="flex"><FiShoppingCart /> <b>Grocery Review</b></div></div>
          </Link>
        </div>

        <div className="col-3">
          <Link to="/reports">
            <div className="card"><div className="flex"><FiBarChart2 /> <b>Reports Overview</b></div></div>
          </Link>
        </div>
        {can(['Manager','Admin']) && (
          <div className="col-3">
            <Link to="/reports/budget">
              <div className="card"><div className="flex"><FiBarChart2 /> <b>Budget</b></div></div>
            </Link>
          </div>
        )}
        {can(['Manager','Admin']) && (
          <div className="col-3">
            <Link to="/reports/pantry">
              <div className="card"><div className="flex"><FiBarChart2 /> <b>Pantry Usage</b></div></div>
            </Link>
          </div>
        )}
        {can(['Admin']) && (
          <div className="col-3">
            <Link to="/reports/engagement">
              <div className="card"><div className="flex"><FiBarChart2 /> <b>Engagement</b></div></div>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
