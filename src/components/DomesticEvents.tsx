import { motion } from 'motion/react';

export default function DomesticEvents() {
  const events = [
    "Tata Steel Galvano Launch – Across 6 Cities",
    "Tata Structura Launch – Across 2 Cities",
    "Tata Steel Dealer Meets – Across Multiple Locations",
    "Tata Steel Aspire Launch – Jamshedpur",
    "Tata Tubes 50 Years Celebration – Jamshedpur",
    "Tata Tubes Parivaar Meet – ITC, Manesar",
    "Tata Steel Kalinganagar Plant Launch",
    "Structural Symphony Meet – Tata Steel & L&T",
    "JCAPCPL Plant Launch",
    "Tata BlueScope Plant Launch",
    "Tata BlueScope Durashine Launch – Across 9 Cities",
    "Tata BlueScope Lysaght Conference – Across 3 Cities",
    "Lafarge Concreto Launch – Across 4 Cities",
    "Indian Institute of Metallurgy – Exhibition & Convention",
    "Tata Building India Felicitation Ceremonies"
  ];

  return (
    <section className="py-24 relative bg-white overflow-hidden">
      {/* Subtle blue radial glow */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(30,64,175,0.05),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center lg:text-left"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">Domestic Events</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Nationwide Execution</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: List */}
          <div className="lg:col-span-5 glass-card p-6 md:p-8 max-h-[600px] overflow-y-auto custom-scrollbar">
            <ul className="space-y-2">
              {events.map((event, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex items-start p-3 rounded-xl hover:bg-gold-500/10 transition-colors duration-300 cursor-default"
                >
                  <span className="w-2 h-2 rounded-full bg-gold-500 mt-2 mr-4 shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></span>
                  <span className="text-slate-700 font-medium group-hover:text-navy-900 group-hover:translate-x-1 transition-transform duration-300">
                    {event}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right: Collage */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 relative">
            <motion.div 
              whileHover={{ scale: 1.02, rotate: -1 }}
              className="rounded-2xl overflow-hidden shadow-lg h-64 mt-8 relative group"
            >
              <img src="https://storage.googleapis.com/demo-gcp-ai-studio-preview-assets/matrix-events-hero-1.jpg" alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02, rotate: 1 }}
              className="rounded-2xl overflow-hidden shadow-lg h-80 relative group"
            >
              <img src="https://storage.googleapis.com/demo-gcp-ai-studio-preview-assets/matrix-events-hero-2.jpg" alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02, rotate: 1 }}
              className="rounded-2xl overflow-hidden shadow-lg h-56 col-span-2 relative group"
            >
              <img src="https://storage.googleapis.com/demo-gcp-ai-studio-preview-assets/matrix-events-hero-1.jpg" alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
