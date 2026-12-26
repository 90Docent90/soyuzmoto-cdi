(() => {
 const key = 'soyuzmoto-theme-v2'
 const root = document.documentElement
 let dark = false
 try { dark = localStorage.getItem(key) === 'dark' } catch {}
 root.dataset.theme = dark ? 'dark' : 'light'
 document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme')
  function render() {
   root.dataset.theme = dark ? 'dark' : 'light'
   button.setAttribute('aria-pressed', String(dark))
   button.title = dark ? 'Включить светлую тему' : 'Включить тёмную тему'
  }
  button.addEventListener('click', () => {
   dark = !dark
   render()
   try { localStorage.setItem(key, root.dataset.theme) } catch {}
  })
  render()
 })
})()
