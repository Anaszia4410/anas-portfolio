import { tickerWords } from '../data/skills.js';

export default function Ticker() {
  // The list is rendered twice so the -50% slide loops seamlessly.
  const doubled = [...tickerWords, ...tickerWords];
  return (
    <div className="ticker" aria-label={tickerWords.join(', ')}>
      <div className="track" aria-hidden="true">
        {doubled.map((w, i) => (
          <span key={i} className="ticker-item">
            {w}
            <span className="star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
