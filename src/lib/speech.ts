let unlocked = false

export function unlockSpeech() {
  if (typeof window === 'undefined' || !window.speechSynthesis || unlocked) return
  unlocked = true
  window.speechSynthesis.getVoices()
  window.speechSynthesis.resume()
  const warm = new SpeechSynthesisUtterance(' ')
  warm.volume = 0
  window.speechSynthesis.speak(warm)
}

export function speak(text: string, lang: 'zh-CN' | 'en-US' = 'zh-CN') {
  if (typeof window === 'undefined' || !window.speechSynthesis || !text) return
  unlockSpeech()
  window.speechSynthesis.cancel()
  window.speechSynthesis.resume()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = lang
  utter.rate = lang === 'en-US' ? 0.85 : 0.9
  window.setTimeout(() => {
    window.speechSynthesis.resume()
    window.speechSynthesis.speak(utter)
  }, 60)
}

export function stopSpeak() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
}
