import { motion } from 'motion/react';

const clients = [
  {
    id: 1,
    image: 'https://img.sanishtech.com/u/04473110bf69ec0f1e443c335712766b.png',
    alt: 'Partner Companies Set 1'
  }
];

export default function Clients() {
  return (
    <section id="clients" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Trusted by Global Brands
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto italic">
            "Our success is defined by the caliber of organizations that trust us with their most prestigious events."
          </p>
        </motion.div>

        <div className="space-y-12">
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-slate-50 rounded-2xl p-8 md:p-12 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <img
                src={client.image}
                alt={client.alt}
                className="w-full h-auto object-contain grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold">
            & More than 500+ successful collaborations worldwide
          </p>
        </motion.div>
      </div>
    </section>
  );
}
