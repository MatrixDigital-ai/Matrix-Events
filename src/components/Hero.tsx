import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/demo-gcp-ai-studio-preview-assets/matrix-events-hero-2.jpg"
          alt="Corporate Event"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC] via-transparent to-transparent"></div>
      </div>

      {/* Subtle floating particles (simulated with CSS/motion) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gold-500/30 blur-sm"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6"
        >
          Crafting Unforgettable Experiences <br className="hidden md:block" />
          <span className="text-gradient-gold">That Define Brands</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto mb-10 font-light"
        >
          We design, produce, and execute world-class corporate events for leading brands across India and internationally.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-gold text-white font-medium hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300"
          >
            View Our Work
          </a>
          <a
            href="#consulting"
            className="w-full sm:w-auto px-8 py-4 rounded-full glass text-white font-medium hover:bg-white/20 transition-all duration-300"
          >
            Book 20-Min Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
