import { contact } from '../data/contact.js';

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-text">
        <p className="eyebrow rise d1">Portfolio · 2026 · {contact.location}</p>

        <h1 className="hero-title rise d2">
          Web &amp; mobile products, built with{' '}
          <span className="circled">
            care
            <svg aria-hidden="true" viewBox="0 0 300 140" preserveAspectRatio="none">
              <path
                className="write"
                d="M262 30 C 210 4, 70 6, 26 40 C -8 68, 30 120, 140 124 C 240 128, 300 96, 284 56 C 272 26, 220 18, 180 20"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="1000"
                strokeDashoffset="0"
              />
            </svg>
          </span>
          .
        </h1>

        <div className="hand-note rise d3">
          <svg aria-hidden="true" width="54" height="30" viewBox="0 0 54 30">
            <path
              className="draw d5"
              d="M2 22 C 16 4, 34 4, 48 16 M38 6 L49 17 L36 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1000"
              strokeDashoffset="0"
            />
          </svg>
          <span>React · React Native · Node.js — end to end</span>
        </div>

        <p className="hero-intro rise d3">
          Software engineer working across the full stack — from Figma screen flows to responsive
          interfaces and the APIs behind them.
        </p>

        <div className="hero-actions rise d4">
          <a href="#work" className="btn btn--accent">See my projects →</a>
          <a href={contact.cv} download className="btn btn--outline">Download CV ↓</a>
        </div>
      </div>

      <div className="hero-photo rise d4">
        <div className="polaroid sway">
          <span className="tape" aria-hidden="true" />
          <div className="polaroid-img">
            <img src="/anas-portrait.webp" alt="Portrait of Anas Zia in a navy suit and tie" width="320" height="400" />
          </div>
          <span className="polaroid-caption">Anas, 2026</span>
        </div>
        <div className="photo-note bob">
          <span>currently interning @ NHA</span>
          <svg aria-hidden="true" width="40" height="44" viewBox="0 0 40 44">
            <path
              className="draw d6"
              d="M4 40 C 10 22, 20 10, 34 4 M24 4 L35 4 L31 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1000"
              strokeDashoffset="0"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
