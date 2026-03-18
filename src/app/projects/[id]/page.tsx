'use client';

import { use, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Github, ExternalLink, ArrowLeft, Code2, Database, Cloud, Wrench, Copy, Check } from 'lucide-react';
import { projects, Project } from '@/data/portfolio';
import styles from './page.module.css';

// ============================================================
// Animation Variants
// ============================================================
const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { 
      delay: i * 0.1, 
      duration: 0.55, 
      ease: "easeInOut" as const
    },
  }),
};

// ============================================================
// Type Definitions
// ============================================================
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

// ============================================================
// Component
// ============================================================
export default function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const project = projects.find((p) => p.id === resolvedParams.id);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <motion.div custom={0} initial="hidden" animate="visible" variants={FADE_UP}>
            <Link href="/projects" className={styles.backLink}>
              <ArrowLeft size={16} /> Back to Projects
            </Link>
          </motion.div>
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={FADE_UP}
            className={styles.notFound}
          >
            <h1>Project not found</h1>
            <p>The project you're looking for doesn't exist.</p>
            <Link href="/projects" className="btn-primary">
              View All Projects
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  const handleCopyCommand = (command: string) => {
    navigator.clipboard.writeText(command);
    setCopiedCommand(command);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Back button */}
        <motion.div custom={0} initial="hidden" animate="visible" variants={FADE_UP}>
          <Link href="/projects" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </motion.div>

        {/* Hero Section */}
        <motion.section custom={1} initial="hidden" animate="visible" variants={FADE_UP} className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className={styles.heroImg}
              priority
              unoptimized
            />
            <div className={styles.heroOverlay} />
          </div>

          <div className={styles.heroContent}>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.subtitle}>{project.subtitle}</p>

            {/* Highlights */}
            <div className={styles.highlights}>
              {project.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={FADE_UP}
                  className={`badge ${styles.highlightBadge}`}
                >
                  {highlight}
                </motion.div>
              ))}
            </div>

            {/* Links */}
            <motion.div custom={4} initial="hidden" animate="visible" variants={FADE_UP} className={styles.links}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Github size={16} /> GitHub
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </motion.div>
          </div>
        </motion.section>

        {/* Overview */}
        <motion.section custom={5} initial="hidden" animate="visible" variants={FADE_UP} className={styles.overview}>
          <h2 className={styles.sectionTitle}>Overview</h2>
          <p className={styles.overviewText}>{project.overview}</p>
        </motion.section>

        {/* Role & Period */}
        <motion.div custom={6} initial="hidden" animate="visible" variants={FADE_UP} className={styles.metaGrid}>
          <div className={`card ${styles.metaCard}`}>
            <p className={styles.metaLabel}>Role</p>
            <p className={styles.metaValue}>{project.role}</p>
          </div>
          <div className={`card ${styles.metaCard}`}>
            <p className={styles.metaLabel}>Period</p>
            <p className={styles.metaValue}>{project.period}</p>
          </div>
        </motion.div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <motion.section custom={7} initial="hidden" animate="visible" variants={FADE_UP} className={styles.gallery}>
            <h2 className={styles.sectionTitle}>Project Gallery</h2>
            <div className={styles.galleryGrid}>
              {project.gallery.map((image, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={FADE_UP}
                  className={styles.galleryItem}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className={styles.galleryImg}
                    unoptimized
                  />
                  <div className={styles.galleryCaption}>
                    <p>{image.caption}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Detailed Description */}
        <motion.section custom={8} initial="hidden" animate="visible" variants={FADE_UP} className={styles.description}>
          <h2 className={styles.sectionTitle}>Detailed Description</h2>
          <ul className={styles.descriptionList}>
            {project.description.map((point, idx) => (
              <motion.li
                key={idx}
                custom={idx}
                initial="hidden"
                animate="visible"
                variants={FADE_UP}
                className={styles.descriptionItem}
              >
                <span className={styles.bullet} />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Tech Stack Section */}
        <motion.section custom={9} initial="hidden" animate="visible" variants={FADE_UP} className={styles.techStack}>
          <h2 className={styles.sectionTitle}>Technology Stack</h2>

          <div className={styles.techGrid}>
            {project.techStack.backend && project.techStack.backend.length > 0 && (
              <div className={`card ${styles.techCard}`}>
                <div className={styles.techCardHead}>
                  <Code2 size={20} />
                  <h3>Backend</h3>
                </div>
                <div className={styles.techList}>
                  {project.techStack.backend.map((tech, idx) => (
                    <span key={idx} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.techStack.frontend && project.techStack.frontend.length > 0 && (
              <div className={`card ${styles.techCard}`}>
                <div className={styles.techCardHead}>
                  <Code2 size={20} />
                  <h3>Frontend</h3>
                </div>
                <div className={styles.techList}>
                  {project.techStack.frontend.map((tech, idx) => (
                    <span key={idx} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.techStack.database && project.techStack.database.length > 0 && (
              <div className={`card ${styles.techCard}`}>
                <div className={styles.techCardHead}>
                  <Database size={20} />
                  <h3>Database</h3>
                </div>
                <div className={styles.techList}>
                  {project.techStack.database.map((tech, idx) => (
                    <span key={idx} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.techStack.cloud && project.techStack.cloud.length > 0 && (
              <div className={`card ${styles.techCard}`}>
                <div className={styles.techCardHead}>
                  <Cloud size={20} />
                  <h3>Cloud & Deployment</h3>
                </div>
                <div className={styles.techList}>
                  {project.techStack.cloud.map((tech, idx) => (
                    <span key={idx} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.techStack.tools && project.techStack.tools.length > 0 && (
              <div className={`card ${styles.techCard}`}>
                <div className={styles.techCardHead}>
                  <Wrench size={20} />
                  <h3>Tools</h3>
                </div>
                <div className={styles.techList}>
                  {project.techStack.tools.map((tech, idx) => (
                    <span key={idx} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.section>

        {/* How to Run */}
        {project.howToRun && project.howToRun.length > 0 && (
          <motion.section custom={10} initial="hidden" animate="visible" variants={FADE_UP} className={styles.howToRun}>
            <h2 className={styles.sectionTitle}>How to Run</h2>
            <div className={styles.stepsList}>
              {project.howToRun.map((step, idx) => (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={FADE_UP}
                  className={styles.step}
                >
                  <span className={styles.stepNumber}>{idx + 1}</span>
                  <div className={styles.stepContent}>
                    <p>{step}</p>
                    {step.includes('`') && (
                      <button
                        className={styles.copyBtn}
                        onClick={() => {
                          const command = step.replace(/`/g, '');
                          handleCopyCommand(command);
                        }}
                        title="Copy command"
                      >
                        {copiedCommand === step.replace(/`/g, '') ? (
                          <Check size={14} />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Related Projects */}
        <motion.section custom={11} initial="hidden" animate="visible" variants={FADE_UP} className={styles.related}>
          <h2 className={styles.sectionTitle}>Other Projects</h2>
          <div className={styles.relatedGrid}>
            {projects
              .filter((p) => p.id !== project.id)
              .slice(0, 3)
              .map((relatedProject, idx) => (
                <motion.div
                  key={relatedProject.id}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={FADE_UP}
                  className={`card ${styles.relatedCard}`}
                >
                  <Link href={`/projects/${relatedProject.id}`} className={styles.relatedLink}>
                    <div className={styles.relatedImage}>
                      <Image
                        src={relatedProject.imageUrl}
                        alt={relatedProject.title}
                        fill
                        className={styles.relatedImg}
                        unoptimized
                      />
                    </div>
                    <h3>{relatedProject.title}</h3>
                    <p>{relatedProject.subtitle}</p>
                  </Link>
                </motion.div>
              ))}
          </div>
        </motion.section>

      </div>
    </div>
  );
}
