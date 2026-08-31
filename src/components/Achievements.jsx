import { achievements } from '../data/resumeData';
import Reveal from './Reveal';
import styles from './Achievements.module.css';

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-title">🏅 Achievements</h2>

        <div className={styles.grid}>
          {achievements.map((item, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className={`glass-card ${styles.card}`}>
                <span className={styles.icon}>{item.icon}</span>
                <p className={styles.text}>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
