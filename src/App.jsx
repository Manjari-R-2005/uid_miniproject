import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import AppLayout from './components/AppLayout'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import PreferencesForm from './pages/forms/PreferencesForm'
import PantryForm from './pages/forms/PantryForm'
import MealPlanForm from './pages/forms/MealPlanForm'
import GroceryReviewForm from './pages/forms/GroceryReviewForm'
import ReportsOverview from './pages/reports/ReportsOverview'
import ReportNutrition from './pages/reports/ReportNutrition'
import ReportBudget from './pages/reports/ReportBudget'
import ReportPantry from './pages/reports/ReportPantry'
import ReportEngagement from './pages/reports/ReportEngagement'
import ReportWeekly from './pages/reports/ReportWeekly'
import UserManagement from './pages/admin/UserManagement'
import Unauthorized from './pages/Unauthorized'

function Protected({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" replace />
  return children
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/forms/preferences" element={<Protected><PreferencesForm /></Protected>} />
            <Route path="/forms/pantry" element={<Protected><PantryForm /></Protected>} />
            <Route path="/forms/meal-plan" element={<Protected><MealPlanForm /></Protected>} />
            <Route path="/forms/grocery-review" element={<Protected><GroceryReviewForm /></Protected>} />

            <Route path="/reports" element={<Protected roles={["User","Manager","Admin"]}><ReportsOverview /></Protected>} />
            <Route path="/reports/nutrition" element={<Protected roles={["User","Manager","Admin"]}><ReportNutrition /></Protected>} />
            <Route path="/reports/budget" element={<Protected roles={["Manager","Admin"]}><ReportBudget /></Protected>} />
            <Route path="/reports/pantry" element={<Protected roles={["Manager","Admin"]}><ReportPantry /></Protected>} />
            <Route path="/reports/engagement" element={<Protected roles={["Admin"]}><ReportEngagement /></Protected>} />
            <Route path="/reports/weekly" element={<Protected roles={["Manager","Admin"]}><ReportWeekly /></Protected>} />

            <Route path="/admin/users" element={<Protected roles={["Admin"]}><UserManagement /></Protected>} />

            <Route path="/unauthorized" element={<Unauthorized />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </AuthProvider>
    </ThemeProvider>
  )
}
