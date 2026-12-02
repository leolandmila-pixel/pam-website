'use client'
import { useState } from 'react'
import Image from 'next/image'

const cards = [
  {
    id: 'morning',
    time: '07:00',
    label: 'A clear start',
    feature: 'Smart Checklist',
    img: '/daily-morning.jpg',
    alt: 'Mum lifting her baby up in the garden',
    body: "Wake to a day already laid out – what's due, what's done, who needs what. The remembering's handled, so you can simply be present.",
  },
  {
    id: 'midday',
    time: '11:00',
    label: 'A shared pause',
    feature: 'Tracker',
    img: '/daily-midday.jpg',
    alt: 'Mum cradling her baby in the sun',
    objPos: '62% center',
    body: "While bub naps, a few taps keep the day captured – a feed here, a sleep there. Your partner sees every entry, so you're never the only one keeping track.",
  },
  {
    id: 'afternoon',
    time: '15:00',
    label: 'The week, in hand',
    feature: 'Calendar',
    img: '/daily-afternoon.jpg',
    alt: 'Mum carrying her baby outside',
    body: "As the afternoon softens, look to what's coming – the next check-up, an appointment, a reminder you set weeks ago. Tomorrow arrives already handled.",
  },
  {
    id: 'evening',
    time: '20:00',
    label: 'A soft landing',
    feature: 'Memories',
    img: '/daily-evening.jpg',
    alt: 'Mum and baby in a sunlit doorway',
    body: "Wind down and let the day settle – a voice note, a photo tucked into the baby book, a glance at what tomorrow holds. Then rest, properly.",
  },
  {
    id: 'everyday',
    time: 'All day',
    label: 'Your story, gathering',
    feature: 'Family Hub',
    img: '/daily-everyday.jpg',
    alt: 'Mum lifting her baby by the washing line',
    body: "Through it all, PAM works quietly in the background – holding the details, easing the admin, gathering the moments. Bit by bit, your family's story takes shape.",
  },
]

export default function DayGrid() {
  const [active, setActive] = useState<string | null>(null)
  const card = cards.find(c => c.id === active)

  return (
    <>
      <div className="pam-day__grid">
        {cards.map(c => (
          <button key={c.id} className="pam-day__card" onClick={() => setActive(c.id)} aria-label={`${c.time} – ${c.label}`}>
            <Image src={c.img} alt={c.alt} fill style={{ objectFit: 'cover', objectPosition: c.objPos ?? 'center' }} />
            <div className="pam-day__caption">
              <span className="pam-wide">{c.time}</span>
              <em>{c.label}</em>
            </div>
          </button>
        ))}
      </div>

      {card && (
        <div className="day-popup-overlay" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <div className="day-popup" onClick={e => e.stopPropagation()}>
            <button className="day-popup__close" onClick={() => setActive(null)} aria-label="Close">✕</button>
            <div className="day-popup__meta">
              <span className="pam-wide">{card.time}</span>
              <span className="day-popup__feature">{card.feature}</span>
            </div>
            <h3 className="day-popup__title"><i>{card.label}</i></h3>
            <p className="day-popup__body">{card.body}</p>
          </div>
        </div>
      )}
    </>
  )
}
