import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// The public site is one page. Two unlinked addresses stay alive: archived UTS coursework that a
// submitted report points to, and the owner's sign-in to view or delete the smile demo's photos.
const unlisted = {
  '/43030': lazy(() => import('./pages/LearningPlan.jsx')),
  '/admin': lazy(() => import('./pages/AdminPage.jsx')),
}
const Page = unlisted[window.location.pathname.replace(/\/$/, '')] ?? App

createRoot(document.getElementById('root')).render(
  <StrictMode><Suspense><Page /></Suspense></StrictMode>,
)
