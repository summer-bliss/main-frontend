import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const API_BASE = 'https://admin-backend.summer-bliss-weddings.workers.dev';

export default function Gallery() {
  const [allImages, setAllImages] = useState([]);
  const [categoryKeys, setCategoryKeys] = useState([]);
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch gallery images from API
  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/gallery?page=1&limit=100`);
        const json = await res.json();

        if (json.data) {
          const keys = Object.keys(json.data); // e.g. ["Engagement", "Wedding"]
          setCategoryKeys(keys);

          // Flatten all categories into a single array with a normalised tag
          const flat = keys.flatMap((cat) =>
            (json.data[cat] || []).map((img) => ({
              id: img.id,
              tag: cat.toLowerCase(),
              src: img.image_url,
              title: img.title || cat,
              location: img.description || '',
              category: cat,
            }))
          );
          setAllImages(flat);
        }
      } catch (err) {
        console.error('Failed to fetch gallery:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Build tab list dynamically: All + one per API category
  const categories = [
    { key: 'all', label: 'All' },
    ...categoryKeys.map((cat) => ({ key: cat.toLowerCase(), label: cat })),
  ];

  const filtered =
    filter === 'all' ? allImages : allImages.filter((img) => img.tag === filter);

  const activeIndex = filtered.findIndex((img) => img.id === activeId);
  const activeImage = activeIndex >= 0 ? filtered[activeIndex] : null;

  const goTo = useCallback(
    (dir) => {
      if (activeIndex < 0) return;
      const next = (activeIndex + dir + filtered.length) % filtered.length;
      setActiveId(filtered[next].id);
    },
    [activeIndex, filtered]
  );

  useEffect(() => {
    if (activeId === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveId(null);
      if (e.key === 'ArrowRight') goTo(1);
      if (e.key === 'ArrowLeft') goTo(-1);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeId, goTo]);

  return (
    <div className="pt-32 pb-28 px-4 md:px-12 max-w-7xl mx-auto min-h-screen bg-white">

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-bliss-clay/40 block mb-3 md:mb-4"
        >
          Portfolio Collections
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-3xl md:text-6xl tracking-tight mb-4 md:mb-6"
        >
          Summer Bliss Archives.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[11px] md:text-sm text-bliss-clay/60 font-light leading-relaxed mb-8 md:mb-10 px-4"
        >
          Every frame documented, uncropped in intent — a single consistent format so the story reads, not the sizing.
        </motion.p>

        {/* Filter Selection Tabs — built dynamically from API category keys */}
        <div className="inline-flex items-center gap-1 bg-[#F7F5F1] p-1.5 rounded-full scale-90 sm:scale-100">
          {categories.map(({ key, label }) => {
            const count =
              key === 'all'
                ? allImages.length
                : allImages.filter((i) => i.tag === key).length;
            const isActive = filter === key;
            return (
              <button
                key={key}
                onClick={() => { setFilter(key); setActiveId(null); }}
                className={`relative px-4 sm:px-5 py-2 text-[10px] sm:text-xs uppercase tracking-widest rounded-full transition-colors cursor-pointer ${isActive ? 'text-white' : 'text-bliss-clay/50 hover:text-bliss-clay'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="pillBackground"
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                    className="absolute inset-0 bg-bliss-clay rounded-full"
                  />
                )}
                <span className="relative z-10">
                  {label}{' '}
                  <span className="opacity-60 text-[9px] ml-0.5">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center py-32">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-bliss-clay/40 block"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      )}

      {/* GRID CONFIGURATION: Standardized to 2 columns on mobile layout view */}
      {!loading && (
        <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, index) => (
              <motion.button
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: index * 0.03 }}
                key={img.id}
                onClick={() => setActiveId(img.id)}
                className="interactive-card group w-full aspect-[4/5] bg-[#FAF9F6] overflow-hidden relative text-left cursor-pointer"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Index marker overlay counter */}
                <span className="absolute top-2 left-2 sm:top-4 sm:left-4 text-[8px] sm:text-[10px] tracking-widest text-white/80 bg-black/20 backdrop-blur-sm px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Dynamic Title Gradient Box - hidden on extra small text profiles for crisp display */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3 sm:p-5">
                  <p className="font-serif text-sm sm:text-lg italic text-white leading-tight truncate">{img.title}</p>
                  <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-white/70 mt-0.5 sm:mt-1 truncate">{img.location}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {!loading && filtered.length === 0 && (
        <p className="text-sm text-bliss-clay/40 text-center py-20">No frames in this collection yet.</p>
      )}

      {/* LIGHTBOX DRAWER SHIFT INTERACTION */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md flex flex-col justify-center items-center p-4 md:p-12 cursor-zoom-out"
          >
            <button
              className="absolute top-6 right-6 text-bliss-clay/50 hover:text-bliss-clay transition-colors p-2 z-10"
              onClick={() => setActiveId(null)}
              aria-label="Close"
            >
              <X size={26} strokeWidth={1.5} />
            </button>

            <button
              className="absolute left-2 md:left-8 text-bliss-clay/40 hover:text-bliss-clay transition-colors p-3 z-10"
              onClick={(e) => { e.stopPropagation(); goTo(-1); }}
              aria-label="Previous image"
            >
              <ChevronLeft size={30} strokeWidth={1.2} />
            </button>

            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', damping: 25 }}
              className="max-w-4xl max-h-[70vh] md:max-h-[80vh] bg-[#FAF9F6] border border-bliss-clay/5 shadow-2xl overflow-hidden p-1.5 md:p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="max-w-full max-h-[65vh] md:max-h-[75vh] object-contain mx-auto"
              />
            </motion.div>

            <button
              className="absolute right-2 md:right-8 text-bliss-clay/40 hover:text-bliss-clay transition-colors p-3 z-10"
              onClick={(e) => { e.stopPropagation(); goTo(1); }}
              aria-label="Next image"
            >
              <ChevronRight size={30} strokeWidth={1.2} />
            </button>

            <div className="text-center mt-4 md:mt-6 max-w-sm pointer-events-none px-4">
              <h3 className="font-serif text-xl md:text-2xl tracking-tight text-bliss-clay">{activeImage.title}</h3>
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-bliss-clay/50 mt-0.5 md:mt-1">{activeImage.location}</p>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-bliss-clay/30 mt-2 md:mt-3">
                {activeIndex + 1} / {filtered.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}