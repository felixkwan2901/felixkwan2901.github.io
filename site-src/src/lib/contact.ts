import { profile } from '@/data/profile'

/**
 * Contact form. Messages go through FormSubmit (formsubmit.co), which emails
 * them to profile.email. GitHub Pages has no server of its own.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

export const MAX_NAME = 80
export const MAX_EMAIL = 254
export const MAX_MESSAGE = 5000

// Built from \u escapes so the source stays pure ASCII.
// Control chars U+0000-U+001F and U+007F; when newlines are allowed, tab,
// LF and CR survive. Zero-width and bidi marks always go.
const CTRL_NO_NL = new RegExp('[\\u0000-\\u001F\\u007F]', 'g')
const CTRL_KEEP_NL = new RegExp('[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F]', 'g')
const ZERO_WIDTH = new RegExp('[\\u200B-\\u200F\\u202A-\\u202E\\u2060\\uFEFF]', 'g')

export function sanitize(input: string, allowNewlines = false): string {
  const controls = allowNewlines ? CTRL_KEEP_NL : CTRL_NO_NL
  return input.replace(controls, '').replace(ZERO_WIDTH, '')
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type Lead = {
  firstName: string
  lastName: string
  email: string
  message: string
  /** Honeypot. Empty for a person; anything else is dropped. */
  website: string
}

/** Read, trim, cap and clean the fields. Returns null if a required field is
 *  missing or the email does not look like one. Last name is optional. */
export function readLead(data: FormData): Lead | null {
  const firstName = sanitize(String(data.get('firstName') ?? '').trim()).slice(0, MAX_NAME)
  const lastName = sanitize(String(data.get('lastName') ?? '').trim()).slice(0, MAX_NAME)
  const email = sanitize(String(data.get('email') ?? '').trim()).slice(0, MAX_EMAIL)
  const message = sanitize(String(data.get('message') ?? '').trim(), true).slice(0, MAX_MESSAGE)
  if (!firstName || !email || !message || !EMAIL_RE.test(email)) return null
  const website = String(data.get('website') ?? '')
  return { firstName, lastName, email, message, website }
}

export class SubmitError extends Error {}

export async function submitLead(lead: Lead): Promise<void> {
  if (lead.website) return // a script filled the hidden field
  const name = `${lead.firstName} ${lead.lastName}`.trim()
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name,
      email: lead.email,
      message: lead.message,
      _subject: 'New message from kwanfelix.me',
      _template: 'box',
    }),
  })
  const body = await res.json().catch(() => null)
  // FormSubmit answers 200 with success "false" when it did not accept the message.
  if (!res.ok || String(body?.success) === 'false') throw new SubmitError(`That did not send. Please email ${profile.email} instead.`)
}
