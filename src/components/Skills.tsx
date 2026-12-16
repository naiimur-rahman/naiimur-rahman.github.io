import { skillGroups } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const Skills = () => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="skills" ref={ref}>
      <div className="container">
        <h2 className="section-heading">Technical Stack</h2>

        <div className="spec-table">
          {skillGroups.map((group) => (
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

export default Skills;
