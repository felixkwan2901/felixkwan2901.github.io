import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, X, CursorClick, CurrencyDollar, GlobeHemisphereEast, UsersThree } from '@/components/slab'
import { PROJECTS, type Project } from '@/data/content'
import { useIsPhone } from '@/hooks/useMediaQuery'
import ProjectDetail from './ProjectDetail'

/**
 * Projects, as one viewport in Home's bento language. Eight cards: two wide,
 * three single, and a stack of three. Each opens its story in a dialog, and
 * /projects/#id opens one directly so a project can be shared by link.
 *
 * Words and pictures come from src/data/content.ts; this file only decides
 * which shape each project gets.
 */

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'data', label: 'Dashboards' },
  { key: 'consulting', label: 'Consulting' },
  { key: 'apps', label: 'Apps' },
] as const
type Filter = (typeof FILTERS)[number]['key']

const LOGOS: Record<string, string[]> = {
  'operations-dashboard': ['/tools/_react.svg', '/icons/ai/cloudflare.svg', '/tools/_microsoft-excel.svg'],
  tableau: ['/tools/_tableau-mark.svg'],
  'cde-field': ['/tools/_react.svg', '/icons/ai/vite.svg'],
  'deloitte-appathon': ['/tools/_servicenow.svg'],
  'diam-dan-percaya': ['/tools/_python.svg', '/icons/ai/github.svg', '/tools/_javascript.svg'],
}

const STACK_ICONS = { fuel50: CurrencyDollar, syft: GlobeHemisphereEast, 'global-leadership': UsersThree } as const
const isStacked = (p: Project) => p.id in STACK_ICONS
const WIDE = ['operations-dashboard', 'diam-dan-percaya']

const POSTS = Array.from({ length: 8 }, (_, i) => `/img/ddp${i + 1}.webp`)

function Preview({ p }: { p: Project }) {
  if (p.id === 'diam-dan-percaya')
    return (
      <span className="bento__media posts" aria-hidden="true">
        {[POSTS, [...POSTS].reverse()].map((row, r) => (
          <span key={r} className="posts__row" data-dir={r ? 'right' : 'left'}>
            {[...row, ...row].map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" decoding="async" />
            ))}
          </span>
        ))}
      </span>
    )
  const photo = p.id === 'deloitte-appathon'
  return (
    <span className="bento__media bento__single" aria-hidden="true">
      <span className={`bento__shot${photo ? ' bento__shot--photo' : ''}`}>
        <img src={p.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: p.pos ?? (photo ? '50% 60%' : '50% 50%') }} />
      </span>
    </span>
  )
}

/* ---------- Dialog ---------- */
function ProjectModal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !boxRef.current) return
      // Keep Tab inside the dialog.
      const items = boxRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      ref={boxRef}
      className="pmodal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} type="button" className="pmodal__close" onClick={onClose} aria-label="Close">
        <X size={18} weight="bold" />
      </button>
      <div className="pmodal__stage">{children}</div>
    </div>,
    document.body,
  )
}

/* ---------- The page ---------- */
export default function ProjectsGrid() {
  // The address decides what is open (/projects/#id), so the browser's and the
  // phone's own Back button close a project instead of leaving the page.
  const { pathname, search, hash, state } = useLocation()
  const navigate = useNavigate()
  const open = PROJECTS.find((p) => `#${p.id}` === hash) ?? null
  const isOpen = open !== null
  const fromCard = Boolean((state as { fromCard?: boolean } | null)?.fromCard)
  const phone = useIsPhone()
  const [cat, setCat] = useState<Filter>('all')
  const triggerRef = useRef<HTMLElement | null>(null)

  const show = useCallback(
    (p: Project, el?: HTMLElement) => {
      if (el) triggerRef.current = el
      // "Next project" swaps the story in place, so one Back is always enough.
      navigate({ pathname, search, hash: `#${p.id}` }, { replace: isOpen, state: { fromCard: isOpen ? fromCard : true } })
    },
    [navigate, pathname, search, isOpen, fromCard],
  )
  const close = useCallback(() => {
    if (fromCard) navigate(-1)
    else navigate({ pathname, search }, { replace: true }) // opened from a shared link
  }, [navigate, pathname, search, fromCard])
  // Back to the card that opened it, once the dialog has left the page.
  useEffect(() => {
    if (isOpen) return
    const t = window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 0)
    return () => window.clearTimeout(t)
  }, [isOpen])

  const visible = PROJECTS.filter((p) => !phone || cat === 'all' || p.cat === cat)
  const stacked = visible.filter(isStacked)
  const firstStacked = stacked[0]?.id
  const next = open ? PROJECTS[(PROJECTS.indexOf(open) + 1) % PROJECTS.length] : null

  return (
    <section className="pgrid" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Projects</span>
        <h1 className="pgrid__title" id="projects-title">
          Real work, real results.
        </h1>
        <p className="pgrid__lede">Dashboards, client consulting and apps. Open a card to see what I did.</p>
      </header>

      {phone && (
        <div className="pfilter" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className="pfilter__btn" aria-pressed={cat === f.key} onClick={() => setCat(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="home__glass pgrid__glass">
        <span className="pgrid__hint" aria-hidden="true">
          <CursorClick size={14} weight="duotone" />
          Click a card to open it
        </span>
        <div className="bento bento--projects">
          {visible.map((p) => {
            if (isStacked(p)) {
              // The three consulting projects share one cell, drawn once.
              if (p.id !== firstStacked) return null
              return (
                <div key="stack" className="bento__stack">
                  {stacked.map((b) => {
                    const Icon = STACK_ICONS[b.id as keyof typeof STACK_ICONS]
                    return (
                      <button
                        key={b.id}
                        type="button"
                        className="bento__card bento__card--btn bento__card--build"
                        data-id={b.id}
                        onClick={(e) => show(b, e.currentTarget)}
                        aria-haspopup="dialog"
                      >
                        <span className="bento__build-plate">
                          <Icon size={21} weight="duotone" aria-hidden="true" />
                        </span>
                        <span className="bento__build-text">
                          <span className="bento__kicker">{b.kind}</span>
                          <span className="bento__build-title">{b.title}</span>
                          <span className="bento__build-desc">{b.result}</span>
                        </span>
                        <span className="bento__build-arrow">
                          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </span>
                      </button>
                    )
                  })}
                </div>
              )
            }
            return (
              <button
                key={p.id}
                type="button"
                className={`bento__card bento__card--btn${WIDE.includes(p.id) ? ' bento__card--wide' : ''}`}
                data-id={p.id}
                onClick={(e) => show(p, e.currentTarget)}
                aria-haspopup="dialog"
              >
                <span className="bento__head">
                  <span className="bento__logos" aria-hidden="true">
                    {LOGOS[p.id].map((src) => (
                      <span key={src} className="bento__logo">
                        <img src={src} alt="" width={22} height={22} decoding="async" />
                      </span>
                    ))}
                  </span>
                  <span className="bento__kicker">{p.kind}</span>
                  <span className="bento__title">{p.title}</span>
                  <span className="bento__desc">{p.result}</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
                </span>
                <Preview p={p} />
              </button>
            )
          })}
        </div>
      </div>

      {open && next && (
        <ProjectModal title={open.title} onClose={close}>
          <ProjectDetail p={open} next={next} onNext={() => show(next)} onBack={close} />
        </ProjectModal>
      )}
    </section>
  )
}
