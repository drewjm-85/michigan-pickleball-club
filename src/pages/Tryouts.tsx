import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { clubEmail, tryoutInfo, tryoutsOpen } from '../data/club'
import { tryoutsPagePhoto } from '../data/gallery'

function SignUpButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={tryoutInfo.signupUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block text-center bg-maize text-navy font-display uppercase tracking-wide px-6 py-4 hover:bg-maize-soft transition-colors ${className}`}
    >
      Sign Up for Tryouts →
    </a>
  )
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-3 border-b border-line last:border-0">
      <dt className="font-display text-xs uppercase tracking-wide text-ink-soft shrink-0 pt-0.5">{label}</dt>
      <dd className="text-right font-medium text-navy">{children}</dd>
    </div>
  )
}

function InfoBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-l-2 border-maize pl-5">
      <h3 className="text-lg mb-2">{title}</h3>
      <div className="text-ink-soft text-sm leading-relaxed flex flex-col gap-2">{children}</div>
    </div>
  )
}

const smsHref = `sms:${tryoutInfo.lateSignupPhone.replace(/-/g, '')}`

export default function Tryouts() {
  const open = tryoutsOpen()

  return (
    <div>
      <PageHero
        eyebrow={`${tryoutInfo.season} Tryouts · ${tryoutInfo.shortDates}`}
        title={`${tryoutInfo.season} Tryouts`}
        lede={
          open
            ? 'Open to all UM students, every skill level. Fill out the quick form to register.'
            : `${tryoutInfo.season} tryouts have wrapped. Follow us on Instagram for the next round.`
        }
      >
        {open && (
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <SignUpButton className="text-base w-full sm:w-auto sm:px-10" />
            <p className="text-white/80 text-sm">
              Sign up by <span className="text-maize font-semibold">{tryoutInfo.signupDeadline}</span>
            </p>
          </div>
        )}
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-6 self-start w-full">
          <div className="bg-white border border-line p-6 sm:p-8">
            <h2 className="text-xl mb-1">Round 1</h2>
            <p className="text-ink-soft text-sm mb-5">Choose one night.</p>

            <div className="grid grid-cols-2 gap-8 mb-6">
              {tryoutInfo.days.map((d, i) => (
                <div key={d.date} className="relative bg-court border border-line px-2 py-4 text-center">
                  {i > 0 && (
                    <span className="absolute -left-4 top-1/2 -translate-y-1/2 -translate-x-1/2 text-ink-soft font-display text-xs uppercase px-1">
                      or
                    </span>
                  )}
                  <p className="font-display text-ink-soft text-xs uppercase tracking-wide">{d.weekday}</p>
                  <p className="font-mono-num text-navy text-2xl font-bold mt-1">{d.date}</p>
                  <p className="text-ink-soft text-xs mt-1">{tryoutInfo.time}</p>
                </div>
              ))}
            </div>

            <dl>
              <InfoRow label="Location">{tryoutInfo.location}</InfoRow>
              <InfoRow label="Cost">
                {tryoutInfo.cost}
                <span className="block text-ink-soft text-xs font-normal mt-0.5">
                  Covers the courts at Varsity Pickleball
                </span>
              </InfoRow>
              <InfoRow label="Sign up by">{tryoutInfo.signupDeadline}</InfoRow>
              <InfoRow label="Callbacks">{tryoutInfo.callbacks}</InfoRow>
            </dl>
          </div>

          <div className="bg-white border border-line p-6 flex flex-col gap-4 text-sm leading-relaxed">
            <p>
              <span className="font-semibold text-navy">Can't make either night?</span>{' '}
              <a href={`mailto:${clubEmail}`} className="text-navy underline underline-offset-2 break-all">
                Email us
              </a>
              .
            </p>
            <p>
              <span className="font-semibold text-navy">Missed the deadline?</span>{' '}
              Text{' '}
              <a href={smsHref} className="text-navy underline underline-offset-2 whitespace-nowrap">
                {tryoutInfo.lateSignupPhone}
              </a>
              . Late sign-ups are {tryoutInfo.lateCost} and spots aren't guaranteed.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <img
            src={tryoutsPagePhoto.src}
            alt={tryoutsPagePhoto.alt}
            className="w-full aspect-4/3 object-cover border-4 border-maize"
          />
          <InfoBlock title="Who Can Try Out">
            <p>
              Any UM student enrolled in at least 6 credits. Undergrad and grad
              students are both welcome.
            </p>
          </InfoBlock>
          <InfoBlock title="How Round 1 Works">
            <p>
              Round robin, with at least 4 games per person depending on
              headcount. We rank players by average point differential across
              their games, adjusted for their partners' differentials so a
              stronger or weaker partner doesn't skew your result.
            </p>
          </InfoBlock>
          <InfoBlock title="It's Supposed to Be Fun">
            <p>
              Tryouts are a fun night whatever your skill level. If you're
              interested, sign up!
            </p>
          </InfoBlock>
          <div className="bg-navy text-white p-5">
            <p className="font-display text-maize text-xs uppercase tracking-wide mb-2">
              Questions?
            </p>
            <p className="text-white/80 text-sm leading-relaxed normal-case font-body">
              See the{' '}
              <Link to="/contact" className="underline underline-offset-2">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
