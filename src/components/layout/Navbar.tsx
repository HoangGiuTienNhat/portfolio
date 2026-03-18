'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Cpu, FolderOpen, Mail, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/about', label: 'About', icon: User },
    { href: '/skills', label: 'Skills', icon: Cpu },
    { href: '/projects', label: 'Projects', icon: FolderOpen },
    { href: '/contact', label: 'Contact', icon: Mail },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* ---- Desktop Navbar (pill, top-center) ---- */}
            <header className={styles.header}>
                <nav className={`${styles.nav} glass`}>
                    <ul className={styles.navList}>
                        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                            const isActive = pathname === href;
                            return (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                                        aria-label={label}
                                    >
                                        <span className={styles.iconWrap}>
                                            <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
                                            {isActive && (
                                                <motion.span
                                                    className={styles.activeDot}
                                                    layoutId="activeDot"
                                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                                />
                                            )}
                                        </span>
                                        <span className={styles.navLabel}>{label}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <div className={styles.themeWrap}>
                        <ThemeToggle />
                    </div>
                </nav>
            </header>

            {/* ---- Mobile Floating Button ---- */}
            <button
                className={`${styles.mobileBtn} glass`}
                onClick={() => setMobileOpen(o => !o)}
                aria-label="Toggle menu"
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={mobileOpen ? 'close' : 'menu'}
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </motion.span>
                </AnimatePresence>
            </button>

            {/* ---- Mobile Menu Sheet ---- */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            className={styles.overlay}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            className={`${styles.mobileSheet} glass`}
                            initial={{ opacity: 0, y: -16, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -16, scale: 0.97 }}
                            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        >
                            <ul className={styles.mobileList}>
                                {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                                    const isActive = pathname === href;
                                    return (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                className={`${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`}
                                                onClick={() => setMobileOpen(false)}
                                            >
                                                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                                                <span>{label}</span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                            <div className={styles.mobileTheme}>
                                <ThemeToggle />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
