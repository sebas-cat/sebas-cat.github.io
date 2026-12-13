// Components are PascalCase: React treats a lowercase JSX tag as a plain HTML element.
// The hero is a framed dark card. All text is the same as before, rearranged:
// the old tagline is split into a sans line and a mono "prompt" line.
const WebHero = () => {
  return (
    <header className="hero">
      <p className="hud hero-tl">COMPUTER SCIENCE / ULACIT</p>
      <p className="hud hero-tr">GRADUATE / DECEMBER 2026</p>

      <div className="hero-main">
        <h1>
          <span>Sebastian</span>{' '}
          <span>Vargas</span>
        </h1>
        <p className="hero-tagline">Software development, cloud infrastructure and AI.</p>
        <p className="hud hero-prompt">
          <span aria-hidden="true">&gt;</span> Computer Science student
        </p>
      </div>

      <p className="hud hero-scroll">
        SCROLL <span aria-hidden="true">↓</span>
      </p>
    </header>
  )
}

export default WebHero
