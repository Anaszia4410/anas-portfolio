export default function Header() {
  return (
    <header className="header container">
      <a href="#top" className="logo rise">
        <span className="logo-mark">az</span>
        <span className="logo-name">Anas Zia</span>
      </a>
      <nav aria-label="Main" className="nav rise">
        <a href="#work" className="nav-pill">Projects</a>
        <a href="#experience" className="nav-pill">Experience</a>
        <a href="#skills" className="nav-pill">Skills</a>
        <a href="#contact" className="nav-pill nav-pill--dark btn">Contact</a>
      </nav>
    </header>
  );
}
