export function speak(text: string, lang: 'zh-CN' | 'en-US' = 'zh-CN') {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = lang
  utter.rate = lang === 'en-US' ? 0.85 : 0.9
  window.speechSynthesis.speak(utter)
}

export function stopSpeak() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
}
