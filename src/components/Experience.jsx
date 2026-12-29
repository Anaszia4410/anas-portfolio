import { timeline } from '../data/timeline.js';
import Scribble from './Scribble.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <h2 className="section-title reveal">Experience &amp; education</h2>
      <Scribble />
      <ol className="timeline">
        {timeline.map((e) => (
          <li key={e.role + e.when} className="tl-item reveal">
            <span className="tl-when mono muted">{e.when}</span>
            <div className="tl-main">
              <div className="tl-head">
                <h3 className="tl-role">{e.role}</h3>
                {e.current && <span className="now glow">now</span>}
              </div>
              <p className="tl-org">{e.org}</p>
              <p className="tl-desc">{e.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
