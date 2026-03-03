/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import DomesticEvents from './components/DomesticEvents';
import PublicEvents from './components/PublicEvents';
import InternationalEvents from './components/InternationalEvents';
import Artists from './components/Artists';
import Clients from './components/Clients';
import Consulting from './components/Consulting';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#F59E0B] selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DomesticEvents />
        <PublicEvents />
        <InternationalEvents />
        <Artists />
        <Clients />
        <Consulting />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
