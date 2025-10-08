# Meal Planner & Grocery List Generator (React)

A ReactJS project for a User Interface Design course that satisfies the provided common project guidelines: authentication with roles, 4+ connected forms, auto-save, and 4 dynamic reports.

## Tech Stack
- React 18, React Router v6
- Context API for auth and local data
- LocalStorage for persistence & autosave
- Recharts for charts
- Vite for tooling

## Getting Started
1. Install dependencies
```bash
npm install
```
2. Run the dev server
```bash
npm run dev
```
3. Open the URL shown by Vite (typically http://localhost:5173)

### Demo Accounts
- Admin: admin@demo.com / admin123
- Manager: manager@demo.com / manager123
- User: user@demo.com / user123

## Project Structure
- `src/App.jsx` routes and protected routes
- `src/contexts/AuthContext.jsx` login/signup, roles, session persistence
- `src/pages/forms/PreferencesForm.jsx` form A
- `src/pages/forms/PantryForm.jsx` form B
- `src/pages/forms/MealPlanForm.jsx` form C
- `src/pages/forms/GroceryReviewForm.jsx` form D
- `src/pages/reports/*` 4 reports
- `src/services/dataService.js` local JSON DB in `localStorage`
- `src/utils/autosave.js` autosave hook
- `src/components/AutosaveIndicator.jsx` UI indicator for autosave

## How Requirements Are Met
- **30+ Input Fields**
  - `PreferencesForm.jsx`: name, age, gender, height, weight, goal, activity, diet, allergies[] (6), cuisines[] (6), mealsPerDay, cookTime, budget, timezone, startDate, endDate, wakeTime, sleepTime, waterTarget, caffeineLimit, snacks, notes, photo (placeholder). 25+ fields.
  - `PantryForm.jsx`: location, budget, preferredStore, staples[] (~6), and 12 numeric inventory items. 20+ fields.
  - `MealPlanForm.jsx`: weekStart, caloriesTarget, 7 days × 3 dropdowns = 21 fields.
  - `GroceryReviewForm.jsx`: delivery (radio), store, slotDate, slotTime, addressLine1/2, city, state, zip, payment, agree (checkbox), notes.
  - Overall far exceeds 30 unique inputs and uses diverse types: text, number, select, date, time, radio, checkbox, textarea.

- **Authentication & Authorization**
  - `AuthContext.jsx` supports signup/login and roles: User, Manager, Admin.
  - Session persisted to `localStorage`.
  - Protected routes and role guards in `App.jsx` using `Protected` component.

- **Four Connected Forms**
  - Flow: `PreferencesForm` → `PantryForm` → `MealPlanForm` → `GroceryReviewForm`.
  - Users can navigate with the navbar; state is autosaved and persists across navigation.

- **Auto-Save Functionality**
  - `useAutosaveForm()` writes drafts into `localStorage` per-user per-form with debounce.
  - `AutosaveIndicator` displays status (Saving / Saved / Error).
  - On mount, forms attempt to recover drafts.

- **Four Dynamic Reports**
  - `ReportNutrition.jsx`: bar chart of meal distribution per meal type.
  - `ReportBudget.jsx`: table with search/filter/sort, cost totals; optional Print.
  - `ReportPantry.jsx`: line chart + table with search and sort.
  - `ReportEngagement.jsx`: area chart of user events over time with type filter.

- **Role-Based Options**
  - Routes limited by role via `Protected` in `App.jsx`.
  - `Admin` sees `Admin` menu and can manage users in `UserManagement.jsx`.
  - `Manager` can access additional reports (budget, pantry). `User` gets core features and basic reports.

## Notes
- This project uses `localStorage` instead of a backend to keep setup simple while fulfilling UI/UX and logic requirements.
- If you want to integrate a backend later, replace `dataService.js` and `AuthContext.jsx` persistence with API calls (JWT recommended).

## Suggested Evaluation Walkthrough
1. Login as `user@demo.com`.
2. Fill `Preferences`, `Pantry`, create a `Meal Plan`, then `Grocery` review.
3. Observe autosave indicator when changing inputs.
4. Check `Reports` for Nutrition and Budget.
5. Logout, login as `manager@demo.com`, view additional reports.
6. Login as `admin@demo.com`, manage users in Admin page and access Engagement report.
