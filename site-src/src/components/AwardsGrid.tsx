import { ArrowUpRight, Certificate, Medal, Trophy } from '@/components/slab'
import { AWARDS, CERTIFICATES, VOLUNTEER } from '@/data/content'
import Loop3D from './Loop3D'

/**
 * Awards: the photo and the three awards on one sheet, then certificates and
 * volunteer work. This page scrolls. Facts come from src/data/content.ts.
 */
export default function AwardsGrid() {
  return (
    <section className="pgrid tgrid" aria-labelledby="awards-title">
      <header className="pgrid__head tgrid__head">
        <div className="tgrid__head-text">
          <span className="pgrid__eyebrow">Awards</span>
          <h1 className="pgrid__title" id="awards-title">
            Three trading awards in two years.
          </h1>
          <p className="pgrid__lede">
            Two first places and one second place. Then my <a href="#certificates">certificates</a> and{' '}
            <a href="#volunteer">volunteer work</a>.
          </p>
        </div>
        <Loop3D name="trophy" label="3D animation: a gold trophy turning" width={480} height={480} className="tgrid__3d" />
      </header>

      <div className="home__glass tgrid__glass">
        <figure className="tgrid__reel">
          <div className="tgrid__stage">
            <img className="tgrid__cover-img" src="/trading.webp" alt="Felix and two other winners holding certificates at the 2025 UC Trading Competition" />
            <span className="tgrid__cover-shade" aria-hidden="true" />
            <figcaption className="tgrid__cover-meta">
              <span className="tgrid__cover-kicker">2025 UC Trading Competition</span>
              <span className="tgrid__cover-sub">Winners with their certificates, I am in the middle</span>
            </figcaption>
          </div>
        </figure>

        <ol className="tgrid__clients" role="list">
          {AWARDS.map((a) => (
            <li key={a.title} className="tgrid__client">
              <span className="tgrid__client-ghost" aria-hidden="true">{a.medal}</span>
              <span className={`tgrid__client-mark medal medal--${a.medal}`} aria-hidden="true">
                {a.medal === 1 ? <Trophy size={26} weight="duotone" /> : <Medal size={26} weight="duotone" />}
              </span>
              <div className="tgrid__client-body">
                <div className="tgrid__client-head">
                  <h2 className="tgrid__client-name">{a.title}</h2>
                  <span className="tgrid__client-role">
                    {a.place}, {a.when}
                  </span>
                </div>
                <p className="tgrid__client-daily">{a.text}</p>
                <p className="tgrid__client-host">{a.host}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <section className="home__glass" id="certificates" aria-labelledby="certificates-title">
        <div className="sgrid__offers-head">
          <h2 className="sgrid__offers-title" id="certificates-title">Certificates</h2>
        </div>
        <ul className="certs" role="list">
          {CERTIFICATES.map((c) => (
            <li key={c.name} className="cert">
              <span className="cert__mark" aria-hidden="true">
                {c.mark ? <img src={c.mark} alt="" width={26} height={26} loading="lazy" /> : <Certificate size={24} weight="duotone" />}
              </span>
              <div className="cert__text">
                <h3 className="cert__name">{c.name}</h3>
                <p className="cert__by">{[c.by, c.when].filter(Boolean).join(', ')}</p>
              </div>
              {c.href && (
                <a className="cert__link" href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`Check the ${c.name} certificate`}>
                  Verify
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="home__glass" id="volunteer" aria-labelledby="volunteer-title">
        <div className="sgrid__offers-head">
          <h2 className="sgrid__offers-title" id="volunteer-title">Volunteer work</h2>
        </div>
        <ul className="vols" role="list">
          {VOLUNTEER.map((v) => (
            <li key={v.org} className="vol">
              <div className="vol__media">
                <img src={v.image} alt={v.alt} loading="lazy" decoding="async" style={{ objectPosition: v.pos }} />
              </div>
              <div className="vol__text">
                <span className="bento__kicker">{v.when}</span>
                <h3 className="vol__role">{v.role}</h3>
                <p className="vol__org">{v.org}</p>
                <p className="vol__desc">{v.text}</p>
                {v.href && (
                  <a className="cert__link" href={v.href} target="_blank" rel="noopener noreferrer" aria-label={`Read the LinkedIn post about ${v.org}`}>
                    Read the post
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
