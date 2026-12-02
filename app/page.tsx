import type { Metadata } from 'next'
import Image from 'next/image'
import { homepageMetadata } from './metadata'
import ChaosQuiz from '@/components/ChaosQuiz'

export const metadata: Metadata = homepageMetadata

const CheckIcon = () => (
  <svg className="hero-check-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="9" fill="var(--wine)" />
    <path d="M4.5 9.5L7.5 12.5L13.5 6.5" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function HomePage() {
  return (
    <main>
      {/* ============== HERO ============== */}
      <section className="hero hero-video">
        <video
          className="hero-bg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-copy hero-copy-center">
            <h1 className="hero-moody-h1">
              <span className="hero-moody-line1">the mental load,</span>
              <span className="hero-moody-line2">managed.</span>
            </h1>
            <p className="hero-moody-p">
              Appointments, immunisations, naps and the little firsts. PAM holds it all, so you don&apos;t have to.
            </p>
            <div className="hero-moody-buttons">
              <a href="https://apps.apple.com/au/app/parental-admin-manager/id6780860987" target="_blank" rel="noreferrer" className="hero-moody-btn hero-moody-btn--ivory">
                Get PAM free
              </a>
              <a href="#hero-split" className="hero-moody-btn hero-moody-btn--buttermilk">
                Take a peek inside
              </a>
            </div>
          </div>
        </div>
        <a href="#hero-split" className="scroll-down" aria-label="Scroll to next section">
          Scroll down
        </a>
      </section>

      {/* ============== TICKER BAND ============== */}
      <div className="ticker-band" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((i) => (
            <span key={i} className="ticker-items">
              <span className="ticker-word">admin.</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word">milestones.</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word">memories.</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word ticker-word--bold">loved by aussie parents</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word">admin.</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word">milestones.</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word">memories.</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-word ticker-word--bold">loved by aussie parents</span>
              <span className="ticker-sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ============== HERO SPLIT ============== */}
      <section className="hero-split" id="hero-split">
        <div className="container">
          <div className="hero-split-inner">
            <div className="hero-split-copy">
              <span className="eyebrow">It starts with PAM.</span>
              <h1 className="hero-split-h1">PAM is <em>free</em><br />to get <em>started.</em></h1>
              <p className="hero-split-sub">The admin, milestones and memories of family life, finally out of your head.</p>
              <ul className="hero-checklist">
                <li><CheckIcon />A Smart Checklist that knows what&apos;s due, and lets you delegate tasks to your partner or a carer</li>
                <li><CheckIcon />Track feeds, sleep and nappies in one tap</li>
                <li><CheckIcon />Nap predictions so you can actually plan your day</li>
                <li><CheckIcon />Voice Command: hold, talk, done. PAM turns it into a task or record</li>
                <li><CheckIcon />A baby book that builds itself, with milestones, photos, letters and voice notes</li>
                <li><CheckIcon />Australian guides for every stage, tailored to your state</li>
              </ul>
              <a
                href="https://apps.apple.com/au/app/parental-admin-manager/id6780860987"
                target="_blank"
                rel="noreferrer"
                className="appstore-badge hero-appstore-badge"
                aria-label="Download PAM on the App Store"
              >
                <svg width="18" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span className="appstore-badge-text">
                  <span className="appstore-badge-sub">Download on the</span>
                  <span className="appstore-badge-main">App Store</span>
                </span>
              </a>
            </div>
            <div className="hero-phones">
              <div className="hero-phone-img hero-phone-img--left">
                <Image src="/phone-health.png" alt="PAM Health" width={383} height={759} style={{width:'100%',height:'auto',display:'block'}} />
              </div>
              <div className="hero-phone-img hero-phone-img--center">
                <Image src="/phone-checklist-new.png" alt="PAM Smart Checklist" width={383} height={759} style={{width:'100%',height:'auto',display:'block'}} priority />
              </div>
              <div className="hero-phone-img hero-phone-img--right">
                <Image src="/phone-growth.png" alt="PAM Growth Tracker" width={383} height={759} style={{width:'100%',height:'auto',display:'block'}} />
              </div>
            </div>
          </div>
        </div>
      </section>

{/* ============== CHAOS QUIZ ============== */}
      <ChaosQuiz />

      {/* ============== PAM PROMISE ============== */}
      <section className="pam-promise">
        <div className="pam-wrap pam-promise__inner">
          <div className="pam-promise__text">
            <div className="pam-cap pam-promise__label">The PAM promise</div>
            <p className="pam-promise__line1">You carry <i>enough</i>.</p>
            <p className="pam-promise__line2">Let PAM <i>carry</i> the rest.</p>
          </div>
          <ul className="pam-promise__list">
            <li><span className="pam-wide">Tracker</span><span>feeds, sleep, nappies</span></li>
            <li><span className="pam-wide">Family Hub</span><span>Medicare, allergies, GP</span></li>
            <li><span className="pam-wide">Memories</span><span>a book that writes itself</span></li>
            <li><span className="pam-wide">Guides</span><span>Australian, by state</span></li>
          </ul>
        </div>
      </section>

      {/* ============== YOUR DAY, LIGHTER ============== */}
      <section id="day" className="pam-day">
        <div className="pam-wrap">
          <h2 className="pam-day__title">Your day, <i>lighter.</i></h2>
        </div>
        <div className="pam-day__grid">
          <a href="#d-morning" className="pam-day__card">
            <Image src="/daily-morning.jpg" alt="Mum lifting her baby up in the garden" fill style={{objectFit:'cover'}} />
            <div className="pam-day__caption"><span className="pam-wide">07:00</span><em>A clear start</em></div>
          </a>
          <a href="#d-midday" className="pam-day__card">
            <Image src="/daily-midday.jpg" alt="Mum cradling her baby in the sun" fill style={{objectFit:'cover',objectPosition:'62% center'}} />
            <div className="pam-day__caption"><span className="pam-wide">11:00</span><em>A shared pause</em></div>
          </a>
          <a href="#d-afternoon" className="pam-day__card">
            <Image src="/daily-afternoon.jpg" alt="Mum carrying her baby outside" fill style={{objectFit:'cover'}} />
            <div className="pam-day__caption"><span className="pam-wide">15:00</span><em>The week, in hand</em></div>
          </a>
          <a href="#d-evening" className="pam-day__card">
            <Image src="/daily-evening.jpg" alt="Mum and baby in a sunlit doorway" fill style={{objectFit:'cover'}} />
            <div className="pam-day__caption"><span className="pam-wide">20:00</span><em>A soft landing</em></div>
          </a>
          <a href="#d-everyday" className="pam-day__card">
            <Image src="/daily-everyday.jpg" alt="Mum lifting her baby by the washing line" fill style={{objectFit:'cover'}} />
            <div className="pam-day__caption"><span className="pam-wide">All day</span><em>Your story, gathering</em></div>
          </a>
        </div>
      </section>

      {/* ============== YOUR DAY, IN DETAIL ============== */}
      <section className="pam-wrap pam-detail">
        <h2 className="pam-detail__title">Your day, in detail.</h2>

        <div id="d-morning" className="pam-detail__row">
          <div className="pam-detail__photo">
            <Image src="/daily-morning.jpg" alt="Mum lifting her baby up in the garden" fill style={{objectFit:'cover'}} />
            <span className="pam-wide">Morning</span>
          </div>
          <div className="pam-detail__panel pam-panel--wine">
            <div className="pam-cap pam-detail__meta"><span>No. 01</span><span>Smart Checklist</span></div>
            <div><h3>A <i>clear start</i></h3><p>Wake to a day already laid out &ndash; what&apos;s due, what&apos;s done, who needs what. The remembering&apos;s handled, so you can simply be present.</p></div>
            <a href="#day" className="pam-cap pam-detail__back">↑ Back to your day</a>
          </div>
        </div>

        <div id="d-midday" className="pam-detail__row pam-detail__row--flip">
          <div className="pam-detail__photo">
            <Image src="/daily-midday.jpg" alt="Mum cradling her baby in the sun" fill style={{objectFit:'cover',objectPosition:'62% center'}} />
            <span className="pam-wide">Midday</span>
          </div>
          <div className="pam-detail__panel pam-panel--butter">
            <div className="pam-cap pam-detail__meta"><span>No. 02</span><span>Tracker</span></div>
            <div><h3>A <i>shared pause</i></h3><p>While bub naps, a few taps keep the day captured &ndash; a feed here, a sleep there. Your partner sees every entry, so you&apos;re never the only one keeping track.</p></div>
            <a href="#day" className="pam-cap pam-detail__back">↑ Back to your day</a>
          </div>
        </div>

        <div id="d-afternoon" className="pam-detail__row">
          <div className="pam-detail__photo">
            <Image src="/daily-afternoon.jpg" alt="Mum carrying her baby outside" fill style={{objectFit:'cover'}} />
            <span className="pam-wide">Afternoon</span>
          </div>
          <div className="pam-detail__panel pam-panel--beige">
            <div className="pam-cap pam-detail__meta"><span>No. 03</span><span>Calendar</span></div>
            <div><h3>The <i>week, in hand</i></h3><p>As the afternoon softens, look to what&apos;s coming &ndash; the next check-up, an appointment, a reminder you set weeks ago. Tomorrow arrives already handled.</p></div>
            <a href="#day" className="pam-cap pam-detail__back">↑ Back to your day</a>
          </div>
        </div>

        <div id="d-evening" className="pam-detail__row pam-detail__row--flip">
          <div className="pam-detail__photo">
            <Image src="/daily-evening.jpg" alt="Mum and baby in a sunlit doorway" fill style={{objectFit:'cover'}} />
            <span className="pam-wide">Evening</span>
          </div>
          <div className="pam-detail__panel pam-panel--deep">
            <div className="pam-cap pam-detail__meta"><span>No. 04</span><span>Memories</span></div>
            <div><h3>A <i>soft landing</i></h3><p>Wind down and let the day settle &ndash; a voice note, a photo tucked into the baby book, a glance at what tomorrow holds. Then rest, properly.</p></div>
            <a href="#day" className="pam-cap pam-detail__back">↑ Back to your day</a>
          </div>
        </div>

        <div id="d-everyday" className="pam-detail__row">
          <div className="pam-detail__photo">
            <Image src="/daily-everyday.jpg" alt="Mum lifting her baby by the washing line" fill style={{objectFit:'cover'}} />
            <span className="pam-wide">Every day</span>
          </div>
          <div className="pam-detail__panel pam-panel--butter">
            <div className="pam-cap pam-detail__meta"><span>No. 05</span><span>Family Hub</span></div>
            <div><h3>Your <i>story, gathering</i></h3><p>Through it all, PAM works quietly in the background &ndash; holding the details, easing the admin, gathering the moments. Bit by bit, your family&apos;s story takes shape.</p></div>
            <a href="#day" className="pam-cap pam-detail__back">↑ Back to your day</a>
          </div>
        </div>
      </section>


    </main>
  )
}
