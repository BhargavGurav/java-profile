import { education } from '../data/resumeData';
import Reveal from './Reveal';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">🎓 Education</h2>

        <div className={styles.grid}>
          {education.map((edu, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className={`glass-card ${styles.card}`}>
                <div className={styles.scoreCircle}>
                  <span>{edu.score}</span>
                </div>
                <div className={styles.info}>
                  <h3 className={styles.institution}>{edu.institution}</h3>
                  <p className={styles.degree}>{edu.degree}</p>
                  <div className={styles.meta}>
                    <span className="period">{edu.period}</span>
                    <span className={styles.dot}>·</span>
                    <span className="period">{edu.location}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
