import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdChevronLeft, MdChevronRight, MdClose, MdOpenInNew } from "react-icons/md";
import { ProjectItem, projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const Projects = () => {
  const { ref, visible } = useReveal<HTMLElement>();
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
      } else if (e.key === "ArrowRight") {
        setSelected((curr) => {
          if (!curr) return null;
          const idx = projects.findIndex((p) => p.id === curr.id);
          return projects[(idx + 1) % projects.length];
        });
      } else if (e.key === "ArrowLeft") {
        setSelected((curr) => {
          if (!curr) return null;
          const idx = projects.findIndex((p) => p.id === curr.id);
          return projects[(idx - 1 + projects.length) % projects.length];
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const stepProject = (dir: 1 | -1) => {
    if (!selected) return;
    const idx = projects.findIndex((p) => p.id === selected.id);
    setSelected(projects[(idx + dir + projects.length) % projects.length]);
  };

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="projects" ref={ref}>
      <div className="container">
        <h2 className="section-heading">Selected Work</h2>

        <div className="work-list">
          {projects.map((project) => (
            <article className="work-item" key={project.id}>
              <div className="work-left">
                <div className="work-period">{project.period}</div>
                <button
                  type="button"
                  className="work-thumb-btn no-print"
                  onClick={() => setSelected(project)}
                  aria-label={`View ${project.title} screenshot`}
                >
                  <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                </button>
              </div>
              <div>
                <div className="work-header">
                  <div className="work-title-group">
                    <h3 className="work-title">{project.title}</h3>
                  </div>
                  <span className="work-role">{project.category}</span>
                </div>
                <p className="work-desc">{project.description}</p>
                <div className="work-metrics">
                  {project.metrics.map((metric) => (
                    <span className="metric-pill" key={metric}>
                      {metric}
                    </span>
                  ))}
                </div>
                <div className="work-footer">
                  <div className="work-stack">{project.tools.join(" · ")}</div>
                  <div className="work-actions no-print">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="preview-btn"
                      >
                        <span>Live</span>
                        <MdArrowOutward size={12} />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="preview-btn"
                      >
                        <FaGithub size={12} />
                        <span>Repo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="preview-btn"
                      onClick={() => setSelected(project)}
                    >
                      <span>Expand</span>
                      <MdOpenInNew size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected &&
        createPortal(
          <div
            className="modal-backdrop no-print"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title" id="preview-modal-title">
                  {selected.title} — {selected.category}
                </h3>
                <div className="modal-controls">
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                    title="Previous (Left Arrow)"
                  >
                    <MdChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                    title="Next (Right Arrow)"
                  >
                    <MdChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setSelected(null)}
                    aria-label="Close preview"
                    title="Close (Esc)"
                  >
                    <MdClose size={16} />
                  </button>
                </div>
              </div>
              <div className="modal-image-wrap">
                <img src={selected.image} alt={`${selected.title} screenshot`} />
              </div>
              <div className="modal-body">
                <p className="work-desc">{selected.description}</p>
                <div className="work-stack">{selected.tools.join(" · ")}</div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Projects;
