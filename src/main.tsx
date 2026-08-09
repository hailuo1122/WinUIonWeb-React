import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { GallerySettingsProvider } from './context/GallerySettings'
import App from './gallery/App'
import { I18nProvider } from './i18n'
import './styles/theme.css'
import './styles/animations.css'
import './styles/app.css'

document.addEventListener('contextmenu', (e) => {
  e.preventDefault()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <I18nProvider>
        <GallerySettingsProvider>
          <App />
        </GallerySettingsProvider>
      </I18nProvider>
    </HashRouter>
  </StrictMode>
)
