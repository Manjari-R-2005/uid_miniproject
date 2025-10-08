import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeCtx = createContext(null)
const THEME_KEY = 'mp_theme'

export function ThemeProvider({ children }){
  const [theme, setTheme] = useState(()=> localStorage.getItem(THEME_KEY) || 'dark')

  useEffect(()=>{
    localStorage.setItem(THEME_KEY, theme)
    document.documentElement.setAttribute('data-theme', theme)
  },[theme])

  const value = useMemo(()=>({ theme, setTheme, toggle: ()=> setTheme(t=> t==='dark' ? 'light' : 'dark') }),[theme])
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>
}

export function useTheme(){ return useContext(ThemeCtx) }
