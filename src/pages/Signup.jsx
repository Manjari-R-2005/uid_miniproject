import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { toast } from 'react-toastify'

export default function Signup(){
  const { signup } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'User' })
  const [err, setErr] = useState('')

  const submit = (e)=>{
    e.preventDefault()
    setErr('')
    try{
      signup(form)
      toast.success('Account created')
      nav('/')
    }catch(ex){ setErr(ex.message) }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Signup</h2>
        <form onSubmit={submit} className="row">
          <div className="col-6">
            <label>Name</label>
            <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
          </div>
          <div className="col-6">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
          </div>
          <div className="col-6">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
          </div>
          <div className="col-6">
            <label>Role</label>
            <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
              <option>User</option>
              <option>Manager</option>
            </select>
          </div>
          {err && <div className="col-12" style={{color:'var(--bad)'}}>{err}</div>}
          <div className="col-12"><button type="submit">Create account</button></div>
        </form>
      </div>
    </div>
  )
}
