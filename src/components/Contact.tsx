export default function Contact() {
  return (
    <section className="container section" id="contact">
      <div className="contact-panel reveal">
        <p className="contact-status">
          <span className="status-dot"></span>
          Currently open to new cloud, DevOps &amp; AI roles
        </p>
        <h2>
          Let’s <span className="gradient-text">connect.</span>
        </h2>
        <p>
          For cloud engineering, DevOps, and AI-enabled workflow opportunities —
          or just a good technical conversation.
        </p>
        <div className="contact-links">
          <a
            className="contact-card"
            href="mailto:datct120@icloud.com"
            aria-label="Email Chou Tùng Đạt"
          >
            <span className="contact-kind">EMAIL · WORK</span>
            <strong>datct120@icloud.com</strong>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="contact-card"
            href="https://github.com/namlai000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Chou Tùng Đạt's GitHub profile"
          >
            <span className="contact-kind">GITHUB · PROJECTS</span>
            <strong>namlai000</strong>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="contact-card"
            href="https://www.facebook.com/DragonOfJustice"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Chou Tùng Đạt on Facebook"
          >
            <span className="contact-kind">FACEBOOK · CONTACT</span>
            <strong>DragonOfJustice</strong>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}