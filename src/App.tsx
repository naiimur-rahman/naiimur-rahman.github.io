import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import About from "./components/About";
import Skills from "./components/Skills";
import AiWorkflow from "./components/AiWorkflow";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";
import PrintResume from "./components/PrintResume";
import { profile } from "./data/portfolioData";

const App = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("projects");
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.style.backgroundColor = "";
    document.body.style.overflow = "";
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0);

      const sectionIds = ["experience", "projects", "achievements", "about", "skills", "contact"];
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <div className="portfolio-shell screen-only">
        <div
          className="scroll-progress no-print"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
        <Navbar
          theme={theme}
          activeSection={activeSection}
          onToggleTheme={toggleTheme}
          onOpenCommand={() => setCommandOpen(true)}
        />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Achievements />
          <About />
          <Skills />
          <AiWorkflow />
          <Contact />
        </main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>{profile.email}</span>
          </div>
        </footer>
        <CommandPalette
          open={commandOpen}
          theme={theme}
          onClose={() => setCommandOpen(false)}
          onToggleTheme={toggleTheme}
        />
      </div>
      <PrintResume />
    </>
  );
};

export default App;
