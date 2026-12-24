'use client';
import { useEffect, useState } from 'react';
import DashShell from '@/components/DashShell';
import { getReviewerAssignments, reviewerRespond, reviewerSubmit } from '@/lib/api';
import { toast } from '@/lib/auth';
import { pillClass } from '@/lib/types';

const RECS = [
  ['Accept', 'Publish with at most minor typographical corrections.'],
  ['Minor revision', 'Small changes needed; editor can verify without re-review.'],
  ['Major revision', 'Substantial changes needed; revised version should be re-reviewed.'],
  ['Reject', 'Not suitable for this journal in its current form.'],
];

export default function ReviewerDashboard() {
  const [items, setItems] = useState<any[]>([]);
  const [live, setLive] = useState<boolean | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [rec, setRec] = useState('Minor revision');
  const [comments, setComments] = useState('');
  const [confidential, setConfidential] = useState('');
  const [ratings, setRatings] = useState({ originality: 4, methodology: 4, clarity: 3 });

  useEffect(() => { getReviewerAssignments().then(r => { setItems(r.data); setLive(r.live); }); }, []);

  const patch = (id: string, fn: (m: any) => any) =>
    setItems(list => list.map(m => (m.id === id ? fn({ ...m }) : m)));

  const respond = async (m: any, accept: boolean) => {
    await reviewerRespond(m.id, accept);
    patch(m.id, x => ({ ...x, inviteStatus: accept ? 'accepted' : 'declined', reviewer: accept ? 'Dr. N. Hasan' : x.reviewer, stage: accept ? 'Under Review' : x.stage }));
    toast(accept ? `Review invitation accepted — ${m.id} ✓` : `Invitation declined — ${m.id}`);
    if (accept) setOpenId(m.id);
  };

  const submitReview = async (m: any) => {
    if (comments.trim().length < 20) { toast('Comments to the author must be at least 20 characters.', false); return; }
    await reviewerSubmit(m.id, { recommendation: rec, comments, confidential, ratings });
    patch(m.id, x => ({ ...x, inviteStatus: 'completed', reviews: [...(x.reviews || []), { reviewer: 'Dr. N. Hasan', recommendation: rec, comments }] }));
    setOpenId(null); setComments(''); setConfidential('');
    toast(`Review submitted for ${m.id} — editor notified ✓`);
  };

  const invited = items.filter(m => m.inviteStatus === 'invited');
  const active = items.filter(m => m.inviteStatus === 'accepted');
  const completed = items.filter(m => m.inviteStatus === 'completed');

  const Card = ({ m }: { m: any }) => (
    <div className="sub-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <h3>{m.title}</h3>
        <span className={`pill ${pillClass(m.stage)}`}>{m.stage}</span>
      </div>
      <div className="sub-meta">
        <span><b>{m.id}</b></span><span>{m.cat}</span><span>Submitted: {m.date}</span>
        <span>Authors hidden (double-blind)</span>
      </div>
      <p style={{ color: 'var(--muted)', marginTop: 10 }}>{m.abstract}</p>

      {m.inviteStatus === 'invited' && (
        <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-teal btn-sm" onClick={() => respond(m, true)}>✓ Accept Review Invitation</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => respond(m, false)}>Decline</button>
          <span style={{ color: 'var(--muted)', fontSize: '.86rem', alignSelf: 'center' }}>Due in 21 days if accepted</span>
        </div>
      )}
      {m.inviteStatus === 'declined' && <p style={{ marginTop: 12, color: 'var(--muted)' }}>You declined this invitation.</p>}
      {m.inviteStatus === 'completed' && (
        <p style={{ marginTop: 12 }}>
          <span className="pill p-accepted">Review submitted</span>{' '}
          <span style={{ color: 'var(--muted)' }}>Recommendation: {m.reviews?.[m.reviews.length - 1]?.recommendation}</span>
        </p>
      )}
      {m.inviteStatus === 'accepted' && openId !== m.id && (
        <button type="button" className="btn btn-gold btn-sm" style={{ marginTop: 16 }} onClick={() => setOpenId(m.id)}>
          📝 Write Review
        </button>
      )}
      {m.inviteStatus === 'accepted' && openId === m.id && (
        <div style={{ marginTop: 20, borderTop: '1px dashed var(--line)', paddingTop: 20 }}>
          <h4 className="serif" style={{ color: 'var(--navy)', marginBottom: 12 }}>Your Recommendation</h4>
          <div className="radio-row">
            {RECS.map(([r, d]) => (
              <label key={r} className="radio-card">
                <input aria-label="Review recommendation" type="radio" name={`rec-${m.id}`} checked={rec === r} onChange={() => setRec(r)} style={{ marginTop: 4 }} />
                <span><b>{r}</b><span>{d}</span></span>
              </label>
            ))}
          </div>
          <h4 className="serif" style={{ color: 'var(--navy)', margin: '22px 0 12px' }}>Ratings</h4>
          {([['originality', 'Originality'], ['methodology', 'Methodology'], ['clarity', 'Clarity of Writing']] as const).map(([k, label]) => (
            <div key={k} className="slider-row">
              <label>{label}</label>
              <input aria-label={label} type="range" min={1} max={5} value={ratings[k]}
                onChange={e => setRatings(r => ({ ...r, [k]: Number(e.target.value) }))} />
              <output>{ratings[k]}/5</output>
            </div>
          ))}
          <div className="field">
            <label>Comments to the Author *</label>
            <textarea rows={5} value={comments} onChange={e => setComments(e.target.value)}
              placeholder="Constructive, specific comments the authors will see (anonymous)…" />
            <div className="hint">{comments.length} characters · minimum 20</div>
          </div>
          <div className="field">
            <label>Confidential Comments to the Editor</label>
            <textarea rows={3} value={confidential} onChange={e => setConfidential(e.target.value)}
              placeholder="Only the editor sees this…" />
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-gold" onClick={() => submitReview(m)}>Submit Review</button>
            <button type="button" className="btn btn-outline" onClick={() => setOpenId(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <DashShell role="reviewer" title="Reviewer Dashboard"
      subtitle={`Double-blind peer review assignments.${live === false ? ' (demo data)' : live ? ' Connected to NestJS API.' : ''}`}>
      <div className="kpi-row">
        <div className="kpi gold"><div className="num">{invited.length}</div><div className="lbl">New invitations</div></div>
        <div className="kpi"><div className="num">{active.length}</div><div className="lbl">Reviews in progress</div></div>
        <div className="kpi"><div className="num">{completed.length}</div><div className="lbl">Reviews completed</div></div>
        <div className="kpi gold"><div className="num">21 days</div><div className="lbl">Standard review deadline</div></div>
      </div>
      {invited.length > 0 && <h3 className="serif" style={{ color: 'var(--navy)' }}>New Invitations</h3>}
      {invited.map(m => <Card key={m.id} m={m} />)}
      {active.length > 0 && <h3 className="serif" style={{ color: 'var(--navy)' }}>In Progress</h3>}
      {active.map(m => <Card key={m.id} m={m} />)}
      {completed.length > 0 && <h3 className="serif" style={{ color: 'var(--navy)' }}>Completed</h3>}
      {completed.map(m => <Card key={m.id} m={m} />)}
      {!items.length && <div className="empty">No review assignments right now.</div>}
    </DashShell>
  );
}
