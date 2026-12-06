import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { tryoutInfo, tryoutsOpen } from '../data/club'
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

export default function Tryouts() {
  const open = tryoutsOpen()

  return (
    <div>
      <PageHero
        eyebrow={`${tryoutInfo.season} Tryouts · ${tryoutInfo.shortDates}`}
        title={`${tryoutInfo.season} Tryouts`}
        lede={
          open
            ? 'Fill out the quick form to register. All skill levels welcome.'
            : `${tryoutInfo.season} tryouts have wrapped. Follow us on Instagram for the next round.`
        }
      >
        {open && <SignUpButton className="mt-8 text-base w-full sm:w-auto sm:px-10" />}
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="bg-white border border-line p-6 sm:p-8 self-start w-full">
          <h2 className="text-xl mb-5">The Details</h2>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {tryoutInfo.days.map((d) => (
              <div key={d.date} className="bg-court border border-line px-2 py-4 text-center">
                <p className="font-display text-ink-soft text-xs uppercase tracking-wide">{d.weekday}</p>
                <p className="font-mono-num text-navy text-xl sm:text-2xl font-bold mt-1">
                  {d.date.replace('January ', 'Jan ')}
                </p>
              </div>
            ))}
          </div>

          <dl>
            <div className="flex justify-between gap-4 py-3 border-b border-line">
              <dt className="font-display text-xs uppercase tracking-wide text-ink-soft">Time</dt>
              <dd className="text-right font-medium text-navy">{tryoutInfo.time}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="font-display text-xs uppercase tracking-wide text-ink-soft">Location</dt>
              <dd className="text-right font-medium text-navy">{tryoutInfo.location}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-6">
          <img
            src={tryoutsPagePhoto.src}
            alt={tryoutsPagePhoto.alt}
            className="w-full aspect-4/3 object-cover border-4 border-maize"
          />
          <div className="border-l-2 border-maize pl-5">
            <h3 className="text-lg mb-2">All Skill Levels Welcome</h3>
            <p className="text-ink-soft text-sm leading-relaxed">
              Never picked up a paddle? Played competitively for years? Both are
              welcome.
            </p>
          </div>
          <div className="border-l-2 border-maize pl-5">
            <h3 className="text-lg mb-2">What Happens Next</h3>
            <p className="text-ink-soft text-sm leading-relaxed">
              Once you sign up, watch your email for details before tryouts.
            </p>
          </div>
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
