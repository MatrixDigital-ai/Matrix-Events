import { motion } from 'motion/react';
import { Globe2 } from 'lucide-react';

export default function InternationalEvents() {
  const events = [
    { name: "Construction Conclave", location: "Dubai" },
    { name: "Driving Steel Conferences", location: "Pattaya & Abu Dhabi" },
    { name: "Tata Steel Manufacturing Conference", location: "Hong Kong" },
    { name: "Tata Steel HRM Conference", location: "Hong Kong" },
    { name: "Tata Steelium Launch", location: "Colombo" },
    { name: "Tata Steelium 10th Anniversary", location: "Vienna" },
    { name: "Tata Steel Tubes Division Meets", location: "Dubai, Malaysia, Kuala Lumpur, Vietnam, Cambodia, Shanghai" },
    { name: "Tata Steel Flat Products Meets", location: "Mauritius, Hong Kong, Bali" },
    { name: "Tata Tiscon Parivaar Meets", location: "Beijing, Bali, Istanbul, Moscow, St. Petersburg, Cape Town" },
    { name: "Tata Steel TQM Meet", location: "Bali & Rome" },
    { name: "TMILL Meet", location: "Langkawi & Abu Dhabi" },
    { name: "Tata Tiscon Readybuild Meet", location: "Singapore" },
    { name: "Tata Agrico Meet", location: "Istanbul" },
    { name: "BPRS Meet", location: "Barcelona & Madrid" },
    { name: "Tata Steel Engineering & Projects Meet", location: "Bangkok" },
    { name: "Tata Tinplate – International Conference", location: "Tinplate Packaging" }
  ];

  return (
    <section className="py-24 relative bg-white overflow-hidden">
      {/* Faint world map texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">International Events</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Global Reach</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 8) * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card p-6 flex items-start group hover:shadow-xl transition-all duration-300"
            >
              <div className="p-3 bg-slate-50 rounded-full mr-4 group-hover:bg-gold-500/10 transition-colors">
                <Globe2 className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-navy-900 mb-1">{event.name}</h3>
                <p className="text-gold-500 font-medium text-sm">{event.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Gallery */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { src: '/assets/intl-dubai.jpg', alt: 'Dubai Event' },
            { src: '/assets/intl-russia9.jpg', alt: 'Russia Event' },
            { src: '/assets/intl-russia4.jpg', alt: 'Russia Conference' },
            { src: '/assets/intl-russia1.jpg', alt: 'International Gathering' },
            { src: '/assets/intl-event1.jpg', alt: 'Global Event' },
            { src: '/assets/intl-event2.jpg', alt: 'International Conference' },
          ].map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] group"
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
