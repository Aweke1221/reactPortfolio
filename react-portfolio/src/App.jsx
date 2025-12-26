import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import Hero from "./components/Sections/Hero";
import About from "./components/Sections/About"; // Create a simple About component similar to others
import Skills from "./components/Sections/Skills";
import Projects from "./components/Sections/Projects";
import Experience from "./components/Sections/Experience";
import Education from "./components/Sections/Education"; // Create similar to Experience
import Contact from "./components/Sections/Contact";

function App() {
  return (
    <div className="bg-dark min-h-screen">
      <Header />
      <main>
        <Hero />
        {/* You can add the About component here if you wish */}
        <Skills />
        <Projects />
        <Experience />
        {/* Add Education component here similarly to Experience */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;