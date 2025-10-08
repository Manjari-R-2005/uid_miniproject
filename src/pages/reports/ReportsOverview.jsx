import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export default function ReportsOverview(){
  const { user } = useAuth()
  const role = user?.role

  const can = (allowed)=> allowed.includes(role)

  return (
    <div className="card">
      <h3>Reports</h3>
      <div className="flex">
        {can(["User","Manager","Admin"]) && (
          <Link to="/reports/nutrition"><button>Nutrition Summary</button></Link>
        )}
        {can(["Manager","Admin"]) && (
          <Link to="/reports/budget"><button>Budget</button></Link>
        )}
        {can(["Manager","Admin"]) && (
          <Link to="/reports/pantry"><button>Pantry Usage</button></Link>
        )}
        {can(["Manager","Admin"]) && (
          <Link to="/reports/weekly"><button>Weekly Summary</button></Link>
        )}
        {can(["Admin"]) && (
          <Link to="/reports/engagement"><button>Engagement</button></Link>
        )}
      </div>
    </div>
  )
}
