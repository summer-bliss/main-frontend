import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navItems = ['Home', 'Gallery', 'About', 'Contact'];

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Navigation handler to change active page and scroll to top
  const handleNavigate = (item) => {
    setActivePage(item);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <motion.nav
        animate={{
          paddingTop: scrolled ? '0.85rem' : '1.25rem',
          paddingBottom: scrolled ? '0.85rem' : '1.25rem',
          boxShadow: scrolled ? '0 1px 0 0 rgba(28,26,23,0.06)' : '0 1px 0 0 rgba(28,26,23,0)'
        }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 left-0 w-full z-40 bg-white/90 backdrop-blur-md px-6 md:px-12 flex justify-between items-center border-b border-bliss-clay/5"
      >
        {/* Logo Brand */}
        <button
          onClick={() => handleNavigate('Home')}
          className="group flex flex-col leading-none cursor-pointer text-left"
        >
          <span className="font-serif text-lg md:text-xl tracking-[0.2em] uppercase font-semibold text-bliss-clay">
            Summer Bliss
          </span>
          <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-bliss-clay/40 mt-1 font-light">
            Weddings & Engagements
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNavigate(item)}
              className={`text-xs uppercase tracking-[0.3em] transition-colors relative py-1 cursor-pointer ${
                activePage === item ? 'text-bliss-clay font-medium' : 'text-bliss-clay/50 hover:text-bliss-clay'
              }`}
            >
              {item}
              {activePage === item && (
                <motion.div layoutId="navUnderline" className="absolute bottom-0 left-0 w-full h-[1px] bg-bliss-clay" />
              )}
            </button>
          ))}
          <button
            onClick={() => handleNavigate('Contact')}
            className="text-xs uppercase tracking-[0.25em] border border-bliss-clay/30 px-5 py-2.5 hover:border-bliss-clay hover:bg-bliss-clay hover:text-white transition-all cursor-pointer"
          >
            Inquire
          </button>
        </div>

        {/* Mobile Trigger Button */}
        <button 
          className="md:hidden p-2 -mr-2 text-bliss-clay cursor-pointer flex items-center gap-2" 
          onClick={() => setIsOpen(true)} 
          aria-label="Open menu"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-bliss-clay/60">Menu</span>
          <Menu size={22} strokeWidth={1.2} />
        </button>
      </motion.nav>

      {/* LUXURY EDITORIAL MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-[#FAF9F6] flex flex-col justify-between p-6 sm:p-10 md:hidden"
          >
            {/* Drawer Header */}
            <div className="flex justify-between items-center pb-6 border-b border-bliss-clay/10">
              <div className="flex flex-col">
                <span className="font-serif text-base tracking-[0.2em] uppercase font-semibold text-bliss-clay">
                  Summer Bliss
                </span>
                <span className="text-[8px] uppercase tracking-[0.25em] text-bliss-clay/40 mt-0.5">
                  Navigation Directory
                </span>
              </div>
              <button 
                className="w-10 h-10 rounded-full border border-bliss-clay/10 flex items-center justify-center text-bliss-clay cursor-pointer hover:border-bliss-clay transition-colors" 
                onClick={() => setIsOpen(false)} 
                aria-label="Close menu"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Main Navigation Links List */}
            <div className="flex flex-col gap-3 py-6 my-auto">
              {navItems.map((item, index) => {
                const isActive = activePage === item;
                return (
                  <motion.button
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.15 + index * 0.08, duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
                    key={item}
                    onClick={() => handleNavigate(item)}
                    className={`group relative flex items-center justify-between py-4 px-4 rounded-lg transition-all cursor-pointer ${
                      isActive ? 'bg-white shadow-sm border border-bliss-clay/5' : 'hover:bg-white/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-xs italic text-bliss-clay/30">
                        0{index + 1}
                      </span>
                      <span className={`font-serif text-3xl sm:text-4xl tracking-tight transition-all ${
                        isActive ? 'text-bliss-clay font-normal italic' : 'text-bliss-clay/70 group-hover:text-bliss-clay group-hover:italic'
                      }`}>
                        {item}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isActive && (
                        <span className="text-xs text-bliss-clay font-serif italic">Active</span>
                      )}
                      <ArrowUpRight
                        size={20}
                        strokeWidth={1.2}
                        className={`transition-all duration-300 ${
                          isActive ? 'opacity-100 text-bliss-clay translate-x-0' : 'opacity-20 text-bliss-clay/40 group-hover:opacity-100 group-hover:text-bliss-clay'
                        }`}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Drawer Footer Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.5 } }}
              className="pt-6 border-t border-bliss-clay/10 flex flex-col gap-4"
            >
              <div className="flex justify-between items-end">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-bliss-clay/40">Inquiries & Commissions</span>
                  <span className="text-xs text-bliss-clay font-medium tracking-wide">hello@summerblissweddings.com</span>
                </div>
                <button
                  onClick={() => handleNavigate('Contact')}
                  className="px-5 py-2.5 bg-bliss-clay text-white text-[10px] uppercase tracking-[0.2em] font-medium transition-transform active:scale-95 cursor-pointer"
                >
                  Inquire
                </button>
              </div>

              <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.2em] text-bliss-clay/30 pt-2">
                <span>Europe & Worldwide</span>
                <span>© 2026 Archive</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}