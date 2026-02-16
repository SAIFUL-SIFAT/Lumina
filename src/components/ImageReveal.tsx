
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ImageReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0.3, 0.6],
    ["inset(20% 10% 20% 10% rounded 60px)", "inset(0% 0% 0% 0% rounded 0px)"]
  );

  const scale = useTransform(scrollYProgress, [0.3, 0.8], [1.2, 1]);

  return (
    <section ref={containerRef} className="h-[150vh] bg-black overflow-hidden relative">
      <motion.div
        style={{ clipPath }}
        className="absolute inset-0 w-full h-full overflow-hidden"
      >
        <motion.img
          style={{ scale }}
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000"
          className="w-full h-full object-cover"
          alt="Future Interface"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center"
          >
            <h2 className="text-5xl md:text-9xl font-black italic tracking-tighter text-white uppercase leading-none">
              Infinite<br />Expansion
            </h2>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ImageReveal;
