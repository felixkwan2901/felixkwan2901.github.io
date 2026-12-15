import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle,
  Database,
  FirstAidKit,
  GraduationCap,
  Lightning,
  Megaphone,
  MonitorPlay,
  ShieldCheck,
  Storefront,
  UsersThree,
  Warning,
} from '@/components/slab'
import { JOBS, STUDY } from '@/data/content'

/**
 * Experience: one glass sheet with three bands. The main result at the current
 * job as three wired steps, then six jobs, then study. Facts come from
 * src/data/content.ts.
 */

const STEPS = [
  { index: '01', label: 'Collect', body: 'Job data loads by itself. No more exporting by hand.', Icon: Database, chips: ['Node.js', 'Katipolt', 'Excel'] },
  { index: '02', label: 'Check', body: 'Jobs over budget or losing margin are flagged early.', Icon: Warning, chips: ['Cost vs quote', 'Margin', 'Claims'] },
  { index: '03', label: 'Show', body: 'Owners and managers see every job on one live page.', Icon: MonitorPlay, chips: ['React', 'Cloudflare Workers'] },
]

const JOB_ICONS = [Lightning, FirstAidKit, UsersThree, Storefront, ShieldCheck, Megaphone]

export default function ExperienceGrid() {
  return (
    <section className="pgrid sgrid" aria-labelledby="experience-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Experience</span>
        <h1 className="pgrid__title" id="experience-title">
          From Bandung to Christchurch.
        </h1>
        <p className="pgrid__lede">Marketing, insurance and e‑commerce in Indonesia. Now business systems in New Zealand.</p>
      </header>

      <div className="home__glass sgrid__glass">
        <section className="sgrid__method" aria-labelledby="result-title">
          <div className="sgrid__method-copy">
            <span className="sgrid__method-eyebrow">At Cassidy Davies Electrical</span>
            <h2 className="sgrid__method-title" id="result-title">
              Two days of reports.
              <br />
              <span>Now under an hour.</span>
            </h2>
            <p className="sgrid__method-sub">How the dashboard I built there works, in three steps.</p>
          </div>
          <ol className="sgrid__stages" role="list">
            {STEPS.map((s, i) => (
              <li key={s.index} className="sgrid__stage" style={{ '--i': i } as CSSProperties}>
                <span className="sgrid__stage-ghost" aria-hidden="true">{s.index}</span>
                <span className="sgrid__stage-icon" aria-hidden="true">
                  <s.Icon size={22} weight="duotone" />
                </span>
                <h3 className="sgrid__stage-label">{s.label}</h3>
                <p className="sgrid__stage-body">{s.body}</p>
                <ul className="sgrid__stage-chips" role="list">
                  {s.chips.map((c) => (
                    <li key={c} className="sgrid__stage-chip">{c}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="sgrid__offers" aria-labelledby="jobs-title">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title" id="jobs-title">Where I have worked</h2>
          </div>
          <ul className="bento sgrid__services sgrid__jobs" role="list">
            {JOBS.map((j, i) => {
              const Icon = JOB_ICONS[i]
              return (
                <li key={j.company} className="bento__card sgrid__service">
                  <div className="bento__head">
                    <span className="sgrid__service-top">
                      <span className="bento__icon" aria-hidden="true">
                        <Icon size={20} weight="fill" />
                      </span>
                      <span className="sgrid__chip">{j.note}</span>
                    </span>
                    <h3 className="sgrid__role">{j.role}</h3>
                    <p className="sgrid__company">{j.company}</p>
                    <p className="bento__desc">
                      {j.place} · {j.dates}
                    </p>
                  </div>
                  <ul className="sgrid__bullets" role="list">
                    {j.points.map((b) => (
                      <li key={b} className="sgrid__bullet">
                        <CheckCircle size={15} weight="duotone" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="sgrid__offers" aria-labelledby="study-title" id="study">
          <div className="sgrid__offers-head">
            <h2 className="sgrid__offers-title" id="study-title">What I have studied</h2>
          </div>
          <ul className="bento sgrid__services sgrid__study" role="list">
            {STUDY.map((s) => (
              <li key={s.degree} className="bento__card sgrid__service">
                <div className="bento__head">
                  <span className="sgrid__service-top">
                    <span className="bento__icon" aria-hidden="true">
                      <GraduationCap size={20} weight="fill" />
                    </span>
                    <span className="sgrid__chip">{s.tag}</span>
                  </span>
                  <h3 className="sgrid__role">{s.degree}</h3>
                  <p className="sgrid__company">{s.school}</p>
                  <p className="bento__desc">{s.dates}</p>
                </div>
                <p className="sgrid__study-note">{s.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="sgrid__more">
          <a className="home__cta" href="/cv.pdf" download="Felix-Pratamajaya-Kwan-CV.pdf">
            Download my CV
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
          <Link className="home__cta home__cta--quiet" to="/awards">
            Awards and certificates
          </Link>
        </div>
      </div>
    </section>
  )
}
