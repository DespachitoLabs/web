const picker = document.querySelector('#theme')
function applyTheme(theme) {
  document.documentElement.style.colorScheme = theme || 'light dark'
  for (const source of document.querySelectorAll('picture source[media]')) {
    source.media = theme ? (theme === 'dark' ? 'all' : 'not all') : '(prefers-color-scheme: dark)'
  }
}
try {
  picker.value = localStorage.getItem('theme') || ''
} catch {}
applyTheme(picker.value)
picker.hidden = false
picker.addEventListener('change', () => {
  applyTheme(picker.value)
  try {
    localStorage.setItem('theme', picker.value)
  } catch {}
})
