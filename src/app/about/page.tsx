'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GraduationCap, Target, Lightbulb, Heart, ArrowLeft } from 'lucide-react';
import { objective, education, additionalInfo } from '@/data/portfolio';
import styles from './page.module.css';

const FADE_UP = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

export default function AboutPage() {
    return (
        <div className="page-wrapper">
            <div className="container">

                {/* Back nav */}
                <motion.div custom={0} initial="hidden" animate="visible" variants={FADE_UP}>
                    <Link href="/" className={styles.backLink}>
                        <ArrowLeft size={16} /> Home
                    </Link>
                </motion.div>

                {/* Header */}
                <motion.div custom={1} initial="hidden" animate="visible" variants={FADE_UP} className={styles.header}>
                    <p className="section-label">About Me</p>
                    <h1 className="section-title">Who I Am</h1>
                    <p className="section-desc">
                        A passionate software engineering student building real-world systems with a focus on quality and clean architecture.
                    </p>
                </motion.div>

                {/* Objective */}
                <motion.section custom={2} initial="hidden" animate="visible" variants={FADE_UP} className={`${styles.section} card`}>
                    <div className={styles.sectionHead}>
                        <span className={styles.icon}><Target size={20} /></span>
                        <h2 className={styles.sectionTitle}>Objective</h2>
                    </div>
                    <p className={styles.objective}>{objective}</p>
                </motion.section>

                {/* Education */}
                <motion.section custom={3} initial="hidden" animate="visible" variants={FADE_UP} className={`${styles.section} card`}>
                    <div className={styles.sectionHead}>
                        <span className={styles.icon}><GraduationCap size={20} /></span>
                        <h2 className={styles.sectionTitle}>Education</h2>
                    </div>
                    <div className={styles.eduContent}>
                        <div className={styles.eduMain}>
                            <h3 className={styles.school}>{education.school}</h3>
                            <p className={styles.degree}>{education.degree}</p>
                        </div>
                        <div className={styles.eduMeta}>
                            <span className={styles.period}>{education.period}</span>
                            <span className={`badge ${styles.gpaBadge}`}>GPA {education.gpa}</span>
                        </div>
                    </div>
                </motion.section>

                {/* Interests & Relevant Skills */}
                <div className={styles.twoCol}>
                    <motion.section custom={4} initial="hidden" animate="visible" variants={FADE_UP} className={`${styles.section} card`}>
                        <div className={styles.sectionHead}>
                            <span className={styles.icon}><Heart size={20} /></span>
                            <h2 className={styles.sectionTitle}>Interests</h2>
                        </div>
                        <ul className={styles.list}>
                            {additionalInfo.interests.map((item) => (
                                <li key={item} className={styles.listItem}>
                                    <span className={styles.bullet} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.section>

                    <motion.section custom={5} initial="hidden" animate="visible" variants={FADE_UP} className={`${styles.section} card`}>
                        <div className={styles.sectionHead}>
                            <span className={styles.icon}><Lightbulb size={20} /></span>
                            <h2 className={styles.sectionTitle}>Relevant Abilities</h2>
                        </div>
                        <ul className={styles.list}>
                            {additionalInfo.relevantSkills.map((item) => (
                                <li key={item} className={styles.listItem}>
                                    <span className={styles.bullet} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.section>
                </div>

            </div>
        </div>
    );
}
