import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { ThemeProvider } from '@/theme/ThemeContext'
import App from './App'
import './index.css'

const rootEl = document.getElementById('root')

if (!rootEl) {
  document.body.innerHTML =
    '<div style="min-height:100dvh;display:grid;place-items:center;background:#0B0B0C;color:#D4AF37;font-family:system-ui,sans-serif">كوتونيكس — missing root</div>'
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <ErrorBoundary>
        <ThemeProvider>
          <LanguageProvider>
            <App />
          </LanguageProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </StrictMode>,
  )
}
