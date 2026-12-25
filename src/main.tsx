import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { unlockAudio } from './lib/sound'
import { preloadSprites, unlockSpeech } from './lib/speech'

const unlock = () => {
  unlockAudio()
  unlockSpeech()
  preloadSprites(['announcer-classic', 'heroes'])
}
window.addEventListener('pointerdown', unlock, { once: true })
window.addEventListener('touchstart', unlock, { once: true })
window.addEventListener('click', unlock, { once: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
