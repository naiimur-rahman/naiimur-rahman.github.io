import { experiences } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const Experience = () => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="experience" ref={ref}>
      <div className="container">
        <h2 className="section-heading">Experience</h2>

        <div className="spec-table">
          {experiences.map((item) => (
            <div className="spec-row" key={item.company}>
              <span className="spec-key">{item.period}</span>
              <div className="spec-val">
                <strong>{item.role}</strong> · {item.company}
                <span className="spec-sub">{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
