
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Cpu, Cloud, Globe2, Activity } from 'lucide-react';

const tools = [
  { icon: <Code2 />, label: "Typed API" },
  { icon: <Database />, label: "Edge DB" },
  { icon: <Cpu />, label: "AI Core" },
  { icon: <Cloud />, label: "SLA 100%" },
  { icon: <Globe2 />, label: "CDW" },
  { icon: <Activity />, label: "Realtime" },
];

const TechStack: React.FC = () => {
  return (
    <section className="py-60 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl flex flex-col items-center justify-center text-center group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 text-white/40 group-hover:text-white group-hover:bg-white/10 transition-all">
                {tool.icon}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-white/30 group-hover:text-white transition-colors">
                {tool.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
