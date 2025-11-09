import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PointerAccent from './components/PointerAccent';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import FilmsSection from './components/FilmsSection';
import ArtSection from './components/ArtSection';
import StoriesSection from './components/StoriesSection';
import SingleStorySection from './components/SingleStorySection';
// Custom cursor removed per request

export default function App() {
  return (
    <div className="min-h-screen bg-peach-100 text-gray-800">
      {/* Visible accent pointer (does not replace system cursor) */}
      <PointerAccent />
      <Navbar />
      <main>
        <Hero />
        {/* Anchor targets for navbar/hero links */}
        <FilmsSection />
        <ArtSection />
        <section id="services">
          <Services />
        </section>
        <StoriesSection />
        <SingleStorySection />
        <section id="variant">
          <Portfolio />
        </section>
        <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
