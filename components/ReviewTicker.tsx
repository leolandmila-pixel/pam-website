'use client'

const REVIEWS = [
  { name: 'Mich_eee', title: 'The ultimate app for a first time mum',
    body: "Being a first time mum who's a stress head, this app has been a game changer! The fact I can track everything in the one spot and be reminded of all the important things, I'm no longer feeling so overwhelmed." },
  { name: 'Ally1556!', title: 'Lifesaver for busy parents',
    body: "This app has made life so much easier with my baby. The pre-filled reminders for appointments like immunisations are a lifesaver, not to mention the nap predictions being so spot on so I can actually plan my day!!" },
  { name: '_Clair94', title: 'Amazing app!!',
    body: "This app literally has everything in one place. It has made my life so much easier. I have more time with my toddler and less of a mental load. Not to mention it's super aesthetic and affordable!" },
  { name: 'SiennaDe92', title: 'One stop shop',
    body: "This app has everything I need as a new and first time Mum. It’s helped me save time and time is so precious in life but more so when navigating parenthood." },
  { name: 'Golfpubdad', title: 'Game changer!!',
    body: "This app is a god send, it has helped me beyond words. Will be showing this to all the dads and we can all stockpile some brownie points ;) Highly recommended!" },
]

function ReviewCard({ review, index, hidden }: { review: typeof REVIEWS[0]; index: number; hidden?: boolean }) {
  const isWine = index % 2 === 1
  const initial = review.name.replace(/^_+/, '').charAt(0).toUpperCase()
  return (
    <figure
      className={`rv-card ${isWine ? 'rv-card--wine' : ''}`}
      aria-hidden={hidden ? 'true' : undefined}
    >
      <div className="rv-card__who">
        <span className="rv-card__avatar" aria-hidden="true">{initial}</span>
        <span className="rv-card__name">{review.name}</span>
      </div>
      <div className="rv-card__stars" aria-label="5 out of 5 stars">★★★★★</div>
      <div className="rv-card__title">{review.title}</div>
      <p className="rv-card__body">{review.body}</p>
    </figure>
  )
}

export default function ReviewTicker() {
  const doubled = [...REVIEWS, ...REVIEWS]
  return (
    <section className="rv" aria-labelledby="rv-title">
      <div className="rv__head">
        <h2 id="rv-title" className="rv__title">
          <em>real mums,</em> <strong>real stories.</strong>
        </h2>
        <p className="rv__rating">
          <span className="rv__stars" aria-hidden="true">★★★★★</span> 5.0 on the App Store
        </p>
      </div>
      <div className="rv__viewport">
        <div className="rv__track">
          {doubled.map((r, i) => <ReviewCard key={i} review={r} index={i} />)}
          {doubled.map((r, i) => <ReviewCard key={`h${i}`} review={r} index={i} hidden />)}
        </div>
      </div>
    </section>
  )
}
