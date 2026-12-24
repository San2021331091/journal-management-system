'use client';
import { useState } from 'react';
import Link from 'next/link';
import DashShell from '@/components/DashShell';
import { createSubmission } from '@/lib/api';
import { toast } from '@/lib/auth';
import { CATEGORIES } from '@/lib/types';

const STEP_NAMES = ['Article Details', 'Authors & Affiliations', 'Upload Files', 'Review & Submit'];

export default function SubmitWizard() {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    title: '', cat: '', abstract: '', keywords: '',
    authors: 'Santosh Saha', affiliation: 'Dept. of Computer Science, SUST, Sylhet',
    email: 'author@demo.journal', orcid: '', fileName: '', coverLetter: '', agree: false,
  });
  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const validate = (s: number) => {
    const e: Record<string, boolean> = {};
    if (s === 0) {
      e.title = form.title.trim().length < 10;
      e.cat = !form.cat;
      e.abstract = form.abstract.trim().length < 50;
    }
    if (s === 1) {
      e.authors = form.authors.trim().length < 2;
      e.affiliation = form.affiliation.trim().length < 3;
      e.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    }
    if (s === 2) e.file = !form.fileName;
    if (s === 3) e.agree = !form.agree;
    setErrors(e);
    return !Object.values(e).some(Boolean);
  };
  const next = () => { if (validate(step)) setStep(step + 1); else toast('Please fix the highlighted fields.', false); };

  const submit = async () => {
    if (!validate(3)) { toast('Please confirm the declarations.', false); return; }
    setBusy(true);
    const ms = await createSubmission({
      title: form.title, authors: form.authors, email: form.email,
      cat: form.cat, abstract: form.abstract,
    });
    setBusy(false);
    setDone(ms);
    toast(`Manuscript submitted ✓ ${ms.id}`);
  };

  if (done) {
    return (
      <DashShell role="author" title="Submission Complete">
        <div className="panel" style={{ textAlign: 'center', padding: 44 }}>
          <div style={{ fontSize: '3rem' }}>✅</div>
          <h3 className="serif" style={{ color: 'var(--navy)', fontSize: '1.5rem', margin: '10px 0' }}>
            Submission received successfully
          </h3>
          <p style={{ color: 'var(--muted)' }}>Your manuscript has entered the editorial queue.
          A confirmation email would normally be sent to {form.email}.</p>
          <p style={{ margin: '18px 0' }}>
            <span style={{ fontFamily: 'ui-monospace,Menlo,monospace', background: 'var(--soft)', border: '1px dashed var(--teal)', padding: '8px 16px', borderRadius: 8, fontWeight: 700, color: 'var(--navy)' }}>
              {done.id}
            </span>
          </p>
          <p style={{ color: 'var(--muted)', marginBottom: 22 }}>“{done.title}”</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/dashboard/author" className="btn btn-gold">Track in My Dashboard</Link>
            <button type="button" className="btn btn-outline" onClick={() => { setDone(null); setStep(0); }}>Submit Another</button>
          </div>
        </div>
      </DashShell>
    );
  }

  const F = ({ id, label, err, children, hint }: any) => (
    <div className={'field' + (errors[id] ? ' invalid' : '')}>
      <label>{label}</label>{children}
      {hint && <div className="hint">{hint}</div>}
      <div className="err">{err}</div>
    </div>
  );

  return (
    <DashShell role="author" title="Submit Manuscript"
      subtitle="Four steps. Your submission goes to the editor for screening, then double-blind peer review.">
      <div className="panel">
        <div className="wiz-steps">
          {STEP_NAMES.map((n, i) => (
            <div key={n} className={'wiz-step' + (i === step ? ' active' : i < step ? ' done' : '')}>
              Step {i + 1}{i < step ? ' ✓' : ''}<b>{n}</b>
            </div>
          ))}
        </div>

        {step === 0 && (
          <>
            <F id="title" label="Manuscript Title *" err="Please enter the manuscript title (at least 10 characters).">
              <input id="title" aria-label="Manuscript title" value={form.title} onChange={e => set('title', e.target.value)}
                placeholder="e.g. A Lightweight Model for Crop Disease Detection" />
            </F>
            <F id="cat" label="Subject Category *" err="Please select a subject category.">
              <select id="cat" aria-label="Subject category" value={form.cat} onChange={e => set('cat', e.target.value)}>
                <option value="">— Select a category —</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </F>
            <F id="abstract" label="Abstract *" err="Abstract is too short — please write at least 50 characters."
              hint={`${form.abstract.length} characters · minimum 50 · recommended 150–250 words`}>
              <textarea id="abstract" aria-label="Abstract" rows={6} value={form.abstract} onChange={e => set('abstract', e.target.value)}
                placeholder="Summarise the problem, method, key results and conclusion…" />
            </F>
            <F id="keywords" label="Keywords" hint="Separate with commas (3–6 keywords).">
              <input id="keywords" aria-label="Keywords" value={form.keywords} onChange={e => set('keywords', e.target.value)}
                placeholder="e.g. Deep Learning, Crop Disease, Mobile AI" />
            </F>
          </>
        )}

        {step === 1 && (
          <>
            <F id="authors" label="Author Name(s) *" err="Please enter at least one author name."
              hint="In publication order, separated by commas.">
              <input id="authors" aria-label="Author names" value={form.authors} onChange={e => set('authors', e.target.value)} />
            </F>
            <F id="affiliation" label="Affiliation(s) *" err="Please enter the affiliation.">
              <input id="affiliation" aria-label="Affiliations" value={form.affiliation} onChange={e => set('affiliation', e.target.value)} />
            </F>
            <F id="email" label="Corresponding Author Email *" err="Please enter a valid email address.">
              <input id="email" aria-label="Corresponding author email" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
            </F>
            <F id="orcid" label="ORCID iD (optional)" hint="e.g. 0000-0002-1825-0097">
              <input id="orcid" aria-label="ORCID iD" value={form.orcid} onChange={e => set('orcid', e.target.value)} placeholder="0000-0000-0000-0000" />
            </F>
          </>
        )}

        {step === 2 && (
          <>
            <F id="file" label="Manuscript File (PDF / DOCX) *" err="Please attach your manuscript file."
              hint={form.fileName ? `Selected: ${form.fileName} — demo only, nothing is uploaded.` : 'Maximum size 20 MB. Remove author names for double-blind review.'}>
              <input id="file" aria-label="Manuscript file" type="file" accept=".pdf,.doc,.docx"
                onChange={e => set('fileName', e.target.files?.[0]?.name || '')} />
            </F>
            <F id="cover" label="Cover Letter to the Editor (optional)">
              <textarea id="cover" aria-label="Cover letter" rows={4} value={form.coverLetter} onChange={e => set('coverLetter', e.target.value)}
                placeholder="Dear Editor, we submit our manuscript for consideration…" />
            </F>
            <div className="note">Supplementary files (data, code, figures) can be attached in the live system.
            This demo records the file name only.</div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="review-summary">
              <h3 className="serif" style={{ color: 'var(--navy)', marginBottom: 10 }}>{form.title || '(No title)'}</h3>
              <p><b>Category:</b> {form.cat || '—'} &nbsp;·&nbsp; <b>Authors:</b> {form.authors}</p>
              <p><b>Affiliation:</b> {form.affiliation} &nbsp;·&nbsp; <b>Email:</b> {form.email}</p>
              <p><b>File:</b> {form.fileName || '—'} &nbsp;·&nbsp; <b>Keywords:</b> {form.keywords || '—'}</p>
              <p style={{ marginTop: 10, color: 'var(--body-soft)' }}><b>Abstract:</b> {form.abstract}</p>
            </div>
            <div className={'field' + (errors.agree ? ' invalid' : '')}>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 600 }}>
                <input aria-label="Originality declaration" type="checkbox" style={{ width: 'auto', marginTop: 4 }} checked={form.agree}
                  onChange={e => set('agree', e.target.checked)} />
                <span>This manuscript is original, unpublished, and not under review elsewhere.
                All authors approve this submission, and any AI assistance has been disclosed. *</span>
              </label>
              <div className="err">Please confirm the declarations before submitting.</div>
            </div>
          </>
        )}

        <div className="wiz-nav">
          <button type="button" className="btn btn-outline" disabled={step === 0}
            onClick={() => setStep(step - 1)}>← Back</button>
          {step < 3
            ? <button type="button" className="btn btn-gold" onClick={next}>Continue →</button>
            : <button type="button" className="btn btn-gold" disabled={busy} onClick={submit}>
                {busy ? 'Submitting…' : '✓ Submit for Peer Review'}
              </button>}
        </div>
      </div>
    </DashShell>
  );
}
