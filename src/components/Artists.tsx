import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const artists = [
  {
    image: "https://img.sanishtech.com/u/526176728933cb883ab47baabc8b60ea.jpg",
    alt: "Sukhwinder Singh"
  },
  {
    image: "https://img.sanishtech.com/u/145486b55196a68de887ff4da5534e86.jpg",
    alt: "Shreya Ghoshal"
  },
  {
    image: "https://img.sanishtech.com/u/27f7a308fb57bf5e78a841d55d1c97d6.jpg",
    alt: "Sonu Nigam"
  },
  {
    image: "https://img.sanishtech.com/u/23d68ca4614e80b7e9ce8a06ed306d57.jpg",
    alt: "Shaan"
  },
  {
    image: "https://img.sanishtech.com/u/c6ba1fb1bb34a7719e2129fac33d3f77.jpg",
    alt: "Ankit Tiwari"
  },
  {
    image: "https://img.sanishtech.com/u/ebec3ea5d2638871e93cf4a5b45bf410.png",
    alt: "Salim-Sulaiman, Salman Ali and more"
  }
];

export default function Artists() {
  return (
    <section id="artists" className="py-24 bg-slate-50 overflow-hidden relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0F172A 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">Artists We Have Worked With</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Celebrity & Artist Management</p>
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-20 bg-gold-500 rounded-full"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artists.map((artist, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group rounded-2xl overflow-hidden shadow-xl bg-white aspect-[4/3]"
            >
              <img 
                src={artist.image} 
                alt={artist.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="flex items-center text-white">
                  <Star className="w-5 h-5 text-gold-500 mr-2 fill-gold-500" />
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Featured Text Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col justify-center p-8 bg-navy-900 rounded-2xl text-white shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-4 text-gold-500">Unforgettable Experiences</h3>
            <p className="text-slate-300 leading-relaxed">
              From Bollywood superstars to international musical sensations, we have managed and collaborated with the finest talent to create spectacular events that resonate.
            </p>
            <div className="mt-8 flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-navy-900 bg-slate-700 flex items-center justify-center">
                    <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium text-slate-400">100+ Artists Managed</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
