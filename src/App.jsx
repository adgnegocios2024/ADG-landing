import Audience from './components/Audience';
import Authority from './components/Authority';
import Benefits from './components/Benefits';
import FinalCta from './components/FinalCta';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Services from './components/Services';
import StickyWhatsApp from './components/StickyWhatsApp';
import Testimonials from './components/Testimonials';
import { mostrarDepoimentos } from './content';

export default function App() {
  return (
    <div id="topo" className="overflow-x-clip pb-[5.25rem] md:pb-0">
      <Header />
      <main>
        <Hero />
        <Authority />
        <Problem />
        <Services />
        <Benefits />
        <Audience />
        {mostrarDepoimentos && <Testimonials />}
        <FinalCta />
      </main>
      <StickyWhatsApp />
    </div>
  );
}
