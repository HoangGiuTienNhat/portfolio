'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Code, Layers, Cloud, Wrench, ArrowLeft } from 'lucide-react';
import { skills, SkillCategory } from '@/data/portfolio';
import styles from './page.module.css';

const ICON_MAP: Record<string, React.ElementType> = {
    Code, Layers, Cloud, Wrench,
};

const FADE_UP = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

export default function SkillsPage() {
    return (
        <div className="page-wrapper">
            <div className="container">

                <motion.div custom={0} initial="hidden" animate="visible" variants={FADE_UP}>
                    <Link href="/" className={styles.backLink}>
                        <ArrowLeft size={16} /> Home
                    </Link>
                </motion.div>

                <motion.div custom={1} initial="hidden" animate="visible" variants={FADE_UP} className={styles.header}>
                    <p className="section-label">Technical Skills</p>
                    <h1 className="section-title">What I Work With</h1>
                    <p className="section-desc">
                        Technologies and tools I use to build production-ready, cloud-native applications.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {skills.map((cat: SkillCategory, i: number) => {
                        const Icon = ICON_MAP[cat.icon] ?? Code;
                        return (
                            <motion.section
                                key={cat.category}
                                custom={i + 2}
                                initial="hidden"
                                animate="visible"
                                variants={FADE_UP}
                                className={`card ${styles.card}`}
                            >
                                <div className={styles.cardHead}>
                                    <span className={styles.catIcon}>
                                        <Icon size={22} />
                                    </span>
                                    <h2 className={styles.catTitle}>{cat.category}</h2>
                                </div>
                                <div className={styles.items}>
                                    {cat.items.map((item) => (
                                        <motion.div
                                            key={item.name}
                                            className={styles.skillItem}
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className={styles.logoContainer}>
                                                <img
                                                    src={item.logo}
                                                    alt={`${item.name} logo`}
                                                    className={styles.logo}
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.style.display = 'none';
                                                    }}
                                                />
                                            </div>
                                            <span className={styles.skillName}>{item.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>
                        );
                    })}
                </div>

                {/* Proficiency note */}
                <motion.p
                    custom={6}
                    initial="hidden"
                    animate="visible"
                    variants={FADE_UP}
                    className={styles.note}
                >
                    All skills have been applied in real projects. See the{' '}
                    <Link href="/projects">Projects</Link> page for demonstrations.
                </motion.p>

            </div>
        </div>
    );
}
