
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const features = [
  {
    id: '01',
    title: "Liquid Payments",
    desc: "Settlement in milliseconds across any local payment method. We've removed the friction from global trade.",
    bg: "bg-zinc-900",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: '02',
    title: "Autonomous Logistics",
    desc: "AI that predicts inventory needs before your customers do. Fully integrated with global shipping nodes.",
    bg: "bg-[#111]",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: '03',
    title: "Universal Store",
    desc: "One engine, infinite storefronts. Headless, liquid, and blazingly fast on every device.",
    bg: "bg-white",
    light: true,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
  }
];

const FeatureScroll: React.FC = () => {
  return (
    <section className="bg-black py-40">
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter">BEYOND THE HORIZON</h2>
      </div>

      <div className="flex flex-col gap-0">
        {features.map((feature, i) => (
          <FeatureCard key={feature.id} feature={feature} index={i} total={features.length} />
        ))}
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ feature: any, index: number, total: number }> = ({ feature, index, total }) => {
  return (
    <div className="sticky top-[5vh] md:top-[12vh] min-h-[70vh] md:h-[85vh] flex items-center justify-center px-4 md:px-6 py-6 md:py-0">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ margin: "-10% 0% -10% 0%" }}
        style={{
          zIndex: index + 1,
          marginTop: index * 10,
        }}
        className={`w-full max-w-7xl min-h-[50vh] md:h-[75vh] rounded-[30px] md:rounded-[60px] shadow-2xl overflow-hidden flex flex-col md:flex-row items-center border border-white/10 ${feature.bg} ${feature.light ? 'text-black' : 'text-white'}`}
      >
        <div className="flex-1 p-8 md:p-24 w-full flex flex-col justify-center">
          <span className={`text-[10px] md:text-xs font-black mb-6 md:mb-12 block tracking-[0.5em] uppercase opacity-30`}>
            {feature.id} / 0{total}
          </span>
          <h3 className="text-3xl md:text-8xl font-black italic tracking-tighter mb-6 md:mb-10 leading-[0.8]">
            {feature.title.toUpperCase()}
          </h3>
          <p className={`text-base md:text-2xl leading-relaxed max-w-xl opacity-60 font-light`}>
            {feature.desc}
          </p>
          <button className={`mt-8 md:mt-14 w-full sm:w-fit px-8 md:px-10 py-4 md:py-5 rounded-full font-black text-xs tracking-widest transition-all ${feature.light ? 'bg-black text-white hover:scale-105 active:scale-95' : 'bg-white text-black hover:scale-105 active:scale-95'}`}>
            VIEW SPEC
          </button>
        </div>
        <div className="flex-1 w-full h-64 md:h-full relative group overflow-hidden">
          <motion.img
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 2 }}
            src={feature.image}
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            alt=""
          />
          <div className={`absolute inset-0 ${feature.light ? 'bg-black/5' : 'bg-white/5'} group-hover:opacity-0 transition-opacity`} />
        </div>
      </motion.div>
    </div>
  );
};

export default FeatureScroll;
