import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { useAuth } from '../contexts/AuthContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function AppLayout({ children }){
  const { user } = useAuth()
  return (
    <>
      <Navbar />
      <div className="layout">
        {user && <Sidebar />}
        <main className="container">{children}</main>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  )
}
