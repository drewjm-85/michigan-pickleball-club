import type { ReactNode } from 'react'
import PageHero from '../components/PageHero'
import { clubEmail, tryoutInfo, tryoutsOpen } from '../data/club'
import { tryoutsPagePhoto } from '../data/gallery'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 border-b border-line">
      <dt className="font-display text-sm uppercase tracking-wide text-ink-soft">{label}</dt>
      <dd className="text-navy">{children}</dd>
    </div>
  )
}

const linkClass = 'text-navy underline underline-offset-2 decoration-maize decoration-2 hover:decoration-navy'

export default function Tryouts() {
  const open = tryoutsOpen()
  const [first, second] = tryoutInfo.days

  return (
    <div>
      <PageHero
        eyebrow="Winter 2027"
        title={`${tryoutInfo.season} Tryouts`}
        lede={
          open
            ? undefined
            : `${tryoutInfo.season} tryouts are over. Follow us on Instagram to hear about the next ones.`
        }
      >
        {open && (
          <div className="mt-6">
            <p className="font-display uppercase text-white text-2xl sm:text-3xl tracking-wide">
              {first.weekday}, {first.date} <span className="text-maize">or</span> {second.weekday}, {second.date}
            </p>
            <p className="mt-3 text-white/80 text-lg leading-relaxed max-w-2xl">
              {tryoutInfo.time} at {tryoutInfo.location}. <strong className="text-white font-semibold">You only need to come to one night.</strong>{' '}
              Tryouts are fun no matter your skill level, so if you're interested, sign up.
            </p>
          </div>
        )}
        {open && (
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={tryoutInfo.signupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-maize text-navy font-display uppercase tracking-wide px-8 py-3.5 text-center hover:bg-maize-soft transition-colors"
            >
              Sign Up
            </a>
            <p className="text-white/70 text-sm">Sign-ups close {tryoutInfo.signupDeadline}.</p>
          </div>
        )}
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <dl className="border-t border-line">
            <Row label="Tryouts">
              {first.weekday}, {first.date} or {second.weekday}, {second.date}, {tryoutInfo.time}.
              <span className="block text-ink-soft text-sm mt-1">You only need to come to one night.</span>
            </Row>
            <Row label="Callbacks">{tryoutInfo.callbacks}</Row>
            <Row label="Location">{tryoutInfo.location}</Row>
            <Row label="Cost">
              {tryoutInfo.cost}, which covers court time.
              <span className="block text-ink-soft text-sm mt-1">
                {tryoutInfo.lateCost} if you sign up after the deadline.
              </span>
            </Row>
            <Row label="Deadline">{tryoutInfo.signupDeadline}</Row>
          </dl>

          <div className="mt-8 text-ink-soft leading-relaxed flex flex-col gap-3 max-w-xl">
            <p>
              Can't make either night? Email us at{' '}
              <a href={`mailto:${clubEmail}`} className={linkClass}>
                {clubEmail}
              </a>
              .
            </p>
            <p>
              Past the deadline? Text{' '}
              <a href={`sms:${tryoutInfo.lateSignupPhone.replace(/-/g, '')}`} className={`${linkClass} whitespace-nowrap`}>
                {tryoutInfo.lateSignupPhone}
              </a>
              . Spots aren't guaranteed after the deadline.
            </p>
          </div>
        </div>

        <img
          src={tryoutsPagePhoto.src}
          alt={tryoutsPagePhoto.alt}
          className="w-full aspect-square object-cover object-top"
        />
      </section>
    </div>
  )
}
