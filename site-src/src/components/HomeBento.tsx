import type React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  FolderOpen,
  User,
  Code,
  Medal,
  Briefcase,
  Trophy,
  AppWindow,
  DeviceMobile,
  InstagramLogo,
  GameController,
  Bread,
  ChartBar,
  SealCheck,
  Lightning,
  FirstAidKit,
  GraduationCap,
  Storefront,
  ShieldCheck,
} from '@/components/slab'
import { AWARDS, JOBS, PROJECTS } from '@/data/content'

/**
 * Home's showcase: one card per page, each a link, each built from the same
 * records the pages show in full (src/data/content.ts). Motion is
 * transform-only on a clipped inner track, so a card never adds height.
 */

const PROJECT_SHOTS = PROJECTS.map((p) => p.image)

const JOB_ICONS = [Lightning, FirstAidKit, GraduationCap, Storefront, ShieldCheck]

// Three photos, fanned.
const PHOTOS = ['/ph2.webp', '/felix.webp', '/ph3.webp']

const APPS = [
  { name: 'Ops dashboard', live: true, Icon: AppWindow },
  { name: 'CDE Field', live: false, Icon: DeviceMobile },
  { name: 'diam.dan.percaya', live: true, Icon: InstagramLogo },
  { name: 'Stand Firm', live: true, Icon: GameController },
  { name: 'Roti Hidup', live: true, Icon: Bread },
  { name: 'Road Safety', live: true, Icon: ChartBar },
]

function CardHead({
  Icon,
  title,
  desc,
}: {
  Icon: typeof FolderOpen
  title: string
  desc: string
}) {
  return (
    <header className="bento__head">
      <span className="bento__label">
        <span className="bento__icon">
          <Icon size={20} weight="fill" aria-hidden="true" />
        </span>
        <h3 className="bento__title">{title}</h3>
      </span>
      <p className="bento__desc">{desc}</p>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
    </header>
  )
}

export default function HomeBento() {
  const toolRows = [APPS.slice(0, 3), APPS.slice(3)]

  return (
    <nav className="bento" aria-label="Explore the portfolio">
      {/* Projects: the screenshots drift upward on a looped track. */}
      <Link to="/projects" className="bento__card bento__card--projects">
        <CardHead Icon={FolderOpen} title="Projects" desc="Dashboards, consulting and automation." />
        <div className="bento__media bento__reel" aria-hidden="true">
          <div className="bento__reel-track">
            {[...PROJECT_SHOTS, ...PROJECT_SHOTS].map((f, i) => (
              <span key={i} className="bento__shot">
                <img src={f} alt="" loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* About: a fanned stack of photos. */}
      <Link to="/about" className="bento__card bento__card--about">
        <CardHead Icon={User} title="About" desc="From Bandung to Christchurch." />
        <div className="bento__media bento__fan" aria-hidden="true">
          {PHOTOS.map((src, i) => (
            <span key={src} className="bento__photo" style={{ ['--i' as string]: i }}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </Link>

      {/* Apps: two chip rows scrolling against each other. */}
      <Link to="/projects" className="bento__card bento__card--ai">
        <CardHead Icon={Code} title="Apps" desc="Apps, games and tools I built." />
        <div className="bento__media bento__chips" aria-hidden="true">
          {toolRows.map((row, r) => (
            <div key={r} className="bento__chip-row" data-dir={r ? 'right' : 'left'}>
              <div className="bento__chip-track">
                {[...row, ...row].map((n, i) => (
                  <span key={`${n.name}-${i}`} className="bento__chip" data-status={n.live ? 'Live' : 'Prototype'}>
                    <n.Icon size={15} weight="duotone" />
                    {n.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Link>

      {/* Certificates: the newest one, on its plate. */}
      <Link to="/awards#certificates" className="bento__card bento__card--creds">
        <CardHead Icon={Medal} title="Certificates" desc="Microsoft, McKinsey, CFA Institute, Oracle." />
        <div className="bento__media bento__badge" aria-hidden="true">
          <span className="bento__badge-ring">
            <img src="/tools/_microsoft-mark.svg" alt="" width={72} height={72} />
          </span>
          <span className="bento__badge-tag">
            <SealCheck size={14} weight="fill" />
            AI Business Professional
          </span>
        </div>
      </Link>

      {/* Experience: the last five jobs as a compact index. */}
      <Link to="/experience" className="bento__card bento__card--services">
        <CardHead Icon={Briefcase} title="Experience" desc="New Zealand and Indonesia." />
        <ul className="bento__media bento__offers" role="list">
          {JOBS.slice(0, 5).map(({ company, role }, i) => {
            const Icon = JOB_ICONS[i]
            return (
            <li key={company} className="bento__offer" style={{ '--i': i } as React.CSSProperties}>
              <span className="bento__offer-tile">
                <Icon size={15} weight="duotone" aria-hidden="true" />
              </span>
              <span className="bento__offer-text">
                <span className="bento__offer-title">{company}</span>
                <span className="bento__offer-note">{role}</span>
              </span>
              <span className="bento__offer-num" aria-hidden="true">
                0{i + 1}
              </span>
            </li>
            )
          })}
        </ul>
      </Link>

      {/* Awards: three cards drifting up a clipped column. */}
      <Link to="/awards" className="bento__card bento__card--quotes">
        <CardHead Icon={Trophy} title="Awards" desc="Three trading competition awards." />
        <div className="bento__media bento__reviews" aria-hidden="true">
          <div className="bento__reviews-track">
            {[...AWARDS, ...AWARDS].map((c, i) => (
              <span key={i} className="bento__review">
                <span className="bento__review-top">
                  <Medal size={14} weight="fill" />
                  <b>{c.place}</b>
                </span>
                <span className="bento__review-role">{c.title}</span>
                <span className="bento__review-work">{c.tags[0] === 'NZ$1,000 prize' ? 'NZ$1,000 prize, ' : ''}{c.when}</span>
              </span>
            ))}
          </div>
        </div>
      </Link>
    </nav>
  )
}
