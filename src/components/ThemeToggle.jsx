import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle(){
  const { theme, toggle } = useTheme()
  return (
    <button className="btn-muted" onClick={toggle} aria-label="Toggle theme">
      {theme === 'dark' ? <FiSun /> : <FiMoon />} {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
