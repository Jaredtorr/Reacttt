import { RouterProvider } from 'react-router'
import { StrictMode } from 'react'
import { navigationWrapper } from './core/navigation/NavegationWrapper'
import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={navigationWrapper} />
  </StrictMode>,
)
