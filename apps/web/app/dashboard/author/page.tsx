'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashShell, { Timeline } from '@/components/DashShell';
import { getMySubmissions } from '@/lib/api';
import { pillClass } from '@/lib/types';

export default function AuthorDashboard() {
  const [subs, setSubs] = useState<any[]>([]);
  const [live, setLive] = useState<boolean | null>(null);
  useEffect(() => { getMySubmissions().then(r => { setSubs(r.data); setLive(r.live); }); }, []);

  const n = (s: string) => subs.filter(m => m.stage === s).length;
  return (
    <DashShell role="author" title="Author Dashboard"
      subtitle={`Track your manuscripts through peer review.${live === false ? ' (API offline — bundled seed data)' : live ? ' Connected to NestJS API.' : ''}`}>
      <div className="kpi-row">
        <div className="kpi"><div className="num">{subs.length}</div><div className="lbl">My submissions</div></div>
        <div className="kpi gold"><div className="num">{n('Under Review')}</div><div className="lbl">Under review</div></div>
        <div className="kpi"><div className="num">{n('Revision Required')}</div><div className="lbl">Revision required</div></div>
        <div className="kpi gold"><div className="num">{n('Accepted') + n('Published')}</div><div className="lbl">Accepted / published</div></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Link href="/submit" className="btn btn-gold">+ Submit New Manuscript</Link>
      </div>
      {subs.map(m => (
        <div key={m.id} className="sub-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <h3>{m.title}</h3>
            <span className={`pill ${pillClass(m.stage)}`}>{m.stage}</span>
          </div>
          <div className="sub-meta">
            <span><b>{m.id}</b></span><span>{m.cat}</span><span>Submitted: {m.date}</span>
            <span>Authors: {m.authors}</span>
          </div>
          <Timeline stage={m.stage} />
          {m.reviews?.length > 0 && (
            <div className="review-summary" style={{ marginTop: 14, marginBottom: 0 }}>
              <b style={{ color: 'var(--navy)' }}>Reviewer comments</b>
              {m.reviews.map((r: any, i: number) => (
                <p key={i} style={{ marginTop: 8, color: '#33454f' }}>
                  <span className="pill p-review" style={{ marginRight: 8 }}>{r.recommendation}</span>
                  “{r.comments}” <span style={{ color: 'var(--muted)' }}>— {r.reviewer}</span>
                </p>
              ))}
              {m.stage === 'Revision Required' && (
                <Link href="/submit" className="btn btn-teal btn-sm" style={{ marginTop: 12 }}>Upload Revised Version</Link>
              )}
            </div>
          )}
        </div>
      ))}
      {!subs.length && <div className="empty">No submissions yet. Submit your first manuscript to see it here.</div>}
    </DashShell>
  );
}
