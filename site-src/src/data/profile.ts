/**
 * Who Felix is: name, photo, links, email and the Home headline.
 * Projects, jobs, study, awards and certificates live in content.ts.
 */

import { Timer, Trophy, FolderOpen, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Felix Kwan',
  firstName: 'Felix',
  handle: 'Business & Data Analyst',
  role: 'Christchurch, New Zealand',
  avatarSrc: '/felix-head.webp',
  email: 'kwanfelixp@gmail.com',
  location: 'Christchurch, New Zealand',
  stats: [
    { value: '2 days', label: 'cut to under 1 hour', Icon: Timer },
    { value: '3', label: 'trading awards', Icon: Trophy },
    { value: '8', label: 'projects', Icon: FolderOpen },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'I turn business data', line2: 'into live dashboards.' },
  hero: {
    body: 'At Cassidy Davies Electrical, I cut a two-day report to under an hour. I’m ready to do the same for your team.',
    portraitSrc: '/felix-cutout.webp',
    portraitAlt: 'Felix Kwan in a dark blazer and white shirt',
  },
  socials: [
    { label: 'GitHub profile', href: 'https://github.com/felixkwan2901', iconPath: '/icons/github.svg' },
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/kwanfelix/', iconPath: '/icons/linkedin.svg' },
    { label: 'Email', href: 'mailto:kwanfelixp@gmail.com', iconPath: '/icons/mail.svg' },
  ],
}
