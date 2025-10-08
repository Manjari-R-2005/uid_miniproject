import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { toast } from 'react-toastify'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [err, setErr] = useState('')

  const submit = (e)=>{
    e.preventDefault()
    setErr('')
    try{
      login(form.email, form.password)
      toast.success('Logged in')
      nav('/')
    }catch(ex){ setErr(ex.message) }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <p className="small">Login to access your meal plans and grocery lists</p>
        <form onSubmit={submit} className="row">
          <div className="col-6">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
          </div>
          <div className="col-6">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
          </div>
          {err && <div className="col-12" style={{color:'var(--bad)'}}>{err}</div>}
          <div className="col-12"><button type="submit">Login</button></div>
        </form>
      </div>
    </div>
  )
}
