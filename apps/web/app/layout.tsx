import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Journal of Science & Technology — Journal Management System (Demo)',
  description: 'Demo academic journal management system built with Next.js and NestJS: submission, peer review, editorial workflow and issue publishing.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Header />
          <div id="main-content">{children}</div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
