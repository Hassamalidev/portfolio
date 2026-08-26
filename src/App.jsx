import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import About from "./components/About";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useTheme } from "./hooks";

export default function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <div className="grain min-h-screen">
      <Nav theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Projects />
        <Services />
        <Skills />
        <About />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
