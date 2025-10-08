import React from 'react'

export default function ProgressStepper({ current, total }){
  return (
    <div className="small badge" aria-live="polite">Step {current} of {total}</div>
  )
}
