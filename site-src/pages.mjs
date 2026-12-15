// After the build: one real HTML file per page, so links like /projects work on
// GitHub Pages (it has no fallback), each with its own title, description and address.
import fs from 'node:fs'
const site = 'https://www.kwanfelix.me'
const pages = {
  projects: ['Projects | Felix Kwan', 'Eight real projects by Felix Kwan: an operations dashboard, Tableau data stories, consulting for Fuel50 and Syft Technologies, apps and automation.'],
  experience: ['Experience | Felix Kwan', 'Felix Kwan’s jobs and study in New Zealand and Indonesia, including the dashboard that cut a two-day report to under an hour.'],
  awards: ['Awards, certificates and volunteer work | Felix Kwan', 'Three trading competition awards, certificates from Microsoft, McKinsey, CFA Institute and Oracle, and volunteer work.'],
  about: ['About | Felix Kwan', 'Felix Kwan is a business and data analyst in Christchurch, New Zealand, with a Master of Business Information Systems (Business Analytics) from the University of Canterbury.'],
  contact: ['Contact | Felix Kwan', 'Write to Felix Kwan about a job, a project or a question.'],
}
const html = fs.readFileSync('dist/index.html', 'utf8')
const swap = (s, re, to) => { if (!re.test(s)) throw new Error('not found: ' + re); return s.replace(re, to) }
for (const [slug, [title, desc]] of Object.entries(pages)) {
  const t = title.replace('&', '&amp;'), url = `${site}/${slug}/`
  let s = html
  s = swap(s, /<title>.*?<\/title>/, `<title>${t}</title>`)
  s = swap(s, /(<meta name="description" content=")[^"]*/, `$1${desc}`)
  s = swap(s, /(<link rel="canonical" href=")[^"]*/, `$1${url}`)
  s = swap(s, /(<meta property="og:url" content=")[^"]*/, `$1${url}`)
  s = swap(s, /(<meta property="og:title" content=")[^"]*/, `$1${t}`)
  s = swap(s, /(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
  fs.mkdirSync(`dist/${slug}`, { recursive: true })
  fs.writeFileSync(`dist/${slug}/index.html`, s)
}
fs.writeFileSync('dist/404.html', swap(swap(html, /<title>.*?<\/title>/, '<title>Page not found | Felix Kwan</title>'), /index, follow, max-image-preview:large/, 'noindex'))
console.log('pages:', Object.keys(pages).join(', '), '+ 404')
