import SectionTitle from "../common/SectionTitle";
import { experienceData } from "../../data/experienceData";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <SectionTitle title="Experience" subtitle="My professional journey" />
        
        <div className="max-w-3xl mx-auto">
          {experienceData.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-8 pb-12 border-l-2 border-slate-700 last:pb-0"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 bg-primary rounded-full"></div>
              <div className="mb-2 text-sm text-primary font-mono">{item.duration}</div>
              <h3 className="text-xl font-bold text-white">{item.role}</h3>
              <div className="text-slate-400 mb-4">{item.company}</div>
              <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;