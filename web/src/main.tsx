import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Inter is bundled with the app, so it works offline (no Google Fonts request).
import '@fontsource-variable/inter'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
