'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Github, ExternalLink, ArrowLeft, Calendar, User } from 'lucide-react';
import { projects, Project } from '@/data/portfolio';
import styles from './page.module.css';

const FADE_UP = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

export default function ProjectsPage() {
    return (
        <div className="page-wrapper">
            <div className="container">

                <motion.div custom={0} initial="hidden" animate="visible" variants={FADE_UP}>
                    <Link href="/" className={styles.backLink}>
                        <ArrowLeft size={16} /> Home
                    </Link>
                </motion.div>

                <motion.div custom={1} initial="hidden" animate="visible" variants={FADE_UP} className={styles.header}>
                    <p className="section-label">Portfolio</p>
                    <h1 className="section-title">Projects</h1>
                    <p className="section-desc">
                        Real-world projects developed during university — focus on clean architecture, cloud deployment, and practical impact.
                    </p>
                </motion.div>

                <div className={styles.projectList}>
                    {projects.map((project: Project, i: number) => (
                        <motion.article
                            key={project.id}
                            custom={i + 2}
                            initial="hidden"
                            animate="visible"
                            variants={FADE_UP}
                            className={`card ${styles.projectCard}`}
                        >
                            {/* Project image — placeholder from picsum, comment shows real path */}
                            {/* Real image should go to: public/images/project-{project.id}.jpg */}
                            <div className={styles.imgWrap}>
                                <Image
                                    src={project.imageUrl}
                                    alt={`${project.title} project screenshot`}
                                    fill
                                    className={styles.img}
                                    unoptimized
                                />
                                <div className={styles.imgOverlay} />
                                <span className={styles.roleChip}>
                                    <User size={11} /> {project.role}
                                </span>
                            </div>

                            <div className={styles.content}>
                                {/* Title + Links */}
                                <div className={styles.titleRow}>
                                    <div>
                                        <h2 className={styles.projectTitle}>{project.title}</h2>
                                        <p className={styles.projectSub}>{project.subtitle}</p>
                                    </div>
                                    <div className={styles.linkGroup}>
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.iconBtn}
                                            aria-label="View on GitHub"
                                        >
                                            <Github size={18} />
                                        </a>
                                    </div>
                                </div>

                                {/* Period */}
                                <div className={styles.period}>
                                    <Calendar size={13} />
                                    <span>{project.period}</span>
                                </div>

                                {/* Description bullets */}
                                <ul className={styles.descList}>
                                    {project.description.map((point, idx) => (
                                        <li key={idx} className={styles.descItem}>
                                            <span className={styles.bullet} />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Tech tags */}
                                <div className={styles.tags}>
                                    {project.techTags.map((tag) => (
                                        <span key={tag} className="badge">{tag}</span>
                                    ))}
                                </div>

                                {/* CTAs */}
                                <div className={styles.ctaGroup}>
                                    <Link
                                        href={`/projects/${project.id}`}
                                        className="btn-primary"
                                    >
                                        View Details →
                                    </Link>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`btn-secondary ${styles.githubBtn}`}
                                    >
                                        <Github size={15} /> GitHub
                                    </a>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

            </div>
        </div>
    );
}
