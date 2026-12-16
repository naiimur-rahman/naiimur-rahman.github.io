import { MdArrowOutward } from "react-icons/md";
import { profile } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const Contact = () => {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section className={`section reveal ${visible ? "is-visible" : ""}`} id="contact" ref={ref}>
      <div className="container">
        <h2 className="section-heading">Contact</h2>
        <p className="contact-prose">
          Open to software engineering internships, junior developer roles, and collaborative projects. Feel free to reach out directly via email or connect on GitHub.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${profile.email}`} className="inline-link">
            <span>{profile.email}</span>
            <MdArrowOutward size={14} />
          </a>

          <a href={profile.phoneHref} className="inline-link">
            <span>{profile.phone}</span>
            <MdArrowOutward size={14} />
          </a>

          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              <span>{social.label}</span>
              <MdArrowOutward size={14} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
