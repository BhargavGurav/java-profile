import { useState } from 'react';
import { personalInfo } from '../data/resumeData';
import styles from './Hero.module.css';

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const initials = personalInfo.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.content}`}>
        {/* Avatar / Photo */}
        <div className={styles.avatarWrap}>
          {personalInfo.photo && !imgError ? (
            <img
              src={personalInfo.photo}
              alt={personalInfo.name}
              className={styles.photo}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={styles.initials}>{initials}</div>
          )}
          {personalInfo.openToWork && (
            <span className={styles.status}>Open to Work</span>
          )}
        </div>

        {/* Text */}
        <div className={styles.textBlock}>
          <p className={styles.greeting}>Hi, I&apos;m</p>
          <h1 className={styles.name}>
            {personalInfo.name.split(' ').map((word, i) => (
              <span key={i} className={i === 1 ? 'gradient-text' : ''}>{word} </span>
            ))}
          </h1>
          <h2 className={styles.title}>{personalInfo.title}</h2>
          <p className={styles.tagline}>{personalInfo.tagline}</p>

          {/* Contact chips */}
          <div className={styles.chips}>
            <a href={`mailto:${personalInfo.email}`} className={styles.chip}>
              <span>✉</span> {personalInfo.email}
            </a>
            <a href={`tel:${personalInfo.phone}`} className={styles.chip}>
              <span>📱</span> {personalInfo.phone}
            </a>
            <span className={styles.chip}>
              <span>📍</span> {personalInfo.location}
            </span>
          </div>

          {/* CTA buttons */}
          <div className={styles.ctas}>
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className={styles.btnPrimary}>
              GitHub Profile
            </a>
            <a href="#projects" className={styles.btnSecondary}>
              View Projects
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#skills" className={styles.scrollDown} aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}
