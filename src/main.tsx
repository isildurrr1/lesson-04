import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './1-app/styles/index.css'
import { App } from './1-app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
