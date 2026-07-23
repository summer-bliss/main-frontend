import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('Home');

  // Reset scroll position to top whenever activePage changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activePage]);

  // Conditional Page View Routing Strategy
  const renderPage = () => {
    switch(activePage) {
      case 'Home': return <Home setActivePage={setActivePage} />;
      case 'Gallery': return <Gallery />;
      case 'About': return <About />;
      case 'Contact': return <Contact />;
      default: return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-bliss-cream text-bliss-clay antialiased selection:bg-bliss-clay selection:text-white">
      <CustomCursor />
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      {/* Dynamic Page Execution Shell */}
      <main>
        {renderPage()}
      </main>

      {/* Luxury Footer component */}
      <footer className="py-12 text-center border-t border-bliss-clay/5 text-[10px] uppercase tracking-[0.2em] text-bliss-clay/40">
        © 2026 Summer Bliss Weddings. All Rights Reserved. Crafted with distinction.
      </footer>
    </div>
  );
}