import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/slab'
import { profile } from '@/data/profile'
import ToolsMarquee from './ToolsMarquee'
import HomeBento from './HomeBento'
import Loop3D from './Loop3D'
import { HomeProfile, HomeStats, HomeExplore } from './HomeMobile'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useIsPhone } from '@/hooks/useMediaQuery'

/**
 * Home. One viewport on a computer, no scroll:
 *
 *   head       headline, lede and buttons beside the 3D loop (papers become a
 *              live dashboard)
 *   tools      "Tools I work with" beside the marquee
 *   showcase   the bento, one card per page (HomeBento)
 *
 * On a phone it is an app screen: profile header, headline, the loop, three
 * facts, then a row of tiles (HomeMobile).
 *
 * `.home__title` is also the intro's landing target: IntroOverlay measures it
 * and flies its copy into this exact rect.
 */
export default function Home() {
  useScrollReveal()
  const phone = useIsPhone()
  const { displayName, hero } = profile

  return (
    <section className="home" aria-labelledby="home-title">
      {phone && <HomeProfile />}

      <div className="home__head home__head--3d">
        <div className="home__words">
          <h1 className="home__title" id="home-title">
            <span className="home__line">{displayName.line1}</span>{' '}
            <span className="home__line">{displayName.line2}</span>
          </h1>
          <p className="home__lede">{hero.body}</p>
          <div className="home__ctas">
            <Link className="home__cta" to="/projects">
              See my projects
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </Link>
            <Link className="home__cta home__cta--quiet" to="/contact">
              Get in touch
            </Link>
          </div>
        </div>
        <Loop3D
          name="reports-to-dashboard"
          label="3D animation: paper reports fly off a pile and become a live dashboard"
          width={1120}
          height={630}
          className="home__3d"
        />
        {phone && <HomeStats />}
      </div>

      <div className="home__glass home__glass--tools">
        <div className="home__tools">
          <div className="home__tools-head">
            <span className="home__tools-eyebrow">Skills</span>
            <h2 className="home__tools-label">Tools I work with</h2>
          </div>
          <ToolsMarquee />
        </div>
      </div>

      {phone ? (
        <HomeExplore />
      ) : (
        <div className="home__glass home__glass--showcase">
          <div className="home__showcase">
            <HomeBento />
          </div>
        </div>
      )}
    </section>
  )
}
