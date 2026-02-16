
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const words = "THE FUTURE IS".split(" ");
  const mainTitle = "AUTONOMOUS".split("");

  return (
    <section className="relative min-h-[90vh] md:min-h-[100vh] flex flex-col items-center justify-center px-6 overflow-hidden pt-20 md:pt-32 pb-20">
      <motion.div style={{ y: y1, opacity }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[15%] w-48 md:w-72 h-48 md:h-72 bg-blue-500/10 rounded-full blur-[80px] md:blur-[100px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-64 md:w-96 h-64 md:h-96 bg-purple-500/10 rounded-full blur-[100px] md:blur-[120px]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="text-center max-w-7xl z-10"
      >
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-4 md:mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl md:text-6xl font-black italic tracking-tighter opacity-40 uppercase"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <h1 className="text-[14vw] md:text-[180px] font-black tracking-tighter leading-[0.8] mb-8 md:mb-12 italic flex flex-wrap justify-center break-all">
          {mainTitle.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 100, opacity: 0, rotateX: -90 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              transition={{ delay: 0.3 + i * 0.05, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-gradient inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-lg md:text-3xl text-gray-500 max-w-3xl mx-auto mb-10 md:mb-16 leading-relaxed font-light italic"
        >
          Building the operating system for global trade. Faster, smarter, and more resilient than ever before.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
        >
          <button className="group w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 bg-white text-black rounded-full font-black text-lg md:text-xl hover:scale-105 active:scale-95 transition-all overflow-hidden relative">
            <span className="relative z-10 uppercase tracking-widest">Explore Edition</span>
            <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left opacity-10" />
          </button>
          <button className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 bg-transparent border border-white/20 rounded-full font-black text-lg md:text-xl hover:bg-white/5 transition-colors uppercase tracking-widest">
            Watch Keynote
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="mt-32 md:mt-48 w-full max-w-7xl aspect-[4/3] md:aspect-[21/9] rounded-[30px] md:rounded-[60px] overflow-hidden border border-white/10 relative shadow-2xl z-0"
      >
        <img
          src="https://picsum.photos/seed/edition/2000/1000"
          alt="Lumina Interface"
          className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[3s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
      </motion.div>
    </section>
  );
};

export default Hero;
