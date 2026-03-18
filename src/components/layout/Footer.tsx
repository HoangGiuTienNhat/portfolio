import Link from 'next/link';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personal } from '@/data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.brand}>
                    <span className={styles.name}>{personal.nameShort}</span>
                    <span className={styles.sub}>{personal.subtitle}</span>
                </div>

                <div className={styles.links}>
                    <a href={`mailto:${personal.email}`} aria-label="Email" className={styles.iconLink}>
                        <Mail size={18} />
                    </a>
                    <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.iconLink}>
                        <Github size={18} />
                    </a>
                    <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.iconLink}>
                        <Linkedin size={18} />
                    </a>
                </div>

                <div className={styles.copyright}>
                    <span className={styles.location}><MapPin size={12} /> {personal.location}</span>
                    <span>© {year} {personal.name}</span>
                </div>
            </div>
        </footer>
    );
}
