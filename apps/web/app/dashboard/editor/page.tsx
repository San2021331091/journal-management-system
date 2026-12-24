'use client';
import { useEffect, useState } from 'react';
import DashShell from '@/components/DashShell';
import { getEditorSubmissions, getEditorStats, editorSetStage, editorAssign, editorDecision, editorPublish } from '@/lib/api';
import { toast } from '@/lib/auth';
import { STAGES, REVIEWERS, pillClass } from '@/lib/types';

export default function EditorDashboard() {
  const [items, setItems] = useState<any[]>([]);
  const [byMonth, setByMonth] = useState<any[]>([]);
  const [live, setLive] = useState<boolean | null>(null);

  useEffect(() => {
    getEditorSubmissions().then(r => { setItems(r.data); setLive(r.live); });
    getEditorStats().then(s => setByMonth(s.byMonth || []));
  }, []);

  const patch = (id: string, fn: (m: any) => any) =>
    setItems(list => list.map(m => (m.id === id ? fn({ ...m }) : m)));
  const n = (s: string) => items.filter(m => m.stage === s).length;
  const maxBar = Math.max(...byMonth.map(b => b.value), 1);
  const accepted = items.filter(m => m.stage === 'Accepted');

  const changeStage = async (m: any, stage: string) => {
    await editorSetStage(m.id, stage);
    patch(m.id, x => ({ ...x, stage }));
    toast(`${m.id} moved to “${stage}” ✓`);
  };
  const assign = async (m: any, reviewer: string) => {
    if (!reviewer) return;
    await editorAssign(m.id, reviewer);
    patch(m.id, x => ({ ...x, reviewer, inviteStatus: 'invited', stage: ['Submitted', 'Screening'].includes(x.stage) ? 'Under Review' : x.stage }));
    toast(`Reviewer ${reviewer} assigned to ${m.id} — invitation sent ✓`);
  };
  const decide = async (m: any, decision: string) => {
    await editorDecision(m.id, decision);
    const stage = decision === 'accept' ? 'Accepted' : decision === 'revise' ? 'Revision Required' : 'Rejected';
    patch(m.id, x => ({ ...x, stage, decision }));
    toast(`Decision sent to author: ${stage} (${m.id}) ✓`);
  };
  const publish = async (m: any) => {
    await editorPublish(m.id);
    patch(m.id, x => ({ ...x, stage: 'Published' }));
    toast(`Published in Vol. 12, Issue 2 with DOI ✓ ${m.id}`);
  };

  return (
    <DashShell role="editor" title="Editorial Dashboard"
      subtitle={`Screen submissions, assign reviewers, send decisions and publish issues.${live === false ? ' (API offline — bundled seed data)' : live ? ' Connected to NestJS API.' : ''}`}>
      <div className="pipeline">
        <span>1 · Author submits</span><span className="arr">→</span>
        <span>2 · Editorial screening</span><span className="arr">→</span>
        <span>3 · Peer review</span><span className="arr">→</span>
        <span>4 · Revision</span><span className="arr">→</span>
        <span>5 · Acceptance</span><span className="arr">→</span>
        <span style={{ background: 'var(--gold)', color: '#231a00', borderColor: 'var(--gold)' }}>6 · Published in issue (DOI + PDF)</span>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="num">{items.length}</div><div className="lbl">Total submissions</div></div>
        <div className="kpi gold"><div className="num">{n('Under Review')}</div><div className="lbl">Under review</div></div>
        <div className="kpi"><div className="num">{n('Revision Required')}</div><div className="lbl">Revision required</div></div>
        <div className="kpi gold"><div className="num">{n('Accepted') + n('Published')}</div><div className="lbl">Accepted / published</div></div>
      </div>

      <div className="panel">
        <h3 className="serif" style={{ color: 'var(--navy)' }}>Submissions by Month (2026)</h3>
        <div className="chart">
          {byMonth.map((b, i) => (
            <div key={b.month} className="bar-col">
              <div className={'bar' + (i === byMonth.length - 1 ? ' gold' : '')}
                style={{ height: `${Math.max(8, (b.value / maxBar) * 78)}%` }}>
                <span className="v">{b.value}</span>
              </div>
              <span className="bar-lbl">{b.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="serif" style={{ color: 'var(--navy)', marginBottom: 14 }}>Manuscript Pipeline</h3>
        <div className="table-wrap"><table>
          <thead><tr>
            <th>Manuscript</th><th>Category</th><th>Submitted</th><th>Reviewer</th>
            <th>Stage</th><th>Move Stage</th><th>Decision</th>
          </tr></thead>
          <tbody>
            {items.map(m => (
              <tr key={m.id}>
                <td><div className="t">{m.title}</div>
                  <div className="s">{m.id} · {m.authors}
                    {m.reviews?.length ? ` · ${m.reviews.length} review(s): ${m.reviews.map((r: any) => r.recommendation).join(', ')}` : ''}
                  </div></td>
                <td>{m.cat}</td>
                <td>{m.date}</td>
                <td>
                  <select value={m.reviewer || ''} onChange={e => assign(m, e.target.value)} aria-label="Assign reviewer">
                    <option value="">— Assign reviewer —</option>
                    {REVIEWERS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </td>
                <td><span className={`pill ${pillClass(m.stage)}`}>{m.stage}</span></td>
                <td>
                  <select value={STAGES.includes(m.stage) ? m.stage : 'Submitted'}
                    onChange={e => changeStage(m, e.target.value)} aria-label="Change stage">
                    {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td>
                  <div className="decision-btns">
                    <button type="button" className="btn btn-teal btn-xs" onClick={() => decide(m, 'accept')}>Accept</button>
                    <button type="button" className="btn btn-outline btn-xs" onClick={() => decide(m, 'revise')}>Revise</button>
                    <button type="button" className="btn btn-danger btn-xs" onClick={() => decide(m, 'reject')}>Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>

      <div className="panel">
        <h3 className="serif" style={{ color: 'var(--navy)' }}>Issue Builder — Vol. 12, Issue 2 (Current)</h3>
        <p style={{ color: 'var(--muted)', margin: '6px 0 16px' }}>
          Accepted manuscripts ready to publish. Publishing assigns a DOI and adds the article to the current issue.
        </p>
        {accepted.length ? accepted.map(m => (
          <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'center', padding: '13px 0', borderTop: '1px solid #efece1', flexWrap: 'wrap' }}>
            <div><b style={{ color: 'var(--navy)' }}>{m.title}</b>
              <div style={{ color: 'var(--muted)', fontSize: '.86rem' }}>{m.id} · {m.authors} · {m.cat}</div></div>
            <button type="button" className="btn btn-gold btn-sm" onClick={() => publish(m)}>
              Publish to Current Issue
            </button>
          </div>
        )) : <p style={{ color: 'var(--muted)' }}>No accepted manuscripts waiting. Accept one from the pipeline above and it will appear here.</p>}
      </div>
    </DashShell>
  );
}
