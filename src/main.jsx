import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from 'react-router-dom'
import App from './App.jsx'
import MemeContextProvider from './context/MemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <MemeContextProvider>
        <App />
     </MemeContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
