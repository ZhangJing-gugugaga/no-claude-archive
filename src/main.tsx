import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

const root = document.getElementById('root')!
const archive = root.querySelector('.print-edition')
createRoot(root, {
  onUncaughtError(error) {
    console.error(error)
    if (archive) root.replaceChildren(archive)
  },
}).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
