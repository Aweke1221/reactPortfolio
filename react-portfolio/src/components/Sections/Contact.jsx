import SectionTitle from "../common/SectionTitle";
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <SectionTitle title="Get In Touch" subtitle="Let's build something together" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <p className="text-slate-300 text-lg">
              I'm currently looking for internship opportunities or freelance projects. 
              Whether you have a question or just want to say hi, my inbox is always open!
            </p>
            
            <div className="flex items-center gap-4 text-slate-300">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary text-xl">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="font-bold text-white">Email</h4>
                <p>student.dev@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary text-xl">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="font-bold text-white">Location</h4>
                <p>Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-secondary border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-secondary border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            />
            <textarea 
              rows="5" 
              placeholder="Your Message" 
              className="w-full bg-secondary border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            ></textarea>
            <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-indigo-600 transition-colors">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;