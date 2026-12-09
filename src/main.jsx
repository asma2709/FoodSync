import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { FoodSyncProvider } from './context/FoodSyncContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FoodSyncProvider>
        <App />
      </FoodSyncProvider>
    </BrowserRouter>
  </StrictMode>,
)
