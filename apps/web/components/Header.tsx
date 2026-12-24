'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

export default function Header() {
  const { user, logout } = useAuth();
  const router = useRouter();
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="topbar"><div className="wrap">
        <span><b>Journal of Science &amp; Technology</b> · Peer-reviewed · Open Access</span>
        <span>ISSN 0000-0000 (Print) · ISSN 0000-0001 (Online) &nbsp;<span className="demo-badge">DEMO</span></span>
      </div></div>
      <header className="site">
        <div className="wrap masthead">
          <div className="crest" aria-hidden="true">J</div>
          <div>
            <h1>Journal of Science &amp; Technology</h1>
            <div className="sub">An international peer-reviewed journal of research &amp; innovation</div>
          </div>
          <div className="issn">Current Issue<b>Vol. 12 · Issue 2 · 2026</b></div>
        </div>
        <nav className="main" aria-label="Main navigation"><div className="wrap">
          <Link href="/">Home</Link>
          <Link href="/#current-issue">Current Issue</Link>
          <Link href="/archives">Archives</Link>
          <Link href="/#guidelines">Author Guidelines</Link>
          <Link href="/#board">Editorial Board</Link>
          <Link href="/#policies">Ethics &amp; Policies</Link>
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
