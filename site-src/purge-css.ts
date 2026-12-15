import fs from 'node:fs'
import path from 'node:path'

/**
 * The template ships styles for many sections this site does not use. This
 * PostCSS step drops any rule whose class names never appear in the source.
 */
const read = (dir: string): string =>
  fs.readdirSync(dir, { withFileTypes: true })
    .map((e) => (e.isDirectory() ? read(path.join(dir, e.name)) : /\.(tsx?|html)$/.test(e.name) ? fs.readFileSync(path.join(dir, e.name), 'utf8') : ''))
    .join('\n')

export default function purgeUnusedCss(root: string) {
  const words = new Set((read(path.join(root, 'src')) + fs.readFileSync(path.join(root, 'index.html'), 'utf8')).match(/[A-Za-z0-9_-]+/g))
  // Class names built in code, such as `medal--${n}`.
  const built = /^(medal--|tabbar__tab--)/
  const used = (selector: string) =>
    (selector.replace(/:(not|is|where)\([^)]*\)/g, '').match(/\.-?[A-Za-z_][\w-]*/g) ?? []).every((c) => words.has(c.slice(1)) || built.test(c.slice(1)))
  return {
    postcssPlugin: 'purge-unused-css',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    OnceExit(css: any) {
      if (!String(css.source?.input?.file ?? '').includes('/src/')) return
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      css.walkRules((rule: any) => {
        if (rule.parent?.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return
        const keep = rule.selectors.filter(used)
        if (!keep.length) rule.remove()
        else if (keep.length < rule.selectors.length) rule.selectors = keep
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      css.walkAtRules((at: any) => { if (/^(media|supports|container)$/.test(at.name) && at.nodes && !at.nodes.length) at.remove() })
      const text = css.toString()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      css.walkAtRules(/keyframes$/, (at: any) => { if (text.split(at.params).length < 3) at.remove() })
    },
  }
}
