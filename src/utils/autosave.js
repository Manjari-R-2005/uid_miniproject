import { useEffect, useRef, useState } from 'react'
import { writeJSON, readJSON } from './storage'

export function useAutosaveForm(formKey, state, setState, { interval=800 }={}){
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  // Load draft
  useEffect(()=>{
    const draft = readJSON(formKey)
    if(draft) setState(draft)
    // eslint-disable-next-line
  },[formKey])

  // Persist draft
  useEffect(()=>{
    if(timer.current) clearTimeout(timer.current)
    setStatus('saving')
    timer.current = setTimeout(()=>{
      try{ writeJSON(formKey, state); setStatus('idle') }catch{ setStatus('error') }
    }, interval)
    return ()=> clearTimeout(timer.current)
  },[state, formKey, interval])

  const clearDraft = ()=>{ try{ localStorage.removeItem(formKey); setStatus('idle') }catch{ setStatus('error') } }

  return { status, clearDraft }
}
