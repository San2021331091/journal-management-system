'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';

const LINKS: [string, string][] = [
  ['/', 'Home'],
  ['/#current-issue', 'Current Issue'],
  ['/archives', 'Archives'],
  ['/#guidelines', 'Author Guidelines'],
  ['/#board', 'Editorial Board'],
  ['/#policies', 'Ethics & Policies'],
];

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="topbar"><div className="wrap">
        <span className="topbar-brand"><b>Journal of Science &amp; Technology</b> · Peer-reviewed · Open Access</span>
        <span className="topbar-issn">ISSN 0000-0000 (Print) · ISSN 0000-0001 (Online) &nbsp;<span className="demo-badge">DEMO</span></span>
      </div></div>
      <header className="site">
        <div className="wrap masthead">
          <div className="crest" aria-hidden="true">J</div>
          <div className="masthead-text">
            <h1>Journal of Science &amp; Technology</h1>
            <div className="sub">An international peer-reviewed journal of research &amp; innovation</div>
          </div>
          <div className="issn">Current Issue<b>Vol. 12 · Issue 2 · 2026</b></div>
        </div>
        <nav className="main" aria-label="Main navigation"><div className="wrap">
          <button type="button" className="nav-toggle" aria-expanded={open}
            aria-controls="main-nav-links" aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}>
            <span className="nav-toggle-bars" aria-hidden="true"><i /><i /><i /></span>
            Menu
          </button>
          <div className={'nav-links' + (open ? ' open' : '')} id="main-nav-links">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </div>
          <span className="spacer">
            {user ? (
              <>
                <span className="role-chip">{user.name} · {user.role}</span>
                <Link href={`/dashboard/${user.role}`} className="btn btn-gold btn-sm">Dashboard</Link>
                <button type="button" className="btn btn-ghost btn-sm"
                  onClick={() => { logout(); router.push('/'); }}>Logout</button>
              </>
            ) : (
              <Link href="/login" className="btn btn-gold btn-sm">Login</Link>
            )}
          </span>
        </div></nav>
      </header>
    </>
  );
}
