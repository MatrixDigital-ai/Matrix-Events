import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">Get In Touch</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Start The Conversation</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-8 text-center relative group"
          >
            <div className="absolute inset-0 bg-navy-900/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 mb-6 relative">
              <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-md group-hover:blur-xl transition-all"></div>
              <MapPin className="w-8 h-8 text-navy-800 relative z-10" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-2">Headquarters</h3>
            <p className="text-slate-600">21/1B Fern Road, Golpark,<br/>Fern Place, Kolkata 700019</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-8 text-center relative group"
          >
            <div className="absolute inset-0 bg-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-50 to-orange-100 mb-6 relative">
              <div className="absolute inset-0 bg-gold-400/20 rounded-full blur-md group-hover:blur-xl transition-all"></div>
              <Phone className="w-8 h-8 text-gold-500 relative z-10" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-2">Phone</h3>
            <p className="text-slate-600">+91 9830031426<br/>&nbsp;</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="glass-card p-8 text-center relative group"
          >
            <div className="absolute inset-0 bg-navy-900/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 mb-6 relative">
              <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-md group-hover:blur-xl transition-all"></div>
              <Mail className="w-8 h-8 text-navy-800 relative z-10" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-2">Email</h3>
            <p className="text-slate-600">matrixevents2026@gmail.com<br/>&nbsp;</p>
          </motion.div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6">
          <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-navy-900 hover:text-gold-500 hover:scale-110 transition-all">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-navy-900 hover:text-gold-500 hover:scale-110 transition-all">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-navy-900 hover:text-gold-500 hover:scale-110 transition-all">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
