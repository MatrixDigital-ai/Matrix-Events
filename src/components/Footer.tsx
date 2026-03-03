import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-navy text-white pt-16 pb-8 overflow-hidden">
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          
          {/* Left */}
          <div>
            <a href="#home" className="inline-block mb-4 relative">
              <Logo className="w-32" light={true} />
              <div className="absolute -inset-2 bg-white/10 blur-xl rounded-full -z-10"></div>
            </a>
            <p className="text-slate-300 max-w-sm text-lg font-light">
              Strategic Experience Design for Global Brands
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col md:items-end justify-center">
            <div className="flex flex-wrap gap-6 md:gap-8">
              <a href="#home" className="text-slate-300 hover:text-gold-500 transition-colors">Home</a>
              <a href="#about" className="text-slate-300 hover:text-gold-500 transition-colors">About Us</a>
              <a href="#consulting" className="text-slate-300 hover:text-gold-500 transition-colors">Consulting</a>
              <a href="#contact" className="text-slate-300 hover:text-gold-500 transition-colors">Contact</a>
            </div>
          </div>
          
        </div>

        {/* Gold divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent mb-8"></div>

        <div className="text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Matrix Events Pvt Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
