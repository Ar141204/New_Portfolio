import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export function PrintResume() {
  const patent = CREDENTIALS.find((c) => c.category === 'Published Patent');
  const otherCredentials = CREDENTIALS.filter(
    (c) => c.category !== 'Published Patent'
  );

  return (
    <article
      aria-label="Printable one-page resume of Abdul Rahman M"
      data-testid="print-resume"
      className="print-resume hidden print:block"
    >
      {/* Top Identity Header */}
      <header className="print-header">
        <div className="print-header-main">
          <h1 className="print-name">{PROFILE.name}</h1>
          <p className="print-role">
            {PROFILE.role} · {PROFILE.focus}
          </p>
        </div>
        <div className="print-contact">
          <span>{PROFILE.location}</span>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={PROFILE.githubUrl}>{PROFILE.githubHandle}</a>
          <a href={PROFILE.linkedinUrl}>{PROFILE.linkedinHandle}</a>
        </div>
      </header>

      {/* Executive Summary */}
      <section className="print-section">
        <h2 className="print-section-title">Profile</h2>
        <p className="print-summary">{PROFILE.lead}</p>
      </section>

      {/* Experience Track — all 4 roles expanded */}
      <section className="print-section">
        <h2 className="print-section-title">Experience &amp; Leadership</h2>
        <div className="print-stack">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="print-item">
              <div className="print-item-head">
                <div>
                  <strong className="print-item-title">{exp.role}</strong>
                  <span className="print-muted"> — {exp.company}</span>
                </div>
                <span className="print-meta">
                  {exp.period} · {exp.location} ({exp.mode})
                </span>
              </div>
              <ul className="print-bullets">
                {exp.deliverables.slice(0, 2).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Engineering Builds — balanced 2x2 grid */}
      <section className="print-section">
        <h2 className="print-section-title">Selected Engineering Projects</h2>
        <div className="print-projects-grid">
          {PROJECTS.map((project) => (
            <div key={project.id} className="print-project-card">
              <div className="print-item-head">
                <strong className="print-item-title">{project.title}</strong>
                <span className="print-meta">
                  {project.year} · {project.category}
                </span>
              </div>
              <p className="print-project-desc">{project.summary}</p>
              <p className="print-project-stack">
                <strong>Stack:</strong> {project.stack.join(', ')}
                {project.liveUrl
                  ? ` · ${project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
                  : ''}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom 2-Column Band: Education + Skills | Patent + Credentials */}
      <div className="print-bottom-grid">
        <div className="print-col">
          <section className="print-section">
            <h2 className="print-section-title">Education</h2>
            <div className="print-stack-tight">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="print-edu-item">
                  <div className="print-item-head">
                    <strong className="print-item-title">{edu.degree}</strong>
                    <span className="print-meta">{edu.period}</span>
                  </div>
                  <p className="print-edu-sub">
                    {edu.institution}, {edu.location} ·{' '}
                    <strong>
                      {edu.metricLabel}: {edu.metricValue}
                    </strong>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="print-section">
            <h2 className="print-section-title">Technical Toolkit</h2>
            <div className="print-skills-list">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id} className="print-skill-row">
                  <strong>{group.title}:</strong> {group.items.join(', ')}
                </p>
              ))}
            </div>
          </section>
        </div>

        <div className="print-col">
          <section className="print-section">
            <h2 className="print-section-title">
              Patent &amp; Verified Credentials
            </h2>
            {patent && (
              <div className="print-patent-box">
                <p className="print-patent-title">
                  <strong>Published Patent:</strong> {patent.title}
                </p>
                <p className="print-patent-desc">
                  {patent.issuer} — {patent.description}
                </p>
              </div>
            )}
            <ul className="print-bullets print-cred-list">
              {otherCredentials.map((cred) => (
                <li key={cred.id}>
                  <strong>{cred.title}</strong> — {cred.issuer}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
