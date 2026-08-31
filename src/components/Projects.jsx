import { projects } from '../data/resumeData';
import Reveal from './Reveal';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">🚀 Projects</h2>

        <div className={styles.grid}>
          {projects.map((proj, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className={`glass-card ${styles.card}`}>
                <div className={styles.header}>
                  <h3 className={styles.title}>{proj.title}</h3>
                  <span className="period">{proj.period}</span>
                </div>

                <p className={styles.desc}>{proj.description}</p>

                <ul className="bullet-list" style={{ marginBottom: '1.25rem' }}>
                  {proj.highlights.map((h, j) => <li key={j}>{h}</li>)}
                </ul>

                <div className={styles.footer}>
                  <div className={styles.tech}>
                    {proj.tech.map((t) => <span key={t} className="badge">{t}</span>)}
                  </div>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className={styles.link}>
                      View →
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
