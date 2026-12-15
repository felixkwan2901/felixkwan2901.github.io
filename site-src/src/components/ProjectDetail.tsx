import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle } from '@/components/slab'
import type { Project } from '@/data/content'

/** What a project card opens: one window, picture on the left, story on the right. */
export default function ProjectDetail({ p, next, onNext, onBack }: { p: Project; next: Project; onNext: () => void; onBack: () => void }) {
  return (
    <div className="ppanel ppanel--window">
      <div className="ppanel__bar">
        <button type="button" className="pdetail__back" onClick={onBack} aria-label="Back to all projects">
          <ArrowLeft size={14} weight="bold" aria-hidden="true" />
          Back
        </button>
        <span className="ppanel__url">
          <span className="ppanel__url-host">kwanfelix.me</span>/projects/#{p.id}
        </span>
        <button type="button" className="ppanel__ext pdetail__next" onClick={onNext} aria-label={`Next project: ${next.title}`}>
          Next project
          <ArrowRight size={13} weight="bold" aria-hidden="true" />
        </button>
      </div>
      {/* Keyed so a new project starts at the top. */}
      <div className="ppanel__scroll" key={p.id} tabIndex={0} aria-label={`${p.title}, details`}>
        <article className="pdetail">
          <div className="pdetail__media">
            <img className="pdetail__img" src={p.image} alt={p.alt} />
            {p.shots?.map((s) => (
              <figure key={s.src} className="pdetail__shot">
                <img className="pdetail__img" src={s.src} alt={s.alt} loading="lazy" />
                <figcaption>{s.cap}</figcaption>
              </figure>
            ))}
            {p.id === 'operations-dashboard' && <p className="pdetail__small">Shown with sample data. No client data is on this website.</p>}
          </div>
          <div className="pdetail__body">
            <span className="pgrid__eyebrow">{p.kind}</span>
            <h2 className="pdetail__title">{p.title}</h2>
            <p className="pdetail__meta">{p.meta}</p>
            <p className="pdetail__result">{p.result}</p>
            <p className="pdetail__text">{p.body}</p>
            {p.before && p.after && (
              <dl className="pdetail__ba">
                <div>
                  <dt>Before</dt>
                  <dd>{p.before}</dd>
                </div>
                <div className="is-after">
                  <dt>After</dt>
                  <dd>{p.after}</dd>
                </div>
              </dl>
            )}
            <h3 className="pdetail__h3">What I did</h3>
            <ul className="pdetail__points" role="list">
              {p.points.map((b) => (
                <li key={b}>
                  <CheckCircle size={17} weight="duotone" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <h3 className="pdetail__h3">Tools and skills</h3>
            <ul className="pdetail__tags" role="list">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.links && (
              <div className="pdetail__links">
                {p.links.map((l, i) => (
                  <a key={l.href} className={`home__cta${i ? ' home__cta--quiet' : ''}`} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}
