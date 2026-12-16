import { useEffect, useState } from "react";
import { MdSearch } from "react-icons/md";
import { profile } from "../data/portfolioData";

interface CommandPaletteProps {
  open: boolean;
  theme: "light" | "dark";
  onClose: () => void;
  onToggleTheme: () => void;
}

const CommandPalette = ({ open, theme, onClose, onToggleTheme }: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setCopied(false);
    }
  }, [open]);

  if (!open) return null;

  const actions = [
    {
      id: "work",
      label: "Jump to Selected Work",
      hint: "Section",
      run: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "about",
      label: "Jump to About & Education",
      hint: "Section",
      run: () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "skills",
      label: "Jump to Technical Stack",
      hint: "Section",
      run: () => {
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "contact",
      label: "Jump to Contact",
      hint: "Section",
      run: () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "copy-email",
      label: copied ? "Email Copied!" : `Copy Email (${profile.email})`,
      hint: "Action",
      run: async () => {
        await navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setTimeout(onClose, 700);
      },
    },
    {
      id: "resume",
      label: "Print / Save Resume as PDF",
      hint: "PDF",
      run: () => {
        onClose();
        setTimeout(() => window.print(), 100);
      },
    },
    {
      id: "theme",
      label: `Switch to ${theme === "light" ? "Dark" : "Light"} Mode`,
      hint: "Theme",
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: "github",
      label: "Open GitHub Profile",
      hint: "External",
      run: () => {
        window.open("https://github.com/naiimur-rahman", "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className="modal-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command menu"
      onClick={onClose}
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <MdSearch size={18} />
          <input
            type="text"
            className="cmd-input"
            placeholder="Type a command or jump to section..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
        <div className="cmd-list">
          {filtered.length > 0 ? (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                className="cmd-item"
                onClick={action.run}
              >
                <span>{action.label}</span>
                <span className="cmd-item-hint">{action.hint}</span>
              </button>
            ))
          ) : (
            <div className="cmd-item" style={{ color: "var(--text-muted)" }}>
              No matching commands
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
