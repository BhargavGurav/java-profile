import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';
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
      <div className={`container ${styles.inner}`}>
        {/* Left: text */}
        <div className={styles.text}>
          {personalInfo.openToWork && (
            <span className={styles.badge}>
              <span className={styles.dot} />
              Open to Work
            </span>
          )}

          <p className={styles.greeting}>HI, I&apos;M</p>
          <h1 className={`${styles.name} gradient-text`}>{personalInfo.name}</h1>
          <h2 className={styles.role}>
            <span className={styles.cursor}>&gt;</span> {personalInfo.title}
          </h2>
          <p className={styles.tagline}>{personalInfo.tagline}</p>

          <div className={styles.contacts}>
            <a href={`mailto:${personalInfo.email}`} className={styles.contactLink}>
              <FiMail /> {personalInfo.email}
            </a>
            <a href={`tel:${personalInfo.phone}`} className={styles.contactLink}>
              <FiPhone /> {personalInfo.phone}
            </a>
            <span className={styles.contactLink}>
              <FiMapPin /> {personalInfo.location}
            </span>
          </div>

          <div className={styles.actions}>
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <FiGithub /> GitHub Profile
            </a>
            {personalInfo.linkedinUrl && (
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                <FiLinkedin /> LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* Right: avatar */}
        <div className={styles.avatarWrap}>
          <div className={styles.avatarRing}>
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
          </div>
          <div className={styles.glow} />
        </div>
      </div>

      <a href="#skills" className={styles.scrollHint}>
        <span>Scroll down</span>
        <span className={styles.arrow}>↓</span>
      </a>
    </section>
  );
}
