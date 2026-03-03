import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function PublicEvents() {
  const events = [
    "Gopalpur Beach Festival",
    "Kalinganagar Festival",
    "Rajgir Mahotsav",
    "West Bengal Tourism Festival",
    "Essel Mining Bhubaneswar Conference"
  ];

  return (
    <section className="py-24 relative bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">Public & Cultural Events</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Community & Celebration</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-slate-100/40 z-0"></div>
              <div className="relative z-10 flex items-start">
                <div className="p-2 bg-gold-500/10 rounded-lg mr-4 group-hover:bg-gold-500/20 transition-colors">
                  <Star className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mt-1">{event}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Horizontal auto-scroll gallery */}
        <div className="relative w-full overflow-hidden rounded-2xl">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex space-x-4 overflow-x-auto pb-8 pt-4 px-4 snap-x hide-scrollbar">
            {[
              '/assets/domestic-jamshedpur.jpg',
              '/assets/domestic-jamshedpur2.jpg',
              '/assets/domestic-event3.jpg',
              '/assets/domestic-team.jpg',
              '/assets/domestic-event4.jpg',
              '/assets/about-tata-austram.png'
            ].map((src, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="min-w-[300px] h-[200px] rounded-xl overflow-hidden shadow-md snap-center shrink-0"
              >
                <img 
                  src={src} 
                  alt="Cultural Event" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
