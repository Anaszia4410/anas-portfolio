import ProgressBar from './components/ProgressBar.jsx';
import Header from './components/Header.jsx';
import SideRails from './components/SideRails.jsx';
import Hero from './components/Hero.jsx';
import Ticker from './components/Ticker.jsx';
import Work from './components/Work.jsx';
import Experience from './components/Experience.jsx';
import Services from './components/Services.jsx';
import Skills from './components/Skills.jsx';
import Process from './components/Process.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <ProgressBar />
      <SideRails />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Experience />
        <Services />
        <Skills />
        <Process />
      </main>
      <Contact />
    </>
  );
}
