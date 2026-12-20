import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-serif'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './base.css'
import './style.css'

const root = document.getElementById('root')!
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
