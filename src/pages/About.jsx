import { motion } from 'framer-motion';

export default function About() {
  const values = [
    {
      title: "Unscripted Intimacy",
      desc: "We avoid forced posing or artificial directions. Our focus remains fixed on the candid stillness between moments quiet glances, unprompted laughter, and delicate touch."
    },
    {
      title: "Architectural Precision",
      desc: "Every frame is composed with intentional geometry and dynamic negative space, allowing light and natural surroundings to frame your connection authentically."
    },
    {
      title: "Archival Permanence",
      desc: "We color grade with restrained, true to life tones, ensuring your visual heirloom withstands shifting aesthetic trends for generations to come."
    }
  ];

  const stats = [
    { label: "Years Documenting", value: "7+" },
    { label: "Luxury Ceremonies", value: "200+" },
    { label: "Clients", value: "8K+" },
    { label: "Published Editorials", value: "200+" }
  ];

  return (
    <div className="pt-32 pb-28 px-6 md:px-12 max-w-7xl mx-auto min-h-screen bg-white">
      
      {/* SECTION 1: EDITORIAL HEADER & PORTRAIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-32">
        
        {/* Left Column — Multi-Layered Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Rounded Corners Applied to Container */}
          <div className="w-full aspect-[3/4] bg-[#F4F1EA] overflow-hidden relative shadow-md rounded-2xl">
            <img 
              src="https://res.cloudinary.com/dtscqhcop/image/upload/v1785037462/MY_xvxmhd.jpg" 
              alt="Lead wedding photographer profile portrait" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Aesthetic Plate with Rounded Corners */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute -bottom-6 -right-4 sm:-right-8 bg-[#FAF9F6] border border-[#1C1A17]/10 p-5 shadow-xl hidden sm:block max-w-[200px] rounded-2xl"
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#1C1A17]/40 mb-1">Creative Director</p>
            <p className="font-serif text-base italic text-[#1C1A17]/90 leading-tight">Summer Bliss Studio</p>
          </motion.div>
        </motion.div>

        {/* Right Column — Editorial Manifesto */}
        <div className="lg:col-span-7">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.4em] text-[#1C1A17]/50 block mb-4"
          >
            Behind The Lens
          </motion.span>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl tracking-tight leading-[1.08] mb-8"
          >
            A quiet observer of <br />
            <span className="font-light italic">unscripted romance</span>.
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-6 text-sm md:text-base text-[#1C1A17]/70 font-light leading-relaxed max-w-2xl"
          >
            <p>
              Founded by <span className="font-semibold text-[#1C1A17]">Dhanushka Prasad</span> under the principle that luxury photography should feel effortless rather than orchestrated, Summer Bliss Weddings approaches every union as a distinct visual chronicle.
            </p>
            <p>
              We blend the refined elegance of fine-art fashion editorial work with the raw, emotional authenticity of documentarian photojournalism. We move quietly through your celebration, capturing genuine intimacy without ever interrupting its natural flow.
            </p>
          </motion.div>
        </div>

      </div>

      {/* SECTION 2: STATISTICAL METRICS BAR */}
      <section className="py-12 md:py-16 border-y border-[#1C1A17]/10 mb-32 bg-[#FAF9F6]/50 rounded-2xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-center text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center h-full"
            >
              <span className="font-serif text-4xl md:text-5xl text-[#1C1A17] mb-2 leading-none">{stat.value}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#1C1A17]/60 font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE PHILOSOPHY CARDS */}
      <div className="mb-20">
        <div className="max-w-xl mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#1C1A17]/40 block mb-3">Core Pillars</span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight">Our Pillars of Craft.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="interactive-card bg-[#FAF9F6] border border-[#1C1A17]/10 p-8 md:p-10 flex flex-col justify-between group hover:border-[#1C1A17] transition-colors duration-500 rounded-2xl"
            >
              <div>
                <span className="font-serif text-xl italic text-[#1C1A17]/40 block mb-6">0{i+1}</span>
                <h3 className="font-serif text-2xl mb-4 tracking-tight">{val.title}</h3>
                <p className="text-xs md:text-sm text-[#1C1A17]/60 font-light leading-relaxed">{val.desc}</p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#1C1A17]/5 flex justify-end">
                <span className="text-[10px] uppercase tracking-widest text-[#1C1A17]/30 group-hover:text-[#1C1A17] transition-colors">Standard Of Excellence</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}