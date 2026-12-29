import { projects } from '../data/projects.js';
import Scribble from './Scribble.jsx';

function ProjectBody({ p }) {
  return (
    <>
      <span className="row-num">{p.num}</span>
      <div className="row-main">
        <h3 className="row-title">{p.name}</h3>
        <p className="row-desc">{p.desc}</p>
        {p.live && <span className="live-tag">Live · {p.live} ↗</span>}
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
      <div className="pv" aria-hidden="true" style={{ backgroundColor: p.tint }}>
        <span className="pv-name">{p.short}</span>
        <div className="pv-bars">
          <div className="b1" />
          <div className="b2" />
          <div className="b3" />
        </div>
      </div>
      <span className="arr" aria-hidden="true">{p.href ? '↗' : ''}</span>
    </>
  );
}

export default function Work() {
  return (
    <section id="work" className="section container">
      <div className="section-head reveal">
        <h2 className="section-title">Selected work</h2>
        <span className="mono muted">{String(projects.length).padStart(2, '0')} projects</span>
      </div>
      <Scribble />
      <div className="rows">
        {projects.map((p) =>
          p.href ? (
            <a key={p.num} href={p.href} target="_blank" rel="noopener noreferrer" className="row reveal">
              <ProjectBody p={p} />
            </a>
          ) : (
            <div key={p.num} className="row reveal">
              <ProjectBody p={p} />
            </div>
          )
        )}
      </div>
    </section>
  );
}
