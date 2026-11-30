import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const fallbackRoute = new URLSearchParams(window.location.search).get(
  '__gh_pages_route',
)

if (fallbackRoute?.startsWith('/') && !fallbackRoute.startsWith('//')) {
  window.history.replaceState(null, '', fallbackRoute)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
