import { personalInfo } from '../data/resumeData';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} {personalInfo.name}. Built with React + Vite.
        </p>
        <div className={styles.links}>
          <a href={`mailto:${personalInfo.email}`} className={styles.link}>Email</a>
          <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className={styles.link}>GitHub</a>
          {personalInfo.linkedinUrl && (
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className={styles.link}>LinkedIn</a>
          )}
        </div>
      </div>
    </footer>
  );
}
