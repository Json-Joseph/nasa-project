import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './i18n'
import { App } from './App'
import { ImmersiveSpaceProvider } from '@/context/ImmersiveSpaceContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ImmersiveSpaceProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="flex min-h-dvh items-center justify-center bg-slate-950 text-slate-400">
              Loading module…
            </div>
          }
        >
          <App />
        </Suspense>
      </BrowserRouter>
    </ImmersiveSpaceProvider>
  </StrictMode>,
)
