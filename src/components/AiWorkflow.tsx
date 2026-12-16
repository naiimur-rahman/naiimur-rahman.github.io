import { aiWorkflow } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const AiWorkflow = () => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="ai" ref={ref}>
      <div className="container">
        <h2 className="section-heading">AI &amp; Modern Workflow</h2>

        <div className="spec-table">
          {aiWorkflow.map((group) => (
            <div className="spec-row" key={group.category}>
              <span className="spec-key">{group.category}</span>
              <div className="skill-pills">
                {group.items.map((item) => (
                  <span className="skill-pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiWorkflow;
