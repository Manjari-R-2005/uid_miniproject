import React, { useMemo, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

export default function UserManagement(){
  const { user, readUsers, writeUsers } = useAuth()
  const [q, setQ] = useState('')
  const [role, setRole] = useState('all')
  const [list, setList] = useState(readUsers())

  const filtered = useMemo(()=>{
    let l = list
    if(q) l = l.filter(u=> (u.email+u.name).toLowerCase().includes(q.toLowerCase()))
    if(role!=='all') l = l.filter(u=> u.role===role)
    return l
  },[list, q, role])

  const setUserRole = (id, newRole)=>{
    const updated = list.map(u=> u.id===id? {...u, role:newRole}: u)
    setList(updated); writeUsers(updated)
  }
  const removeUser = (id)=>{
    if(id===user.id) return alert('Cannot remove yourself')
    const updated = list.filter(u=> u.id!==id)
    setList(updated); writeUsers(updated)
  }

  return (
    <div className="card">
      <h3>User Management</h3>
      <div className="flex">
        <input placeholder="Search name/email" value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:220}} />
        <label>Role</label>
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="all">All</option>
          <option>User</option>
          <option>Manager</option>
          <option>Admin</option>
        </select>
        <span className="badge">Total: {filtered.length}</span>
      </div>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
        <tbody>
          {filtered.length===0? <tr><td colSpan={4}>No users</td></tr> : filtered.map(u=> (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <select value={u.role} onChange={e=>setUserRole(u.id, e.target.value)}>
                  <option>User</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </td>
              <td>
                <button className="btn-muted" onClick={()=>removeUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small">Note: This demo stores users in localStorage for the project. No backend required.</p>
    </div>
  )
}
