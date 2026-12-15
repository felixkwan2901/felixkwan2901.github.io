// Copies dist/ to the repository root, where GitHub Pages serves it.
// Old built files in assets/ go first. Everything else in the root stays: cv.pdf,
// links.html, apps/, cde-field/, excel-dashboard/, diam.dan.percaya/ and so on.
import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(import.meta.dirname, '..')
if (!fs.existsSync(path.join(root, 'CNAME'))) throw new Error(`${root} is not the website folder`)
if (!fs.existsSync('dist/index.html')) throw new Error('Run "npm run build" first')
fs.rmSync(path.join(root, 'assets'), { recursive: true, force: true })
fs.cpSync('dist', root, { recursive: true })
console.log('Copied dist/ to', root)
