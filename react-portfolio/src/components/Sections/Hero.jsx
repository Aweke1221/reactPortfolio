import { motion } from "framer-motion";
import { Link } from "react-scroll";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6 text-center">
        <motion.span 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-medium tracking-wider"
        >
          HELLO, I'M
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-white mt-4 mb-6"
        >
          A Creative <br />
          <span className="gradient-text">Developer</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          I am a student passionate about building functional web and mobile applications.
          Turning ideas into code, one commit at a time.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <Link to="projects" smooth={true} duration={500} className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-indigo-600 transition-colors cursor-pointer">
            View My Work
          </Link>
          <Link to="contact" smooth={true} duration={500} className="px-8 py-3 border border-slate-600 text-white font-bold rounded-lg hover:border-primary hover:text-primary transition-colors cursor-pointer">
            Contact Me
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;