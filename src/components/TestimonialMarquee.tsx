import './TestimonialMarquee.css'

export interface TestimonialItem {
  name: string
  username: string
  message: string
  country: string
  image: string
}

const testimonials: TestimonialItem[] = [
  {
    name: 'Ava Green',
    username: '@ava_lifts',
    message: 'Andre completely transformed my squat form and weekly strength numbers.',
    country: '🇦🇺 Australia',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Ana Miller',
    username: '@ana_fit',
    message: 'The 1-on-1 coaching and form check-ins feel truly next level.',
    country: '🇩🇪 Germany',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Mateo Rossi',
    username: '@mateo_runs',
    message: 'Cleanest hypertrophy blocks and recovery guidance I have ever followed.',
    country: '🇮🇹 Italy',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Maya Patel',
    username: '@maya_train',
    message: 'Dropped body fat while hitting new deadlift PRs in eight weeks.',
    country: '🇮🇳 India',
    image:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Noah Smith',
    username: '@noah_s',
    message: 'First Reps keeps every single rep accountable and measurable.',
    country: '🇺🇸 USA',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Lucas Stone',
    username: '@lucas_athletic',
    message: 'Custom macros and conditioning sessions fit effortlessly around my work.',
    country: '🇫🇷 France',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Haruto Sato',
    username: '@haruto_k',
    message: 'Zero guesswork on progressive overload—just show up and execute.',
    country: '🇯🇵 Japan',
    image:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Emma Lee',
    username: '@emma_mobility',
    message: 'My shoulder mobility and upper-body strength improved within a month.',
    country: '🇨🇦 Canada',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=85',
  },
  {
    name: 'Carlos Ray',
    username: '@carlos_r',
    message: 'Best strength coaching investment I have made for long-term consistency.',
    country: '🇪🇸 Spain',
    image:
      'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=200&q=85',
  },
]

const columns = [
  { id: 1, trackClass: 'tm-track--col-1', items: testimonials },
  {
    id: 2,
    trackClass: 'tm-track--col-2',
    items: [...testimonials.slice(3), ...testimonials.slice(0, 3)],
  },
  {
    id: 3,
    trackClass: 'tm-track--col-3',
    items: [...testimonials.slice(6), ...testimonials.slice(0, 6)],
  },
  {
    id: 4,
    trackClass: 'tm-track--col-4',
    items: [...testimonials.slice(2), ...testimonials.slice(0, 2)],
  },
]

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="tm-card">
      <div className="tm-card-glow" aria-hidden="true" />
      <div className="tm-card-header">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="tm-avatar"
        />
        <div className="tm-user-meta">
          <div className="tm-name-row">
            <span className="tm-name">{item.name}</span>
            <span className="tm-verified" aria-label="Verified athlete">
              ✓
            </span>
          </div>
          <div className="tm-username">{item.username}</div>
        </div>
      </div>

      <p className="tm-message">{item.message}</p>

      <div className="tm-footer">
        <span>{item.country}</span>
        <span className="tm-stars" aria-label="5 out of 5 stars">
          ★★★★★
        </span>
      </div>
    </article>
  )
}

export function TestimonialMarquee() {
  return (
    <section id="reviews" className="tm-section" aria-label="Client testimonials">
      <div className="tm-grid" aria-hidden="true" />
      <div className="tm-glow-1" aria-hidden="true" />
      <div className="tm-glow-2" aria-hidden="true" />

      <div className="tm-container">
        {/* Left Content */}
        <div className="tm-left">
          <div className="tm-pill">
            <span className="tm-pill-dot" aria-hidden="true" />
            <span>LOVED WORLDWIDE</span>
          </div>

          <h2 className="tm-heading">
            Athletes are talking
            <span className="tm-heading-muted">about us.</span>
          </h2>

          <p className="tm-description">
            Real feedback from members building measurable strength with Andre Eduardo.
          </p>
        </div>

        {/* Right Floating 3D Marquee Area */}
        <div className="tm-marquee-area">
          <div className="tm-stage">
            {columns.map((col) => (
              <div key={col.id} className={`tm-column tm-column--${col.id}`}>
                <div className={`tm-track ${col.trackClass}`}>
                  {col.items.map((item, idx) => (
                    <TestimonialCard key={`a-${col.id}-${idx}`} item={item} />
                  ))}
                  {col.items.map((item, idx) => (
                    <TestimonialCard key={`b-${col.id}-${idx}`} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
