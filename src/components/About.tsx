import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    "End-to-End Event Solutions",
    "Domestic & International Expertise",
    "Exhibition & PR Management",
    "Strategic Planning",
    "Travel & Logistics Integration"
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Soft blue radial fade left */}
      <div className="absolute top-1/2 -left-1/4 w-1/2 h-1/2 bg-blue-400/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://storage.googleapis.com/demo-gcp-ai-studio-preview-assets/matrix-events-hero-1.jpg" 
                alt="Matrix Events Awards Ceremony" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-900/20 to-transparent"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-400/20 rounded-full blur-2xl"></div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 md:p-12 relative overflow-hidden border-l-4 border-l-gold-500"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6 tracking-tight">
              About Matrix Events Pvt Ltd
            </h2>
            
            <div className="space-y-4 text-slate-700 leading-relaxed mb-8">
              <p>
                Matrix Events Pvt Ltd offers top-tier corporate event management services in India, catering to leading brands with both domestic and international event expertise.
              </p>
              <p>
                Known for effectiveness, innovation, and creative brilliance, we deliver tailor-made experiences with end-to-end, single-window solutions.
              </p>
              <p>
                Matrix Digital ensures an outstanding experience that encourages repeat engagement by providing comprehensive arrangements, including travel, stay, and logistics.
              </p>
              <p>
                We excel in developing audio-visuals and thematic presentations and specialize in exhibition management, PR, strategy planning, and relationship management services.
              </p>
            </div>

            <ul className="space-y-3">
              {highlights.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center text-navy-900 font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold-500 mr-3 shrink-0 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
