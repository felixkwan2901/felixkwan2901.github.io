import { Link } from 'react-router-dom'
import { CaretRight } from '@/components/slab'
import { profile } from '@/data/profile'
import QuickMenu from './QuickMenu'

/**
 * Home on a phone, the parts the rail and the bento carry on a computer:
 *
 *   HomeProfile  photo, name and the QuickMenu (theme + accessibility)
 *   HomeStats    three facts (profile.stats)
 *   HomeExplore  one tile per page in a snap row, then the awards photo
 */

export function HomeProfile() {
  return (
    <header className="hprofile">
      <img className="hprofile__avatar" src={profile.avatarSrc} alt="" width={56} height={56} />
      <div className="hprofile__who">
        <span className="hprofile__name">{profile.name}</span>
        <span className="hprofile__handle">
          {profile.handle} · {profile.role}
        </span>
      </div>
      <QuickMenu className="hprofile__menu" />
    </header>
  )
}

export function HomeStats() {
  return (
    <ul className="hstats" role="list">
      {profile.stats.map(({ value, label, Icon }, i) => (
        <li key={i}>
          <Icon className="hstats__icon" size={18} weight="duotone" aria-hidden="true" />
          <b className="hstats__value">{value}</b>
          <span className="hstats__label">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const TILES = [
  { label: 'Projects', to: '/projects', title: 'Eight real projects', desc: 'Dashboards, consulting and automation.', img: '/img/explore-projects.webp' },
  { label: 'Experience', to: '/experience', title: 'Jobs and study', desc: 'New Zealand and Indonesia.', img: '/img/explore-experience.webp' },
  { label: 'Awards', to: '/awards', title: 'Three trading awards', desc: 'Plus certificates and volunteer work.', img: '/img/explore-awards.webp' },
  { label: 'About', to: '/about', title: `Hi, I’m ${profile.firstName}.`, desc: 'From Bandung to Christchurch.', img: '/img/explore-about.webp' },
] as const

export function HomeExplore() {
  return (
    <>
      <div className="hsec">
        <h2 className="hsec__title">Explore</h2>
      </div>
      <ul className="htiles" role="list">
        {TILES.map((t, i) => (
          <li key={t.to}>
            <Link to={t.to} className="htile">
              <span className="htile__media">
                <img className="htile__img" src={t.img} alt="" width={1040} height={528} loading="lazy" />
              </span>
              <span className="htile__body">
                <span className="htile__n">
                  0{i + 1} {t.label}
                </span>
                <span className="htile__title">{t.title}</span>
                <span className="htile__desc">{t.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hsec">
        <h2 className="hsec__title">
          <Link to="/awards" className="hsec__link">
            Awards
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </h2>
      </div>
      <Link to="/awards" className="hproof">
        <span className="hproof__stage">
          <img src="/trading.webp" alt="Three winners holding certificates at the UC Trading Competition 2025" loading="lazy" style={{ objectPosition: '50% 62%' }} />
        </span>
        <span className="hproof__copy">
          <span className="hproof__title">1st place, UC Trading Competition 2025</span>
          <span className="hproof__meta">Grew a simulated $100,000 portfolio to $680,000</span>
        </span>
      </Link>
    </>
  )
}
