'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/lib/auth';

const NAV: Record<string, [string, string][]> = {
  author: [['/dashboard/author', '📋 My Submissions'], ['/submit', '📝 Submit Manuscript'], ['/#current-issue', '📚 Current Issue'], ['/archives', '🗄️ Archives']],
  reviewer: [['/dashboard/reviewer', '🔍 Review Assignments'], ['/#current-issue', '📚 Current Issue'], ['/archives', '🗄️ Archives']],
  editor: [['/dashboard/editor', '🧭 Editorial Dashboard'], ['/#current-issue', '📚 Current Issue'], ['/archives', '🗄️ Archives']],
};
const INI: Record<string, [string, string]> = { author: ['SS', 'av1'], reviewer: ['NH', 'av3'], editor: ['AR', 'av2'] };

export default function DashShell({ role, title, subtitle, children }: {
  role: string; title: string; subtitle?: string; children: React.ReactNode;
}) {
  const { user, login, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Demo convenience: opening a dashboard directly logs in that demo role.
  useEffect(() => { if (!user) login(role); }, [user, role, login]);

  const [ini, av] = INI[role] || ['U', 'av1'];
  return (
    <main className="wrap container dash-wrap">
      <div className="dash-grid">
        <aside className="side">
          <div className="who">
            <span className={`avatar ${av}`}>{ini}</span>
            <div><b>{user?.name || 'Loading…'}</b><span>{role} dashboard</span></div>
          </div>
          <nav>
            {(NAV[role] || []).map(([href, label]) => (
              <Link key={href} href={href} className={pathname === href ? 'active' : ''}>{label}</Link>
            ))}
            <a href="#" onClick={e => { e.preventDefault(); logout(); router.push('/'); }}>🚪 Logout</a>
          </nav>
          <p style={{ color: 'var(--foot-ink)', fontSize: '.8rem', marginTop: 16 }}>
            Demo account · sample data<br />{user?.affiliation}
          </p>
        </aside>
        <div className="dash-main">
          <div>
            <h2 className="serif" style={{ color: 'var(--navy)', fontSize: '1.7rem' }}>{title}</h2>
            {subtitle && <p style={{ color: 'var(--muted)', marginTop: 2 }}>{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}

export function Timeline({ stage }: { stage: string }) {
  const steps = ['Submitted', 'Screening', 'Under Review', 'Revision', 'Accepted', 'Published'];
  const idx = stage === 'Revision Required' ? 3 : steps.indexOf(stage);
  if (stage === 'Rejected') {
    return <div className="note" style={{ borderLeftColor: 'var(--danger)', background: '#fdecea' }}>
      <b>Decision: Rejected.</b> The editor&apos;s decision letter and reviewer comments are shown below.</div>;
  }
  return (
    <div className="timeline">
      {steps.map((s, i) => (
        <div key={s} className={'tl-step' + (i < idx ? ' done' : i === idx ? ' now' : '')}>{s}</div>
      ))}
    </div>
  );
}
