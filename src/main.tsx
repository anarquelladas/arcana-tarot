import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// prueba: ?frame=b usa el segundo marco (relieve) para compararlos
if (new URLSearchParams(location.search).get('frame') === 'b') document.documentElement.classList.add('frame-b')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
