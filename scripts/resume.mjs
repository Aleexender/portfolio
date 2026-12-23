import { chromium } from 'playwright'
import { preview } from 'astro'

// Print only the public resume, never the source DOCX or other local files.
const browser = await chromium.launch()
try {
  const server = await preview({ server: { host: '127.0.0.1', port: 0 } })
  try {
    const page = await browser.newPage()
    await page.emulateMedia({ media: 'print' })
    for (const lang of ['en', 'ko']) {
      const response = await page.goto('http://127.0.0.1:' + server.port + '/portfolio/' + lang + '/')
      if (!response.ok() || await page.locator('html').getAttribute('lang') !== lang) throw Error('Missing resume: ' + lang)
      await page.evaluate(async () => {
        if (document.documentElement.lang === 'en') {
          document.querySelector('#qualifications').before(document.querySelector('#skills'))
        }
        const canonical = document.querySelector('link[rel=canonical]').href
        for (const link of document.querySelectorAll('a[href^="/"]')) {
          link.href = new URL(link.getAttribute('href'), canonical).href
        }
        await document.fonts.ready
      })
      await page.pdf({ path: 'dist/Jung-Hun-Kim-' + lang + '.pdf', format: 'A4', tagged: true, printBackground: true })
    }
  } finally { await server.stop() }
} finally { await browser.close() }
