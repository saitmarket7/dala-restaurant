import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './.ssr/App.js'

// The deploy workflow supplies the public URL. Local builds stay portable.
const page = 'dist/index.html'
let html = await readFile(page, 'utf8')
const markup = renderToString(createElement(App))
html = html.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>')
if (process.env.SITE_URL) {
  const base = new URL(process.env.SITE_URL.replace(/\/$/, '') + '/')
  html = html.replace('property="og:image" content="./', 'property="og:image" content="' + base.href)
  html = html.replace(
    '</head>',
    `<link rel="canonical" href="${base.href}">
 <meta property="og:url" content="${base.href}">
 </head>`,
  )
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base.href}</loc></url></urlset>`,
  )
}
await writeFile(page, html)
