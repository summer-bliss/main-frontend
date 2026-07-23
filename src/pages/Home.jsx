import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function Home({ setActivePage }) {
  const containerRef = useRef(null);

  // Dynamic Scroll Hooks for continuous premium parallax layout movements
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const textParallax = useTransform(scrollYProgress, [0, 0.5], [0, -30]);
  const heroImageParallax = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  // 5 Premium Curated Hero Slider Images (Mixed Weddings & Engagements)
  const [heroSliderImages, setHeroSliderImages] = useState([
    "https://res.cloudinary.com/dtscqhcop/image/upload/v1784130264/WhatsApp_Image_2026-07-15_at_21.12.18_ujrwjw.jpg", // Weddings
    "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200", // Weddings
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=1200", // Engagements
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200", // Weddings
    "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=1200"  // Engagements
  ]);

  // Expanded database featuring 6 highly curated visual chronicles
  const [selectedEditorials, setSelectedEditorials] = useState([
    { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000", title: "Editorial Romance", location: "Amalfi Coast" },
    { url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000", title: "The Fine Details", location: "Parisian Suite" },
    { url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1000", title: "Candid Stillness", location: "Kyoto Gardens" },
    { url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1000", title: "Altar Whispers", location: "Florence" },
    { url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=1000", title: "Quiet Aisle Light", location: "Marrakech" },
    { url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1000", title: "Vows at Dusk", location: "Big Sur" }
  ]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const headerRes = await fetch('https://admin-backend.summer-bliss-weddings.workers.dev/page-images?section=header');
        const headerData = await headerRes.json();
        if (headerData.data && headerData.data.length > 0) {
          setHeroSliderImages(headerData.data.map(item => item.image_url));
        }

        const prevWorkRes = await fetch('https://admin-backend.summer-bliss-weddings.workers.dev/page-images?section=previous_work');
        const prevWorkData = await prevWorkRes.json();
        if (prevWorkData.data && prevWorkData.data.length > 0) {
          setSelectedEditorials(prevWorkData.data.map(item => ({
            url: item.image_url,
            title: item.title || 'Curated Chronicle',
            location: 'Selected Work'
          })));
        }
      } catch (err) {
        console.error('Failed to fetch home images:', err);
      }
    };
    fetchImages();
  }, []);

  const categories = [
    {
      title: "The Wedding Editorial",
      subtitle: "A complete archival blueprint of your legacy.",
      desc: "Full-day luxury documentation focusing on raw emotion, grand architecture, structural portrait styling, and fine art candids.",
      img: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=1200",
      align: "left"
    },
    {
      title: "Intimate Engagements",
      subtitle: "The prelude to a lifetime narrative.",
      desc: "Cinematic, editorial couple portrait sessions set in architectural or raw natural landscapes across the globe, focusing on your distinct alignment.",
      img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=1200",
      align: "right"
    }
  ];

  const notes = [
    { quote: "They didn't direct our wedding. They witnessed it. Every frame feels like a memory we'd already had, just returned to us.", name: "Amara & Lucas", place: "Tuscany" },
    { quote: "There's a stillness in their work. Nothing performed, nothing missed. Months later the gallery still makes us cry.", name: "Priya & Dinesh", place: "Jaipur" },
    { quote: "We handed them one instruction — be honest — and they gave us the truest record of that day we could imagine.", name: "Elena & Marcus", place: "Santorini" }
  ];

  // Automated Hero Image Transition Control Loop
  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSliderImages.length);
    }, 5000); // 5 seconds for elegant, unhurried pacing
    return () => clearInterval(heroTimer);
  }, [heroSliderImages.length]);

  // Testimonial Rotation Loop
  const [noteIndex, setNoteIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setNoteIndex((i) => (i + 1) % notes.length), 5200);
    return () => clearInterval(timer);
  }, [notes.length]);

  return (
    <div ref={containerRef} className="min-h-screen bg-white">

      {/* SECTION 1 — HIGH-ART ARCHED CANVAS HERO */}
      <section className="relative pt-24 pb-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto bg-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">

          {/* Left Column: Asymmetrical Typography & Action Blocks */}
          <motion.div style={{ y: textParallax }} className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1 mt-8 lg:mt-0">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-bliss-clay/50 block mb-6">
              Summer Bliss Weddings — Est. 2016
            </span>

            <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl tracking-tight leading-[1.05] mb-8">
              A gentle gaze into <br />
              <span className="font-light italic pr-2">unscripted</span> <br />
              connection.
            </h1>

            <p className="max-w-md text-xs md:text-sm text-bliss-clay/70 font-light leading-relaxed mb-10">
              Preserving honest fragmentations of wedding and engagement bliss. We work closely with the natural cadence of your light to construct timeless physical visual archives.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActivePage('Gallery')}
                className="px-8 py-4 bg-bliss-clay text-white text-xs uppercase tracking-widest rounded-none transition-transform cursor-pointer"
              >
                Explore Archives
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActivePage('Contact')}
                className="px-8 py-4 border border-bliss-clay/30 text-bliss-clay text-xs uppercase tracking-widest rounded-none transition-colors hover:border-bliss-clay cursor-pointer"
              >
                Request Dates
              </motion.button>
            </div>

            {/* Interactive Index indicator showing the current scrolling active slide */}
            <div className="flex items-center gap-6 mt-16 pt-8 border-t border-bliss-clay/10">
              <span className="font-serif italic text-lg text-bliss-clay/80">
                0{heroIndex + 1} <span className="text-xs text-bliss-clay/30 not-italic font-sans">/ 05</span>
              </span>
              <div className="h-[1px] bg-bliss-clay/15 flex-1 relative max-w-[120px]">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-bliss-clay"
                  animate={{ width: `${((heroIndex + 1) / 5) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-[9px] uppercase tracking-widest text-bliss-clay/40">Active Preview Frame</span>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Fine-Art Gallery Arch Auto-scroller */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[460px] aspect-[3/4.5] bg-white">

              {/* Main Structural Arch Window Frame */}
              <motion.div
                style={{ y: heroImageParallax }}
                className="w-full h-full rounded-t-full overflow-hidden relative shadow-[0_30px_70px_-20px_rgba(28,26,23,0.12)] border border-bliss-clay/5 bg-[#F9F8F6]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroIndex}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1.02 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ duration: 1.4, ease: [0.33, 1, 0.68, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={heroSliderImages[heroIndex]}
                      alt="Fine-art dynamic archival representation preview"
                      className="w-full h-full object-cover grayscale-[10%]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Micro Ambient Shadow overlay inside the frame */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none" />
              </motion.div>

              {/* Offset Fine Details Frame: Intersects the arch cleanly */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="absolute -bottom-6 -left-6 md:-left-12 bg-[#FAF9F6] border border-bliss-clay/10 p-5 hidden sm:block max-w-[190px]"
              >
                <p className="text-[9px] uppercase tracking-widest text-bliss-clay/40 mb-1">Current Chronicle</p>
                <p className="font-serif text-sm italic text-bliss-clay/90 leading-tight">Authentic Editorial Stillness</p>
                <div className="flex gap-1.5 mt-3">
                  {heroSliderImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setHeroIndex(idx)}
                      className={`h-1 transition-all duration-500 rounded-none cursor-pointer ${idx === heroIndex ? 'w-4 bg-bliss-clay' : 'w-1 bg-bliss-clay/20'
                        }`}
                      aria-label={`Switch to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2 — PHILOSOPHY STATEMENT & ABOUT ME BRIDGE */}
      <section className="bg-[#FAF9F6] py-28 md:py-36 px-6 md:px-12 border-t border-bliss-clay/5">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-bliss-clay/40 block mb-8">Our Philosophy</span>
          <p className="font-serif text-3xl md:text-5xl italic leading-tight text-bliss-clay/90 mb-12">
            "We don't stage a single moment. We wait, watch, and let your day
            write itself     then we make sure it's never forgotten."
          </p>

          {/* Poetic About Me Navigation Bridge */}
          <div className="flex flex-col items-center gap-3 group">
            <span className="text-[11px] uppercase tracking-[0.25em] text-bliss-clay/40 font-light">
              Interested in the visionaries behind the lens?
            </span>
            <button
              onClick={() => setActivePage('About')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-bliss-clay border-b border-bliss-clay pb-1 hover:text-bliss-clay/60 hover:border-bliss-clay/30 transition-all cursor-pointer"
            >
              <span>Read Our Full Story</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="text-sm font-sans"
              >
                →
              </motion.span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3 — THE SPLIT-FOCUS CURATION (WEDDINGS VS ENGAGEMENTS) */}
      <section className="bg-white py-32 px-6 md:px-12 border-t border-bliss-clay/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 text-center md:text-left max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] text-bliss-clay/40 block mb-4">Core Focus Fields</span>
            <h2 className="font-serif text-4xl md:text-6xl tracking-tight">Preserving custom-tailored chapters.</h2>
          </div>

          <div className="flex flex-col gap-32">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${cat.align === 'right' ? 'lg:flex-row-reverse' : ''
                  }`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 aspect-[16/11] bg-[#FAF9F6] overflow-hidden group"
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover grayscale-[10%] group-hover:scale-102 transition-transform duration-1000"
                  />
                </motion.div>

                <div className="w-full lg:w-1/2 max-w-md">
                  <span className="font-serif text-2xl md:text-3xl block mb-2 font-light italic text-bliss-clay/50">0{idx + 1}</span>
                  <h3 className="font-serif text-3xl md:text-4xl mb-4 tracking-tight">{cat.title}</h3>
                  <p className="text-xs uppercase tracking-widest text-bliss-clay/80 font-medium mb-4">{cat.subtitle}</p>
                  <p className="text-sm text-bliss-clay/60 font-light leading-relaxed mb-8">{cat.desc}</p>
                  <button
                    onClick={() => setActivePage('Gallery')}
                    className="text-xs uppercase tracking-[0.2em] border-b border-bliss-clay pb-1 hover:text-bliss-clay/60 hover:border-bliss-clay/30 transition-colors cursor-pointer"
                  >
                    View Collection
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — VISUAL DICHOTOMY & SILENT EXHIBITION */}
      <section className="bg-[#FAF9F6] py-32 px-6 md:px-12 border-t border-bliss-clay/5 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">

          <div className="lg:col-span-4 flex flex-col justify-center order-2 lg:order-1">
            <span className="text-[10px] uppercase tracking-[0.4em] text-bliss-clay/40 block mb-4">Editorial Context</span>
            <h3 className="font-serif text-3xl md:text-4xl mb-6 tracking-tight leading-tight">The beauty of empty spaces.</h3>
            <p className="text-xs md:text-sm text-bliss-clay/60 font-light leading-relaxed mb-8">
              We architecturalize our layouts. A premium photograph needs dynamic breathing space to speak clearly. By balancing extreme human proximity with grand environmental vacuum landscapes, the archive achieves an emotional gravity that isolated headshots cannot replicate.
            </p>
            <div className="border-l border-bliss-clay/10 pl-4 py-1">
              <span className="font-serif italic text-sm text-bliss-clay/40 block">“Stillness carries more echo than noise.”</span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-12 gap-4 items-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-7 aspect-[4/5] bg-white overflow-hidden shadow-sm"
            >
              <img
                src="https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800"
                alt="Environmental landscape wedding setting crop"
                className="w-full h-full object-cover grayscale-[20%]"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-5 aspect-[3/4] bg-white overflow-hidden shadow-md mt-12"
            >
              <img
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800"
                alt="Macro detail wedding texture crop"
                className="w-full h-full object-cover grayscale-[5%]"
              />
            </motion.div>
          </div>

        </div>
      </section>

      {/* SECTION 5 — SELECTED EDITORIALS GRID (Strict 2-Column Matrix on Mobile Viewports) */}
      <section className="bg-white py-28 px-4 md:px-12 border-t border-b border-bliss-clay/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 md:mb-20 px-2">
            <h2 className="font-serif text-3xl md:text-5xl">The Selected Works</h2>
            <p className="text-xs uppercase tracking-[0.2em] text-bliss-clay/40 mt-2 md:mt-0">Curated Chronicles 2025 - 2026</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
            {selectedEditorials.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="interactive-card group w-full aspect-[4/5] bg-[#FAF9F6] overflow-hidden relative text-left flex flex-col justify-end"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                <span className="absolute top-2 left-2 sm:top-4 sm:left-4 text-[8px] sm:text-[10px] tracking-widest text-white/80 bg-black/20 backdrop-blur-sm px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3 sm:p-5 z-10">
                  <p className="font-serif text-sm sm:text-lg italic text-white leading-tight truncate">{img.title}</p>
                  <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-white/70 mt-0.5 sm:mt-1 truncate">{img.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — LOVE NOTES (ROTATING TESTIMONIAL) */}
      <section className="bg-[#F7F5F1] py-32 px-6 md:px-12 border-b border-bliss-clay/5">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-bliss-clay/40 block mb-10">Love Notes</span>
          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={noteIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-serif text-2xl md:text-3xl italic leading-snug text-bliss-clay/90 mb-8">
                  "{notes[noteIndex].quote}"
                </p>
                <span className="text-xs uppercase tracking-widest text-bliss-clay/50">
                  {notes[noteIndex].name} — {notes[noteIndex].place}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-2 mt-10">
            {notes.map((_, i) => (
              <button
                key={i}
                onClick={() => setNoteIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${i === noteIndex ? 'w-6 bg-bliss-clay' : 'w-1.5 bg-bliss-clay/20'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — FINAL CALL TO ACTION */}
      <section className="bg-white py-36 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mb-6">Your story deserves an archive.</h2>
          <p className="text-sm md:text-base text-bliss-clay/60 font-light leading-relaxed mb-10 max-w-lg mx-auto">
            We take on a limited number of commissions each season. If your date is approaching, let's talk.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActivePage('Contact')}
            className="px-10 py-4 bg-bliss-clay text-white text-xs uppercase tracking-widest rounded-none transition-transform cursor-pointer"
          >
            Begin Your Story
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}