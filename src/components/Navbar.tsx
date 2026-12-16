import { useState } from "react";
import { MdClose, MdDarkMode, MdLightMode, MdMenu } from "react-icons/md";

interface NavbarProps {
  theme: "light" | "dark";
  activeSection: string;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

const navItems = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "achievements", label: "Awards" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ theme, activeSection, onToggleTheme, onOpenCommand }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-header no-print">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setMenuOpen(false)}>
          <img src="/new_logo.png" alt="Naimur Rahman" className="nav-avatar" />
          <span>naimur.</span>
        </a>

        <div className="nav-right">
          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? "active" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="text-btn kbd-hint"
              onClick={onOpenCommand}
              aria-label="Open quick command menu"
              title="Quick actions (Cmd+K)"
            >
              <span>⌘K</span>
            </button>
            <button
              type="button"
              className="text-btn"
              onClick={() => window.print()}
              aria-label="Save resume as PDF"
              title="Print / Save as PDF"
            >
              Resume
            </button>
            <button
              type="button"
              className="text-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <MdDarkMode size={15} /> : <MdLightMode size={15} />}
            </button>
            <button
              type="button"
              className="text-btn mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <MdClose size={17} /> : <MdMenu size={17} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav-inner">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="mobile-cmd-btn"
              onClick={() => {
                setMenuOpen(false);
                onOpenCommand();
              }}
            >
              Quick Actions
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
