import { Capacitor } from '@capacitor/core'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/dashboard.css'

import App from './App.tsx'
import { AppStateProvider } from './state/AppState'

// The Android WebView relaunches straight into the bundled index.html, where a
// path-based router would 404 on /weather and friends. Native builds therefore
// use the hash router; the web build keeps clean URLs.
const Router = Capacitor.isNativePlatform() ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <AppStateProvider>
        <App />
      </AppStateProvider>
    </Router>
  </StrictMode>,
)
