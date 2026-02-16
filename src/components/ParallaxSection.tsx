
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxSection: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scale = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 1.2]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-20">
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full border border-white/10 flex items-center justify-center"
      >
        <div className="w-[80%] h-[80%] rounded-full border border-white/5" />
      </motion.div>
      
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-[60%] left-[5%] w-[300px] h-[600px] bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl rounded-full"
      />
      
      <motion.div 
        style={{ scale }}
        className="absolute top-[40%] right-[20%] w-[1px] h-screen bg-gradient-to-b from-transparent via-white/20 to-transparent"
      />
    </div>
  );
};

export default ParallaxSection;
