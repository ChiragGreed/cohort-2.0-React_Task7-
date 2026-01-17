import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ProductsContextApi from './ContextAPI/ProductsContext.jsx'

createRoot(document.getElementById('root')).render(
  <ProductsContextApi>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ProductsContextApi>
)
