import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import ThemeToggle from './ThemeToggle'
import { toast } from 'react-toastify'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <div className="nav">
      <Link to="/" style={{fontWeight:800}}>🥗 Meal Planner</Link>
      {user && (
        <>
          <NavLink to="/forms/preferences" className={({isActive})=> isActive?'active':''}>Preferences</NavLink>
          <NavLink to="/forms/pantry" className={({isActive})=> isActive?'active':''}>Pantry</NavLink>
          <NavLink to="/forms/meal-plan" className={({isActive})=> isActive?'active':''}>Meal Plan</NavLink>
          <NavLink to="/forms/grocery-review" className={({isActive})=> isActive?'active':''}>Grocery</NavLink>
          <NavLink to="/reports" className={({isActive})=> isActive?'active':''}>Reports</NavLink>
          {user.role==='Admin' && <NavLink to="/admin/users" className={({isActive})=> isActive?'active':''}>Admin</NavLink>}
        </>
      )}
      <div className="right flex">
        <ThemeToggle />
        {!user ? (
          <>
            <NavLink to="/login" className={({isActive})=> isActive?'active':''}>Login</NavLink>
            <NavLink to="/signup" className={({isActive})=> isActive?'active':''}>Signup</NavLink>
          </>
        ) : (
          <>
            <span className="badge">{user.name} · {user.role}</span>
            <button className="btn-muted" onClick={()=>{ logout(); toast.success('Logged out') }}>Logout</button>
          </>
        )}
      </div>
    </div>
  )
}
