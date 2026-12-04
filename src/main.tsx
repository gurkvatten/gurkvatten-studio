import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo-black/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import { copy } from './copy'
import './styles.css'

const locale = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'sv'
const text = copy[locale]
const otherLocale = locale === 'sv' ? 'en' : 'sv'
const languageName = otherLocale === 'en' ? 'English' : 'Svenska'
const palettes = ['pea', 'amber', 'ice']

const raceCar = [
  '....#############....',
  '....####+++++####....',
  '.####...#+++#...####.',
  '.########+++########.',
  '.####..#+++++#..####.',
  '.....###++#++###.....',
  '....#++++###++++#....',
  '.#####.#+++++#.#####.',
  '.#######+++++#######.',
  '.#####..#+++#..#####.',
  '..#################..',
]

function Handheld() {
  const [paletteIndex, setPaletteIndex] = useState(0)

  return (
    <figure className="handheld-panel" aria-label={text.screen}>
      <div className="orbit orbit-outer" aria-hidden="true" />
      <div className="orbit orbit-inner" aria-hidden="true" />
      <span className="spark spark-top" aria-hidden="true">✦</span>
      <span className="spark spark-bottom" aria-hidden="true">✧</span>
      <div className="handheld" data-palette={palettes[paletteIndex]} aria-hidden="true">
        <div className="bezel">
          <div className="bezel-top"><i /> DOT MATRIX</div>
          <div className="lcd">
            <div className="lcd-title">GURKVATTEN</div>
            <div className="pixel-car">
              {raceCar.flatMap((row, y) => Array.from(row, (color, x) => (
                <i className={color === '#' ? 'ink' : color === '+' ? 'fill' : undefined} key={`${x}-${y}`} />
              )))}
            </div>
            <div className="lcd-footer">PIXEL LAB</div>
          </div>
        </div>
        <div className="controls">
          <div className="d-pad"><i /></div>
          <div className="action-keys"><i /><i /></div>
        </div>
        <div className="speaker"><i /><i /><i /><i /></div>
      </div>
      <figcaption className="palette-controls">
        <button type="button" className="palette-button" onClick={() => setPaletteIndex((index) => (index + 1) % palettes.length)}>
          {text.paletteButton}
        </button>
        <span className="palette-name" aria-live="polite">{text.palettes[paletteIndex]}</span>
      </figcaption>
    </figure>
  )
}

function App() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#241b31' : '#f8f4e8')
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      localStorage.setItem('gurkvatten-theme', nextTheme)
    } catch {
      // The current page can still change theme when browser storage is unavailable.
    }
  }

  return (
    <>
      <div className="pixel-field" aria-hidden="true" key={theme}>
        {Array.from({ length: 10 }, (_, index) => <i key={index} />)}
      </div>
      <a className="skip-link" href="#innehall">{text.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#start"><span className="brand-mark" aria-hidden="true">✱</span> Gurkvatten<span className="wordmark-studios"> Studios</span></a>
          <nav aria-label={text.navigation}>
            <a href="#projekt">{text.projects}</a>
            <a href="https://gurkvatten.github.io/">Portfolio</a>
            <div className="header-controls">
              <button type="button" className="header-control" aria-label={text.darkTheme} aria-pressed={theme === 'dark'} title={text.darkTheme} onClick={toggleTheme}>
                <span className="theme-icon" aria-hidden="true" />
              </button>
              <a className="header-control" href={`?lang=${otherLocale}`} hrefLang={otherLocale} lang={otherLocale} aria-label={languageName}>
                {otherLocale.toUpperCase()}
              </a>
            </div>
          </nav>
        </div>
      </header>
      <main className="shell" id="innehall" tabIndex={-1}>
        <section className="hero" id="start" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{text.heroLabel}</p>
            <h1 id="hero-title">{text.heroTitle[0]}<br />{text.heroTitle[1]}</h1>
            <p className="hero-description">{text.intro}</p>
            <a className="button" href="#jboy">{text.explore}</a>
          </div>
          <Handheld />
        </section>
        <section className="projects" id="projekt" aria-labelledby="projects-title">
          <h2 id="projects-title">{text.workbench}</h2>
          <div className="project-grid">
            <article className="project project-jboy" id="jboy" tabIndex={-1}>
              <p className="eyebrow">{text.emulator}</p>
              <h3>JBoy</h3>
              <p>{text.jboy}</p>
              <a className="button button-secondary" href="https://github.com/gurkvatten/jboy">{text.source}</a>
            </article>
            <article className="project project-game">
              <p className="eyebrow">GB Studio · Aseprite</p>
              <h3>{text.gameTitle}</h3>
              <p>{text.game}</p>
              <p className="project-status">{text.gameStatus}</p>
            </article>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>Gurkvatten Studios · Johan Karlsson</span>
          <a href="https://github.com/gurkvatten">GitHub</a>
        </div>
      </footer>
    </>
  )
}

document.documentElement.lang = locale
document.querySelector('meta[name="description"]')?.setAttribute('content', text.description)

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
