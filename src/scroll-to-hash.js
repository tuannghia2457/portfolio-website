// The browser looks for the #fragment before React has rendered, so go to it here. Loading fonts
// then moves the text, so go once more when they are ready.
export function scrollToHash() {
  const target = document.getElementById(window.location.hash.slice(1))
  if (!target) return
  const jump = () => target.scrollIntoView({ behavior: 'instant' })
  jump()
  document.fonts.ready.then(jump)
}
