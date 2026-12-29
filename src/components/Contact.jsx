import { contact } from '../data/contact.js';

export default function Contact() {
  return (
    <footer id="contact" className="dark">
      <div className="container contact">
        <p className="mono on-dark-muted">Have something to build?</p>
        <h2 className="contact-title reveal">
          Let’s build something <span className="hand accent-on-dark">useful.</span>
        </h2>
        <div className="contact-actions">
          <a href={`mailto:${contact.email}`} className="btn btn--accent btn--lg">{contact.email} →</a>
          <a href={contact.phoneHref} className="btn btn--ghost btn--lg">{contact.phone}</a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">GitHub ↗</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">LinkedIn ↗</a>
          <a href={contact.cv} download className="btn btn--ghost btn--lg">Download CV ↓</a>
        </div>
        <div className="footer-bar">
          <span>© {new Date().getFullYear()} {contact.name} · {contact.location}</span>
          <span className="hand footer-thanks">thanks for scrolling ✦</span>
        </div>
      </div>
    </footer>
  );
}
