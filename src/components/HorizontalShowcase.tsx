
import React, { useRef, useEffect, useLayoutEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const items = [
  {
    title: "Graph Engine",
    description: "New relationship-first data model for complex inventories.",
    color: "bg-blue-600",
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Spatial UI",
    description: "Built-in support for Apple Vision Pro and Quest 3 web stores.",
    color: "bg-zinc-800",
    image: "https://images.unsplash.com/photo-1633177317976-3f9bc45e1d1d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Liquid Edge",
    description: "Server-side rendering at the global edge in <50ms.",
    color: "bg-purple-600",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Carbon-Sync",
    description: "Built-in carbon tracking for every delivery route.",
    color: "bg-emerald-600",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Quantum Pay",
    description: "Zero-knowledge proof validation for ultimate privacy.",
    color: "bg-orange-600",
    image: "https://images.unsplash.com/photo-1621504450181-5d356f63d3ee?auto=format&fit=crop&q=80&w=800"
  }
];

const HorizontalShowcase: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [xRange, setXRange] = useState(0);

  useLayoutEffect(() => {
    const calculateRange = () => {
      if (containerRef.current) {
        const totalWidth = containerRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        setXRange(totalWidth - viewportWidth);
      }
    };

    calculateRange();

    const resizeObserver = new ResizeObserver(() => {
      calculateRange();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', calculateRange);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', calculateRange);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const xTranslate = useTransform(scrollYProgress, [0, 1], [0, -xRange]);
  const smoothX = useSpring(xTranslate, {
    stiffness: 60,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section
      ref={targetRef}
      className="relative bg-black"
      style={{ height: xRange > 0 ? `${xRange * 0.7 + window.innerHeight}px` : '400vh' }}
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">

        {/* Parallax Background Text */}
        <motion.div
          style={{ x: useTransform(scrollYProgress, [0, 1], ["5%", "-20%"]) }}
          className="absolute inset-0 flex items-center pointer-events-none opacity-[0.03] whitespace-nowrap"
        >
          <span className="text-[60vw] md:text-[40vw] font-black italic uppercase">2026 EDITION</span>
        </motion.div>

        <motion.div
          ref={containerRef}
          style={{ x: smoothX }}
          className="flex gap-10 md:gap-20 px-[5vw] md:px-[10vw] items-center"
        >
          {/* Introduction Card */}
          <div className="min-w-[80vw] md:min-w-[60vw] shrink-0">
            <h2 className="text-6xl md:text-[160px] font-black italic tracking-tighter leading-none">
              PRODUCT<br />MOMENTS
            </h2>
          </div>

          {items.map((item, idx) => (
            <ProductCard key={idx} item={item} />
          ))}

          {/* Final Call to Action */}
          <div className="min-w-[80vw] md:min-w-[60vw] shrink-0 flex items-center justify-center">
            <div className="p-10 md:p-20 glass rounded-[40px] md:rounded-[80px] border border-white/20">
              <h3 className="text-3xl md:text-5xl font-black italic uppercase">Ready?</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
const ProductCard: React.FC<{ item: any }> = ({ item }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -30 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative min-w-[75vw] md:min-w-[32vw] aspect-[4/5] rounded-[64px] overflow-hidden bg-zinc-900 border border-white/10 cursor-none shadow-[0_0_100px_rgba(0,0,0,0.5)]"
    >
      <motion.div style={{ y: imgY }} className="absolute inset-0 h-[120%] -top-[10%]">
        <img
          src={item.image}
          className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-all duration-1000 ease-out scale-110"
          alt={item.title}
        />
      </motion.div>

      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent">
        <div className="overflow-hidden mb-4 md:mb-6">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            transition={{ duration: 1, delay: 0.2 }}
            className={`h-1.5 md:h-2 ${item.color} rounded-full`}
          />
        </div>
        <h3 className="text-2xl md:text-5xl font-black mb-4 md:mb-6 italic tracking-tighter leading-none uppercase">
          {item.title}
        </h3>
        <p className="text-sm md:text-xl text-gray-400 group-hover:text-white transition-colors duration-500 font-light leading-relaxed max-w-md">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};

export default HorizontalShowcase;
