import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// The site is one page. /admin is the owner's unlinked sign-in to view or delete the smile demo's photos.
// The 43030 coursework web is a separate entry: 43030.html and coursework/.
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'))
const Page = /^\/admin\/?$/.test(window.location.pathname) ? AdminPage : App

createRoot(document.getElementById('root')).render(
  <StrictMode><Suspense><Page /></Suspense></StrictMode>,
)
