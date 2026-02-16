
import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Zap, Globe, X, Shield, Terminal } from 'lucide-react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import FeatureScroll from './components/FeatureScroll.tsx';
import HorizontalShowcase from './components/HorizontalShowcase.tsx';
import TechStack from './components/TechStack.tsx';
import Cursor from './components/Cursor.tsx';
import ParallaxSection from './components/ParallaxSection.tsx';
import ImageReveal from './components/ImageReveal.tsx';
import BackgroundReveal from './components/BackgroundReveal.tsx';
import Footer from './components/Footer.tsx';
import SmoothScroll from './components/SmoothScroll.tsx';

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, tag: string, desc: string }> = ({ icon, title, tag, desc }) => (
  <motion.div
    whileHover={{ y: -10, borderColor: 'rgba(255,255,255,0.2)' }}
    className="glass p-8 md:p-10 rounded-[30px] md:rounded-[40px] flex flex-col h-full group"
  >
    <div className="mb-auto">
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 text-white group-hover:bg-white group-hover:text-black transition-all duration-500">
        {icon}
      </div>
      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-2 block">{tag}</span>
      <h3 className="text-3xl font-bold mb-4 italic tracking-tight">{title}</h3>
    </div>
    <p className="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">{desc}</p>
  </motion.div>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-black text-white selection:bg-white/30">
        <Cursor />
        <ParallaxSection />

        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-white to-purple-600 z-[100] origin-left"
          style={{ scaleX }}
        />

        <Navbar onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} />

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black backdrop-blur-3xl flex flex-col items-center justify-center"
            >
              <motion.button
                whileHover={{ rotate: 90 }}
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-8 right-8 text-white p-4"
              >
                <X size={32} />
              </motion.button>
              <nav className="flex flex-col items-center space-y-6">
                {['Vision', 'Editions', 'Ecosystem', 'Enterprise', 'Careers'].map((item, i) => (
                  <motion.a
                    key={item}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    href="#"
                    className="text-4xl md:text-7xl font-black italic tracking-tighter hover:text-white/40 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.toUpperCase()}
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="">
          <Hero />

          <section className="py-32 px-6 md:px-12 bg-black border-t border-white/5 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-white to-transparent" />

            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="mb-20 text-center"
              >
                <span className="text-xs font-bold tracking-[0.4em] uppercase text-white/40 mb-8 block">Architecture</span>
                <h2 className="text-4xl md:text-8xl font-black tracking-tighter mb-8 md:mb-12 italic leading-[0.9]">
                  THE CORE<br />RE-ENGINEERED
                </h2>
                <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
                  Rebuilding the global trade infrastructure for the next billion transactions.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <FeatureCard
                  icon={<Zap size={24} />}
                  title="Nano-Latent"
                  tag="Engine"
                  desc="Response times reduced to under 12ms globally."
                />
                <FeatureCard
                  icon={<Globe size={24} />}
                  title="Multi-Node"
                  tag="Cloud"
                  desc="Automatic failover across 42 global regions."
                />
                <FeatureCard
                  icon={<Shield size={24} />}
                  title="Vault-Zero"
                  tag="Security"
                  desc="Quantum-resistant encryption for every layer."
                />
                <FeatureCard
                  icon={<Terminal size={24} />}
                  title="Dev-Ready"
                  tag="SDK"
                  desc="TypeScript-first SDK with built-in tracing."
                />
              </div>
            </div>
          </section>

          <HorizontalShowcase />

          <BackgroundReveal />

          <ImageReveal />

          <TechStack />

          <FeatureScroll />

          <section className="py-48 bg-zinc-950 flex flex-col items-center text-center px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-5xl md:text-9xl font-black mb-8 md:mb-12 tracking-tighter leading-[0.9] italic">
                LIMITLESS<br />POSSIBILITIES
              </h2>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="px-12 py-6 bg-white text-black rounded-full font-bold text-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                  Join the Network <ArrowRight size={24} />
                </button>
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
};



export default App;
