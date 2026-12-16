import { profile } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const About = () => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="about" ref={ref}>
      <div className="container">
        <h2 className="section-heading">About &amp; Education</h2>
        <p className="about-prose">{profile.about}</p>

        <div className="spec-table">
          <div className="spec-row">
            <span className="spec-key">Degree</span>
            <div className="spec-val">
              {profile.education.degree}
              <span className="spec-sub">{profile.education.institution}</span>
            </div>
          </div>
          <div className="spec-row">
            <span className="spec-key">Coursework</span>
            <div className="spec-val">{profile.education.focus.join(" · ")}</div>
          </div>
          <div className="spec-row">
            <span className="spec-key">Location</span>
            <div className="spec-val">{profile.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
