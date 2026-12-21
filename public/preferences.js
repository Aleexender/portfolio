const root = document.documentElement
function save(key, value) {
  try { localStorage.setItem('portfolio.' + key, value) } catch { /* Storage may be blocked. */ }
}
function read(key) {
  try { return localStorage.getItem('portfolio.' + key) } catch { return null }
}
if (root.hasAttribute('data-entry')) {
  const lang = read('lang') === 'ko' ? 'ko' : 'en'
  location.replace(lang + '/' + location.search + location.hash)
} else {
  function applyTheme() {
    root.classList.toggle('dark', read('theme') === 'dark')
  }
  applyTheme()
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('#theme')
    const reflect = () => toggle.setAttribute('aria-pressed', String(root.classList.contains('dark')))
    reflect()
    toggle.addEventListener('click', () => {
      save('theme', root.classList.toggle('dark') ? 'dark' : 'light')
      reflect()
    })
    window.addEventListener('pageshow', event => {
      if (event.persisted) { applyTheme(); reflect() }
    })
    const links = document.querySelectorAll('[data-language]')
    function syncHash() { for (const link of links) link.hash = location.hash }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    for (const link of links) link.addEventListener('click', () => save('lang', link.hreflang))
    const menu = document.querySelector('#menu')
    const nav = document.querySelector('#sections')
    function expand(open) {
      menu.setAttribute('aria-expanded', String(open))
      nav.classList.toggle('expanded', open)
    }
    menu.addEventListener('click', () => expand(menu.getAttribute('aria-expanded') !== 'true'))
    document.addEventListener('click', event => { if (!menu.contains(event.target)) expand(false) })
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        expand(false)
        menu.focus()
      }
    })
    const toc = document.querySelector('aside')
    if (!toc) return
    const linksBySection = [...toc.querySelectorAll('a')].map(link => [link, document.getElementById(link.hash.slice(1))])
    let active
    function update() {
      const [link] = linksBySection.findLast(([, section]) => section.getBoundingClientRect().top <= 140) || linksBySection[0]
      if (active === link) return
      active?.removeAttribute('aria-current')
      link.setAttribute('aria-current','location')
      active = link
    }
    update()
    window.addEventListener('scroll', update, {passive:true})
  })
}
