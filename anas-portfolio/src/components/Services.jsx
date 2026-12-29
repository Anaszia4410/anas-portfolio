import { services } from '../data/services.js';

export default function Services() {
  return (
    <section id="services" className="dark">
      <div className="section container">
        <h2 className="section-title reveal">
          What I can build for <span className="hand accent-on-dark">you</span>
        </h2>
        <div className="cards">
          {services.map((s) => (
            <div key={s.num} className="card lift reveal">
              <span className="mono accent-on-dark">{s.num}</span>
              <h3 className="card-title">{s.title}</h3>
              <p className="card-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
