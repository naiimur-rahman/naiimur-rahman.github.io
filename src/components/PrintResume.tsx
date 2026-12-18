import {
  achievements,
  aiWorkflow,
  experiences,
  profile,
  projects,
  skillGroups,
} from "../data/portfolioData";

const PrintResume = () => {
  return (
    <div className="print-resume" aria-hidden="true">
      <header className="pr-header">
        <div className="pr-identity">
          <h1 className="pr-name">{profile.name}</h1>
          <p className="pr-role">{profile.role} · Computer Science Undergraduate</p>
          <p className="pr-uni">{profile.education.institution}</p>
        </div>
        <div className="pr-contact">
          <div>{profile.address}</div>
          <div>{profile.email}</div>
          <div>{profile.phone}</div>
        </div>
      </header>

      <section className="pr-section">
        <h2 className="pr-heading">Summary</h2>
        <p className="pr-text">{profile.about}</p>
      </section>

      <section className="pr-section">
        <h2 className="pr-heading">Experience</h2>
        {experiences.map((exp) => (
          <div className="pr-item" key={exp.company}>
            <div className="pr-item-top">
              <strong>{exp.role} — {exp.company}</strong>
              <span className="pr-date">{exp.period}</span>
            </div>
            <p className="pr-text">{exp.description}</p>
          </div>
        ))}
      </section>

      <section className="pr-section">
        <h2 className="pr-heading">Selected Projects</h2>
        {projects.map((proj) => (
          <div className="pr-item" key={proj.id}>
            <div className="pr-item-top">
              <strong>{proj.title}</strong>
              <span className="pr-date">{proj.period} · {proj.category}</span>
            </div>
            <p className="pr-text">
              {proj.description} <strong>Impact:</strong> {proj.metrics.join(" · ")}.
            </p>
            <div className="pr-meta">
              Stack: {proj.tools.join(", ")}
            </div>
          </div>
        ))}
      </section>

      <section className="pr-section">
        <h2 className="pr-heading">Education</h2>
        <div className="pr-item">
          <div className="pr-item-top">
            <strong>{profile.education.degree}</strong>
            <span className="pr-date">
              {profile.education.institution} · {profile.education.period}
            </span>
          </div>
          <div className="pr-meta">
            Relevant Coursework: {profile.education.focus.join(", ")}
          </div>
        </div>
        {profile.education.history.map((item) => (
          <div className="pr-item" key={`${item.exam}-${item.year}`}>
            <div className="pr-item-top">
              <strong>
                {item.exam} — {item.institution}
              </strong>
              <span className="pr-date">
                {item.year} · {item.result}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="pr-section">
        <h2 className="pr-heading">Achievements</h2>
        {achievements.map((ach) => (
          <div className="pr-item" key={ach.id}>
            <div className="pr-item-top">
              <strong>{ach.title}</strong>
              <span className="pr-date">{ach.period}</span>
            </div>
            <div className="pr-meta">
              {ach.event} · {ach.issuer}
            </div>
          </div>
        ))}
      </section>

      <section className="pr-section">
        <h2 className="pr-heading">Technical Skills &amp; AI Workflow</h2>
        <div className="pr-skills">
          {[...skillGroups, ...aiWorkflow].map((group) => (
            <div className="pr-skill-row" key={group.category}>
              <strong>{group.category}:</strong> {group.items.join(", ")}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PrintResume;
