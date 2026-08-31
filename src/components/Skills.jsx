import { skills } from '../data/resumeData';
import Reveal from './Reveal';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">⚡ Skills</h2>

        <div className={styles.grid}>
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 80}>
              <div className="glass-card">
                <div className={styles.cardHeader}>
                  <span className={styles.icon}>{group.icon}</span>
                  <h3 className={styles.category}>{group.category}</h3>
                </div>
                <div className={styles.badges}>
                  {group.items.map((item) => (
                    <span key={item} className="badge">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
