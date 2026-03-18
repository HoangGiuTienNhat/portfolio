'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, Github, Linkedin, MapPin, Phone, ArrowLeft, Send, ExternalLink } from 'lucide-react';
import { personal } from '@/data/portfolio';
import styles from './page.module.css';

const FADE_UP = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

const CONTACTS = [
    {
        id: 'email',
        label: 'Email',
        value: personal.email,
        href: `mailto:${personal.email}`,
        icon: Mail,
        desc: 'Preferred method — typically reply within 24h',
    },
    {
        id: 'github',
        label: 'GitHub',
        value: `github.com/${personal.githubHandle}`,
        href: personal.github,
        icon: Github,
        desc: 'Source code for all projects',
        external: true,
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        value: `linkedin.com/in/${personal.linkedinHandle}`,
        href: personal.linkedin,
        icon: Linkedin,
        desc: 'Professional profile and connections',
        external: true,
    },
    {
        id: 'location',
        label: 'Location',
        value: personal.location,
        href: null,
        icon: MapPin,
        desc: 'Available for remote collaboration',
    },
    {
        id: 'phone',
        label: 'Phone',
        value: personal.phone,
        href: `tel:${personal.phone.replace(/\s/g, '')}`,
        icon: Phone,
        desc: 'Available during business hours (ICT)',
    },
];

export default function ContactPage() {
    return (
        <div className="page-wrapper">
            <div className="container">

                <motion.div custom={0} initial="hidden" animate="visible" variants={FADE_UP}>
                    <Link href="/" className={styles.backLink}>
                        <ArrowLeft size={16} /> Home
                    </Link>
                </motion.div>

                <motion.div custom={1} initial="hidden" animate="visible" variants={FADE_UP} className={styles.header}>
                    <p className="section-label">Get in Touch</p>
                    <h1 className="section-title">Contact</h1>
                    <p className="section-desc">
                        Open to internship opportunities, collaborations, and project discussions. Don&apos;t hesitate to reach out.
                    </p>
                </motion.div>

                <div className={styles.layout}>
                    {/* Contact cards */}
                    <div className={styles.cards}>
                        {CONTACTS.map((c, i) => {
                            const Icon = c.icon;
                            const El = c.href ? 'a' : 'div';
                            const externalProps = c.external
                                ? { target: '_blank', rel: 'noopener noreferrer' }
                                : {};
                            return (
                                <motion.div
                                    key={c.id}
                                    custom={i + 2}
                                    initial="hidden"
                                    animate="visible"
                                    variants={FADE_UP}
                                >
                                    {/* @ts-ignore */}
                                    <El
                                        href={c.href || undefined}
                                        {...externalProps}
                                        className={`card ${styles.contactCard} ${c.href ? styles.linkCard : ''}`}
                                    >
                                        <span className={styles.contactIcon}>
                                            <Icon size={20} />
                                        </span>
                                        <div className={styles.contactInfo}>
                                            <span className={styles.contactLabel}>{c.label}</span>
                                            <span className={styles.contactValue}>{c.value}</span>
                                            <span className={styles.contactDesc}>{c.desc}</span>
                                        </div>
                                        {c.href && (
                                            <span className={styles.contactArrow}>
                                                <ExternalLink size={14} />
                                            </span>
                                        )}
                                    </El>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* CTA / availability card */}
                    <motion.div
                        custom={8}
                        initial="hidden"
                        animate="visible"
                        variants={FADE_UP}
                        className={`card ${styles.availCard}`}
                    >
                        <div className={styles.availHeader}>
                            <span className={styles.greenDot} />
                            <span className={styles.availText}>Currently Available</span>
                        </div>
                        <h2 className={styles.availTitle}>Looking for opportunities</h2>
                        <p className={styles.availDesc}>
                            Actively seeking <strong>internship</strong> or <strong>part-time</strong> roles as a Backend, Full-stack, or DevOps Engineer. Open to remote or hybrid positions.
                        </p>
                        <a href={`mailto:${personal.email}`} className={`btn-primary ${styles.mailBtn}`}>
                            <Send size={15} /> Send an Email
                        </a>
                    </motion.div>
                </div>

            </div>
        </div>
    );
}
