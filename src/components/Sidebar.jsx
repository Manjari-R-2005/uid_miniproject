import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { FiHome, FiSliders, FiDatabase, FiCalendar, FiShoppingCart, FiBarChart2, FiUsers } from 'react-icons/fi'

export default function Sidebar(){
  const { user } = useAuth()
  const [open, setOpen] = useState(true)
  const role = user?.role
  const can = (allowed)=> allowed.includes(role)

  return (
    <aside style={{width: open? 220: 64}} className="sidebar">
      <button className="btn-muted" onClick={()=>setOpen(o=>!o)} aria-label="Toggle sidebar">{open? '‹': '›'}</button>
      <nav>
        <NavLink to="/" className={({isActive})=> isActive?'active':''}><FiHome /> {open && 'Home'}</NavLink>
        <div className="muted">{open && 'Forms'}</div>
        <NavLink to="/forms/preferences"><FiSliders /> {open && 'Preferences'}</NavLink>
        <NavLink to="/forms/pantry"><FiDatabase /> {open && 'Pantry'}</NavLink>
        <NavLink to="/forms/meal-plan"><FiCalendar /> {open && 'Meal Plan'}</NavLink>
        <NavLink to="/forms/grocery-review"><FiShoppingCart /> {open && 'Grocery'}</NavLink>
        <div className="muted">{open && 'Reports'}</div>
        <NavLink to="/reports"><FiBarChart2 /> {open && 'Overview'}</NavLink>
        {can(['User','Manager','Admin']) && <NavLink to="/reports/nutrition"><FiBarChart2 /> {open && 'Nutrition'}</NavLink>}
        {can(['Manager','Admin']) && <NavLink to="/reports/budget"><FiBarChart2 /> {open && 'Budget'}</NavLink>}
        {can(['Manager','Admin']) && <NavLink to="/reports/pantry"><FiBarChart2 /> {open && 'Pantry Usage'}</NavLink>}
        {can(['Admin']) && <NavLink to="/reports/engagement"><FiBarChart2 /> {open && 'Engagement'}</NavLink>}
        {can(['Admin']) && (
          <>
            <div className="muted">{open && 'Admin'}</div>
            <NavLink to="/admin/users"><FiUsers /> {open && 'Users'}</NavLink>
          </>
        )}
      </nav>
    </aside>
  )
}
