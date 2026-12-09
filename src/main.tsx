import './styles/globals.css'
import './styles/enhancements.css'
import { createRoot } from 'react-dom/client'
import App from './App'
import { applyThemeToDom, getInitialTheme } from './context/ThemeContext'

applyThemeToDom(getInitialTheme())

const container = document.getElementById('root')
if (container) {
  const root = createRoot(container)
  root.render(<App />)
}