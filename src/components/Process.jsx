import { steps } from '../data/steps.js';

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="section container">
        <h2 className="section-title reveal">Problem first. Tool second. Proof always.</h2>
        <div className="steps">
          {steps.map((st) => (
            <div key={st.num} className="step reveal">
              <span className="hand step-num">{st.num}</span>
              <h3 className="step-title">{st.title}</h3>
              <p className="step-body">{st.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
