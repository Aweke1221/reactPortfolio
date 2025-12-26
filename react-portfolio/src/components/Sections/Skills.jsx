import SectionTitle from "../common/SectionTitle";
import { skillsData } from "../../data/skillsData";
import { motion } from "framer-motion";

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <SectionTitle title="Technical Skills" subtitle="My coding arsenal" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-secondary p-6 rounded-xl border border-slate-700"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-2">{category.category}</h3>
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2 text-slate-300 hover:text-primary transition-colors">
                    <span className="text-xl">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;