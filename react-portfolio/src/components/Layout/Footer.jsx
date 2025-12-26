import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-secondary py-8 border-t border-slate-700">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="text-slate-400 hover:text-white text-xl transition-colors"><FaGithub /></a>
          <a href="#" className="text-slate-400 hover:text-white text-xl transition-colors"><FaLinkedin /></a>
          <a href="#" className="text-slate-400 hover:text-white text-xl transition-colors"><FaTwitter /></a>
        </div>
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Student Developer. Built with React & Tailwind.
        </p>
      </div>
    </footer>
  );
};

export default Footer;