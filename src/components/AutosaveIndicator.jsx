import React from 'react'

export default function AutosaveIndicator({ status }){
  const map = {
    idle: { text: 'Saved', color: 'var(--ok)' },
    saving: { text: 'Saving…', color: 'var(--warn)' },
    error: { text: 'Save error', color: 'var(--bad)' }
  }
  const s = map[status] || map.idle
  return <span className="small" style={{color:s.color}}>{s.text}</span>
}
