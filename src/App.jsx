import { content } from './content'
import Waitlist from './components/Waitlist'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#intro" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">
            {content.brandMark}
          </span>
          <span>{content.brand}</span>
        </a>
        <nav className="main-nav" aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero-section section" id="intro">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>
              {content.hero.title.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="hero-description">{content.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#waitlist">
                {content.hero.primaryAction}
              </a>
              <a className="button button-secondary" href="#how-it-works">
                {content.hero.secondaryAction}
              </a>
            </div>
          </div>

          <div className="game-visual" aria-hidden="true">
            <div className="game-card">
              <div className="game-card-top">
                <span>{content.hero.gameVisual.leftPlayer}</span>
                <span>{content.hero.gameVisual.versus}</span>
                <span>{content.hero.gameVisual.rightPlayer}</span>
              </div>
              <div className="game-hands">
                <div className="hand hand-left">
                  {content.hero.gameVisual.leftHand}
                </div>
                <div className="hand hand-right">
                  {content.hero.gameVisual.rightHand}
                </div>
              </div>
              <div className="game-status">
                <span>{content.hero.gameVisual.status}</span>
                <strong>{content.hero.gameVisual.result}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section moments-section" id="moments">
          <div className="section-heading">
            <p className="eyebrow">{content.moments.eyebrow}</p>
            <h2>
              {content.moments.title.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p>{content.moments.description}</p>
          </div>
          <article className="moment-card">
            <div className="moment-icon" aria-hidden="true">
              <span>{content.moments.card.icon}</span>
            </div>
            <div>
              <p className="card-tag">{content.moments.card.tag}</p>
              <h3>{content.moments.card.title}</h3>
              <p>{content.moments.card.description}</p>
            </div>
          </article>
        </section>

        <section className="section how-section" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">{content.howItWorks.eyebrow}</p>
            <h2>
              {content.howItWorks.title.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p>{content.howItWorks.description}</p>
          </div>
          <ol className="steps-list">
            {content.howItWorks.steps.map((step) => (
              <li key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
            <p>{content.faq.description}</p>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />

        <section className="section challenge-section" id="challenge">
          <div className="section-heading">
            <p className="eyebrow">{content.challenge.eyebrow}</p>
            <h2>
              {content.challenge.title.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p>{content.challenge.description}</p>
          </div>
          <div className="challenge-grid">
            {content.challenge.cards.map((card, index) => (
              <article key={card.title} className="challenge-card">
                <span className="challenge-index">0{index + 1}</span>
                <p className="card-tag">{card.label}</p>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

      </main>

      <footer>
        <div>
          <strong>{content.footer.brand}</strong>
          <span>{content.footer.message}</span>
        </div>
      </footer>
    </>
  )
}

export default App
