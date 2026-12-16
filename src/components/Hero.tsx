import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdArrowOutward, MdCheck, MdClose, MdContentCopy } from "react-icons/md";
import { profile } from "../data/portfolioData";

const Hero = () => {
  const [copied, setCopied] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  useEffect(() => {
    if (!avatarOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAvatarOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [avatarOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="hero-section" id="top">
      <div className="container">
        <div className="hero-header hero-animate hero-delay-1">
          <button
            type="button"
            className="hero-avatar-btn"
            onClick={() => setAvatarOpen(true)}
            aria-label="View full profile image"
            title="Click to view full image"
          >
            <img src="/new_logo.png" alt={profile.name} className="hero-avatar" />
          </button>
          <div>
            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-role">
              {profile.role}
              <span className="desktop-sep"> — </span>
              <br className="mobile-break" />
              {profile.location}
            </p>
          </div>
        </div>

        <p className="hero-summary hero-animate hero-delay-2">{profile.summary}</p>

        <dl className="hero-snapshot hero-animate hero-delay-2">
          <div className="snapshot-item">
            <dt>Education</dt>
            <dd>BSc in CSE · UIU</dd>
          </div>
          <div className="snapshot-item">
            <dt>Impact</dt>
            <dd>
              4 Shipped Websites
              <span className="mobile-sep"> · </span>
              <br className="desktop-break" />
              17K+ Users
            </dd>
          </div>
          <div className="snapshot-item">
            <dt>Core Stack</dt>
            <dd>TypeScript · React · Java · Spring Boot</dd>
          </div>
        </dl>

        <div className="hero-links hero-animate hero-delay-3 no-print">
          <a href={`mailto:${profile.email}`} className="inline-link">
            <span>{profile.email}</span>
            <MdArrowOutward size={14} />
          </a>

          <button type="button" className="inline-btn" onClick={handleCopyEmail}>
            {copied ? <MdCheck size={14} /> : <MdContentCopy size={13} />}
            <span>{copied ? "Copied!" : "Copy email"}</span>
          </button>

          <a
            href="https://github.com/naiimur-rahman"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            <span>GitHub</span>
            <MdArrowOutward size={14} />
          </a>

          <button type="button" className="inline-btn" onClick={() => window.print()}>
            Save PDF
          </button>
        </div>
      </div>

      {avatarOpen &&
        createPortal(
          <div
            className="modal-backdrop no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Profile image preview"
            onClick={() => setAvatarOpen(false)}
          >
            <div className="modal-panel avatar-modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">{profile.name}</h3>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setAvatarOpen(false)}
                  aria-label="Close image preview"
                >
                  <MdClose size={16} />
                </button>
              </div>
              <div className="modal-image-wrap">
                <img src="/new_logo.png" alt={profile.name} />
              </div>
              <div className="modal-body avatar-quote-wrap">
                <blockquote className="avatar-quote">
                  &ldquo;In a hurried world, I still believe in quiet moments, honest hearts, and building a life worth staying for.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Hero;
