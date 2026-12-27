import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Portfolio from './Portfolio.jsx'
import '../src/styles.css'
import './coursework.css'

createRoot(document.getElementById('root')).render(<StrictMode><Portfolio /></StrictMode>)
