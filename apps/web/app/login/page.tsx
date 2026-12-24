'use client';
import { useRouter } from 'next/navigation';
import { useAuth, toast } from '@/lib/auth';

const ROLES = [
  { role: 'author', ini: 'SS', av: 'av1', title: 'Author', desc: 'Submit manuscripts & track review status', email: 'author@demo.journal' },
  { role: 'reviewer', ini: 'NH', av: 'av3', title: 'Reviewer', desc: 'Accept invitations & submit peer reviews', email: 'reviewer@demo.journal' },
  { role: 'editor', ini: 'AR', av: 'av2', title: 'Editor', desc: 'Screen, assign reviewers, decide & publish', email: 'editor@demo.journal' },
];

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const enter = async (role: string) => {
    const user = await login(role);
    toast(`Welcome, ${user.name} — logged in as ${role} ✓`);
    router.push(`/dashboard/${role}`);
  };
  return (
    <main className="login-wrap container">
      <div className="panel" style={{ padding: 36 }}>
        <span className="demo-badge">DEMO</span>
        <h2 className="serif" style={{ color: 'var(--navy)', fontSize: '1.8rem', margin: '10px 0 6px' }}>
          Login to the Journal System
        </h2>
        <p style={{ color: 'var(--muted)' }}>
          This demo has three ready-made accounts — pick a role to enter its dashboard instantly.
          In the live system, each user registers with email and password (ORCID supported).
        </p>
        <div className="login-grid">
          {ROLES.map(r => (
            <button key={r.role} type="button" className="login-card" onClick={() => enter(r.role)}>
              <span className={`avatar ${r.av}`}>{r.ini}</span>
              <b>{r.title}</b>
              <span>{r.desc}</span>
              <span style={{ marginTop: 8, fontWeight: 700, color: 'var(--teal2)' }}>{r.email}</span>
            </button>
          ))}
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '.88rem', marginTop: 20, textAlign: 'center' }}>
          New author? In the live system you would <b>register free</b> with your ORCID iD.
        </p>
      </div>
    </main>
  );
}
