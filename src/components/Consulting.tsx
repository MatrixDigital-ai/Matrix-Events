import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Target, PieChart, Lightbulb, CheckCircle2 } from 'lucide-react';

export default function Consulting() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="consulting" className="py-24 relative overflow-hidden">
      {/* Soft gold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FDBA74]/20 to-[#F59E0B]/10 z-0"></div>
      
      {/* Abstract pattern texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:20px_20px] z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 tracking-tight mb-4">
              Book a 20-Minute <br/> Online Consultation
            </h2>
            <p className="text-xl text-navy-800/80 mb-10 font-light">
              Let’s discuss your vision and map the experience.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="p-3 bg-white rounded-xl shadow-sm mr-5 shrink-0">
                  <Target className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-navy-900 mb-2">Strategic Event Feasibility</h4>
                  <p className="text-slate-700">Assess the viability and core objectives of your upcoming corporate event.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-3 bg-white rounded-xl shadow-sm mr-5 shrink-0">
                  <PieChart className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-navy-900 mb-2">Budget Planning Insight</h4>
                  <p className="text-slate-700">Gain clarity on resource allocation for maximum impact and ROI.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-3 bg-white rounded-xl shadow-sm mr-5 shrink-0">
                  <Lightbulb className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-navy-900 mb-2">Creative Direction Mapping</h4>
                  <p className="text-slate-700">Brainstorm thematic concepts that align perfectly with your brand identity.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-card p-8 md:p-10 relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-400/30 rounded-full blur-3xl"></div>
              
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-16 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">Request Received</h3>
                  <p className="text-slate-600">Our strategy architect will contact you shortly to confirm your consultation time.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1">Name</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1">Company</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all" placeholder="Acme Corp" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-1">Email</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1">Event Type</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all text-slate-700">
                        <option>Corporate Conference</option>
                        <option>Product Launch</option>
                        <option>Exhibition</option>
                        <option>Dealer Meet</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1">Preferred Date</label>
                      <input required type="date" className="w-full px-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all text-slate-700" />
                    </div>
                  </div>
                  <button type="submit" className="w-full mt-4 bg-gradient-gold text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 relative overflow-hidden group">
                    <span className="relative z-10">Request Consultation</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
