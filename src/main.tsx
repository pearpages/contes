import '@fontsource/andika/latin-400.css'
import '@fontsource/andika/latin-700.css'
import '@fontsource-variable/grandstander'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Abans que els components: els seus estils han de poder passar per davant.
import './base.css'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
