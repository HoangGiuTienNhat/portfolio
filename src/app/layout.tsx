import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Hoang Giu Tien Nhat — Software Engineer',
  description:
    'Portfolio of Hoang Giu Tien Nhat — Backend, Full-stack & DevOps Engineer. Specializing in cloud-native applications with AWS, Spring Boot, React, and Go.',
  keywords: ['Software Engineer', 'Backend Developer', 'DevOps', 'Portfolio', 'AWS', 'Spring Boot'],
  authors: [{ name: 'Hoang Giu Tien Nhat' }],
  openGraph: {
    title: 'Hoang Giu Tien Nhat — Software Engineer',
    description: 'Backend · Full-stack · DevOps. Building scalable, cloud-native applications.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
