
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BackgroundReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 0.9]);
  const blur = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], ["blur(20px)", "blur(0px)", "blur(0px)", "blur(20px)"]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-black overflow-hidden flex items-center justify-center">
      <motion.div
        style={{ opacity, scale, filter: blur }}
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000"
          className="w-full h-full object-cover"
          alt="Abstract Background"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1 }}
        >
          <span className="text-xs font-bold tracking-[0.5em] text-white/50 mb-12 block uppercase">Foundational Shift</span>
          <h2 className="text-6xl md:text-[120px] font-black italic tracking-tighter leading-none mb-12">
            DESIGNED FOR<br />THE DECADE.
          </h2>
          <p className="text-2xl text-gray-400 max-w-2xl mx-auto italic font-light">
            We don't build for tomorrow. We build for the next ten years of human interaction.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BackgroundReveal;
