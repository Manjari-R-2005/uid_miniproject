import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { nanoid } from 'nanoid'

const AuthCtx = createContext(null)

const USERS_KEY = 'mp_users'
const SESSION_KEY = 'mp_session'

function readUsers(){
  try{ return JSON.parse(localStorage.getItem(USERS_KEY)) || [] }catch{ return [] }
}
function writeUsers(list){ localStorage.setItem(USERS_KEY, JSON.stringify(list)) }
function readSession(){ try{ return JSON.parse(localStorage.getItem(SESSION_KEY)) }catch{ return null } }
function writeSession(s){ localStorage.setItem(SESSION_KEY, JSON.stringify(s)) }

export function AuthProvider({ children }){
  const [user, setUser] = useState(readSession())

  useEffect(()=>{
    // Seed a default admin/manager/user if none exist
    const users = readUsers()
    if(users.length===0){
      const demo = [
        {id:nanoid(), email:'admin@demo.com', password:'admin123', name:'Admin', role:'Admin'},
        {id:nanoid(), email:'manager@demo.com', password:'manager123', name:'Manager', role:'Manager'},
        {id:nanoid(), email:'user@demo.com', password:'user123', name:'User', role:'User'},
      ]
      writeUsers(demo)
    }
  },[])

  const login = (email, password) => {
    const users = readUsers()
    const found = users.find(u=>u.email===email && u.password===password)
    if(!found) throw new Error('Invalid credentials')
    const session = { id: found.id, email: found.email, role: found.role, name: found.name, token: nanoid() }
    writeSession(session)
    setUser(session)
  }

  const signup = ({name, email, password, role='User'}) => {
    const users = readUsers()
    if(users.some(u=>u.email===email)) throw new Error('Email already registered')
    const newUser = { id:nanoid(), name, email, password, role }
    users.push(newUser)
    writeUsers(users)
    const session = { id:newUser.id, email, role: newUser.role, name: newUser.name, token: nanoid() }
    writeSession(session)
    setUser(session)
  }

  const logout = ()=>{ localStorage.removeItem(SESSION_KEY); setUser(null) }

  const value = useMemo(()=>({ user, login, signup, logout, readUsers, writeUsers }),[user])
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}

export function useAuth(){ return useContext(AuthCtx) }
