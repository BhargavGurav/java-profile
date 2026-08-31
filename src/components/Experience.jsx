import { experience } from '../data/resumeData';
import Reveal from './Reveal';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-title">💼 Experience</h2>

        <div className={styles.timeline}>
          {experience.map((job, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className={`glass-card ${styles.card}`}>
                <div className={styles.header}>
                  <div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <p className={styles.company}>
                      {job.company} &mdash; {job.location}
                    </p>
                  </div>
                  <span className={`period ${styles.period}`}>{job.period}</span>
                </div>

                <ul className="bullet-list">
                  {job.highlights.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
