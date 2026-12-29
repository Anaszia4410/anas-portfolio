import { skills } from '../data/skills.js';
import Scribble from './Scribble.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <h2 className="section-title reveal">Languages &amp; tools</h2>
      <Scribble />
      {skills.map((g) => (
        <div key={g.label} className="skill-row reveal">
          <h3 className="skill-label">{g.label}</h3>
          <ul className="chips">
            {g.items.map((i) => (
              <li key={i} className="chip">{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
