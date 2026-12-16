import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdClose, MdOpenInNew } from "react-icons/md";
import { AchievementItem, achievements } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const Achievements = () => {
  const { ref, visible } = useReveal<HTMLElement>();
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="achievements" ref={ref}>
      <div className="container">
        <h2 className="section-heading">Achievements</h2>

        <div className="work-list">
          {achievements.map((item) => (
            <article className="work-item" key={item.id}>
              <div className="work-left">
                <div className="work-period">{item.period}</div>
                <button
                  type="button"
                  className="work-thumb-btn no-print"
                  onClick={() => setSelected(item)}
                  aria-label={`View ${item.title} certificate`}
                >
                  <img src={item.image} alt={`${item.title} certificate`} loading="lazy" />
                </button>
              </div>
              <div>
                <div className="work-header">
                  <div className="work-title-group">
                    <h3 className="work-title">{item.title}</h3>
                  </div>
                  <span className="work-role">{item.event}</span>
                </div>
                <p className="work-desc">{item.description}</p>
                <div className="work-metrics">
                  <span className="metric-pill">{item.award}</span>
                  <span className="metric-pill">{item.issuer}</span>
                </div>
                <div className="work-footer">
                  <div className="work-stack">Certificate of Achievement</div>
                  <div className="work-actions no-print">
                    <button
                      type="button"
                      className="preview-btn"
                      onClick={() => setSelected(item)}
                    >
                      <span>View Certificate</span>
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
            aria-labelledby="achievement-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title" id="achievement-modal-title">
                  {selected.title} — {selected.period}
                </h3>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                  title="Close (Esc)"
                >
                  <MdClose size={16} />
                </button>
              </div>
              <div className="modal-image-wrap">
                <img src={selected.image} alt={`${selected.title} certificate`} />
              </div>
              <div className="modal-body">
                <p className="work-desc">{selected.description}</p>
                <div className="work-stack">{selected.issuer}</div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Achievements;
