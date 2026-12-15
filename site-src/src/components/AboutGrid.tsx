import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { DownloadSimple, GraduationCap, MapPin } from '@/components/slab'
import { profile } from '@/data/profile'

/**
 * About: one glass sheet, two columns. Who Felix is and the four things he
 * does (each led by the marks of its tools) on the left, the portrait on the
 * right. Sized to the panel, so nothing here scrolls on a computer.
 */

const T = (file: string, name: string) => ({ src: file, name })
const CAPABILITIES = [
  {
    index: '01',
    title: 'Dashboards and reports',
    marks: [T('/tools/_microsoft-power-bi.svg', 'Power BI'), T('/tools/_tableau-mark.svg', 'Tableau'), T('/tools/_microsoft-excel.svg', 'Excel')],
  },
  {
    index: '02',
    title: 'Data cleaning and analysis',
    marks: [T('/tools/_sql.svg', 'SQL'), T('/tools/_python.svg', 'Python')],
  },
  {
    index: '03',
    title: 'Web apps and automation',
    marks: [
      T('/tools/_react.svg', 'React'),
      T('/tools/_javascript.svg', 'JavaScript'),
      T('/icons/ai/nodedotjs.svg', 'Node.js'),
      T('/icons/ai/cloudflare.svg', 'Cloudflare'),
      T('/icons/ai/github.svg', 'GitHub'),
    ],
  },
  {
    index: '04',
    title: 'Business systems and design',
    marks: [T('/tools/_servicenow.svg', 'ServiceNow'), T('/tools/_microsoft-mark.svg', 'Microsoft 365'), T('/tools/_figma.svg', 'Figma')],
  },
]

export default function AboutGrid() {
  return (
    <section className="pgrid agrid" aria-labelledby="about-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">About</span>
        <h1 className="pgrid__title" id="about-title">
          {`Hi, I’m ${profile.firstName}.`}
        </h1>
        <p className="pgrid__lede">Business and data analyst in Christchurch, New Zealand.</p>
      </header>

      <div className="home__glass agrid__glass">
        <div className="agrid__copy">
          <p className="agrid__lead">
            I turn business data into live dashboards.
            <span> So people can decide faster.</span>
          </p>

          <p className="agrid__note">
            At <strong>Cassidy Davies Electrical</strong> I built a live operations dashboard that cut a two-day report to under an hour. I
            have also advised Syft Technologies on entering China and Fuel50 on AI-era pricing. Before New Zealand, I worked in Indonesia in
            marketing, insurance and e-commerce. I speak English (IELTS 7.0) and Bahasa Indonesia.
          </p>

          <ul className="agrid__caps" role="list">
            {CAPABILITIES.map((c) => (
              <li key={c.index} className="agrid__cap">
                <span className="agrid__cap-marks">
                  {c.marks.map((m, i) => (
                    <span key={m.name} className="agrid__mark" style={{ '--i': c.marks.length - i } as CSSProperties}>
                      <img src={m.src} alt={m.name} loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="agrid__cap-title">{c.title}</span>
                <span className="agrid__cap-index" aria-hidden="true">
                  {c.index}
                </span>
              </li>
            ))}
          </ul>

          <div className="agrid__bar">
            <Link className="agrid__cell" to="/experience#study">
              <span className="agrid__cell-mark">
                <GraduationCap size={17} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Master of Business Information Systems</span>
                <span className="agrid__cell-meta">Major in Business Analytics, Distinction</span>
              </span>
            </Link>

            <span className="agrid__cell">
              <span className="agrid__cell-mark">
                <MapPin size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">{profile.location}</span>
                <span className="agrid__cell-meta">Open to full-time roles</span>
              </span>
            </span>

            <a className="agrid__cell agrid__cell--wide" href="/cv.pdf" download="Felix-Pratamajaya-Kwan-CV.pdf">
              <span className="agrid__cell-mark">
                <DownloadSimple size={17} weight="bold" aria-hidden="true" />
              </span>
              <span className="agrid__cell-copy">
                <span className="agrid__cell-title">Download my CV</span>
                <span className="agrid__cell-meta">PDF</span>
              </span>
            </a>
          </div>
        </div>

        <div className="agrid__portrait">
          <img src={profile.hero.portraitSrc} alt={profile.hero.portraitAlt} decoding="async" width={800} height={1418} />
        </div>
      </div>
    </section>
  )
}
