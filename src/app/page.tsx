'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Github, Linkedin, Download, MapPin } from 'lucide-react';
import { personal } from '@/data/portfolio';
import styles from './page.module.css';

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function HomePage() {
  return (
    <div className={`page-wrapper ${styles.hero}`}>
      <div className={`container ${styles.inner}`}>

        {/* Avatar */}
        <motion.div
          className={styles.avatarWrap}
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP}
        >
          {/* Profile photo — replace src with /images/profile.jpg when available */}
          <div className={styles.avatarRing}>
            <Image
              src={personal.avatarUrl}
              alt={`${personal.name} profile photo`}
              width={120}
              height={120}
              className={styles.avatar}
              priority
              unoptimized
            />
          </div>
          <span className={styles.availBadge}>
            <span className={styles.greenDot} />
            Open to opportunities
          </span>
        </motion.div>

        {/* Name & Title */}
        <motion.div custom={1} initial="hidden" animate="visible" variants={FADE_UP} className={styles.textBlock}>
          <p className={styles.eyebrow}>Hi, I&apos;m</p>
          <h1 className={styles.name}>{personal.name}</h1>
          <p className={styles.subtitle}>{personal.subtitle}</p>
        </motion.div>

        {/* Short pitch */}
        <motion.p custom={2} initial="hidden" animate="visible" variants={FADE_UP} className={styles.pitch}>
          Software Engineering student at VNU-HCM, building scalable cloud-native applications.
          Focused on <strong>Backend Architecture</strong>, <strong>DevOps</strong>, and <strong>Full-stack</strong> development.
        </motion.p>

        {/* Location */}
        <motion.div custom={3} initial="hidden" animate="visible" variants={FADE_UP} className={styles.location}>
          <MapPin size={14} />
          <span>{personal.location}</span>
        </motion.div>

        {/* CTAs */}
        <motion.div custom={4} initial="hidden" animate="visible" variants={FADE_UP} className={styles.ctas}>
          <Link href="/projects" className="btn-primary">
            View Projects <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Me
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div custom={5} initial="hidden" animate="visible" variants={FADE_UP} className={styles.socials}>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
            <Github size={20} />
            <span>{personal.githubHandle}</span>
          </a>
          <span className={styles.dot} />
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
            <Linkedin size={20} />
            <span>{personal.linkedinHandle}</span>
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div custom={6} initial="hidden" animate="visible" variants={FADE_UP} className={styles.statsStrip}>
          <div className={`${styles.statCard} glass`}>
            <span className={styles.statNum}>4</span>
            <span className={styles.statLabel}>Projects</span>
          </div>
          <div className={`${styles.statCard} glass`}>
            <span className={styles.statNum}>8+</span>
            <span className={styles.statLabel}>Languages</span>
          </div>
          <div className={`${styles.statCard} glass`}>
            <span className={styles.statNum}>3.4</span>
            <span className={styles.statLabel}>GPA</span>
          </div>
          <div className={`${styles.statCard} glass`}>
            <span className={styles.statNum}>AWS</span>
            <span className={styles.statLabel}>Cloud</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
