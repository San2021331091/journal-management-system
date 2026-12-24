'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { getArticle, getArticles } from '@/lib/api';
import { toast } from '@/lib/auth';

const REFERENCES = [
  'Ahmed, T., & Rahman, F. (2024). Air quality trends and particulate matter sources in a rapidly growing city. Journal of Science & Technology, 10(2), 55–68.',
  'Islam, M., & Rahman, A. (2026). Bangla handwritten character recognition with transfer learning. Journal of Science & Technology, 12(2), 59–72.',
  'Karim, S., & Chowdhury, R. (2026). Low-cost solar-powered water purification using recycled membrane filters. Journal of Science & Technology, 12(2), 15–29.',
  'Saha, S., & Hasan, N. (2025). Federated learning for privacy-preserving health data analysis in rural clinics. Journal of Science & Technology, 11(2), 101–115.',
];

export default function ArticlePage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const [a, setA] = useState<any>(null);
  const [similar, setSimilar] = useState<any[]>([]);
  const [tab, setTab] = useState<'apa' | 'mla' | 'bibtex'>('apa');
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    getArticle(id).then(r => setA(r.data));
    getArticles().then(r => setSimilar(r.data.filter((x: any) => x.id !== id).slice(0, 3)));
  }, [id]);

  if (!a) return <main className="wrap page-wrap"><p>Loading article…</p></main>;

  const citations: Record<string, string> = {
    apa: `${a.authors} (${a.year}). ${a.title}. Journal of Science & Technology, ${a.vol}(${a.issue}), ${a.pages}. https://doi.org/${a.doi}`,
    mla: `${a.authors}. "${a.title}." Journal of Science & Technology, vol. ${a.vol}, no. ${a.issue}, ${a.year}, pp. ${a.pages}.`,
    bibtex: `@article{jst${a.year}_${a.id},\n  title   = {${a.title}},\n  author  = {${a.authors.replace(/, /g, ' and ')}},\n  journal = {Journal of Science \\& Technology},\n  volume  = {${a.vol}},\n  number  = {${a.issue}},\n  pages   = {${a.pages.replace('–', '--')}},\n  year    = {${a.year}},\n  doi     = {${a.doi}}\n}`,
  };
  const authorList = a.authors.split(', ');

  return (
    <main className="wrap article-wrap">
      <div className="crumb">
        <Link href="/">Home</Link> › <Link href="/archives">Archives</Link> ›
        Vol. {a.vol}, Issue {a.issue} ({a.year}) › Article
      </div>
      <div className="article-head">
        <span className="cat">{a.cat}</span>
        <h2>{a.title}</h2>
        <div className="art-authors">
          {authorList.map((name: string, i: number) => (
            <span key={name}>{name}<sup>{i + 1}</sup><span className="orcid" title="ORCID iD (sample)">iD</span>
              {i < authorList.length - 1 ? ', ' : ''}</span>
          ))}
        </div>
        <div className="art-aff">{a.aff}</div>
        <div className="art-dates">
          <span><b>Received</b>{a.received}</span>
          <span><b>Accepted</b>{a.accepted}</span>
          <span><b>Published</b>{a.published}</span>
          <span><b>Pages</b>{a.pages}</span>
          <span><b>DOI</b><span className="doi">{a.doi}</span></span>
          <span><b>Licence</b>CC BY 4.0</span>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-teal" onClick={() => setPdfOpen(true)}>📄 View PDF Galley</button>
          <button type="button" className="btn btn-outline" onClick={() => toast('Demo: the PDF file would download here.')}>⬇ Download PDF</button>
        </div>
        <div className="metrics">
          <div className="metric"><div className="num">{a.views.toLocaleString()}</div><div className="lbl">Article Views</div></div>
          <div className="metric"><div className="num">{a.downloads.toLocaleString()}</div><div className="lbl">PDF Downloads</div></div>
          <div className="metric"><div className="num">{a.citations}</div><div className="lbl">Citations</div></div>
          <div className="metric"><div className="num">{a.year}</div><div className="lbl">Published</div></div>
        </div>
        <h3 className="serif" style={{ color: 'var(--navy)', margin: '10px 0 8px' }}>Abstract</h3>
        <p style={{ color: '#33454f', textAlign: 'justify' }}>{a.abs}</p>
        <h3 className="serif" style={{ color: 'var(--navy)', margin: '22px 0 10px' }}>Keywords</h3>
        <div className="kw">{a.kw.map((k: string) => <span key={k}>{k}</span>)}</div>

        <h3 className="serif" style={{ color: 'var(--navy)', margin: '28px 0 12px' }}>How to Cite</h3>
        <div className="tabs">
          {(['apa', 'mla', 'bibtex'] as const).map(t => (
            <button key={t} type="button" className={'tab' + (tab === t ? ' active' : '')} onClick={() => setTab(t)}>
              {t === 'bibtex' ? 'BibTeX' : t.toUpperCase()}
            </button>
          ))}
        </div>
        <div className={'cite-box' + (tab === 'bibtex' ? ' mono' : '')}>{citations[tab]}</div>
        <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 12 }}
          onClick={async () => {
            try { await navigator.clipboard.writeText(citations[tab]); toast('Citation copied ✓'); }
            catch { toast('Copy not available — select the citation text manually.', false); }
          }}>Copy Citation</button>

        <h3 className="serif" style={{ color: 'var(--navy)', margin: '30px 0 12px' }}>References</h3>
        <ol className="refs">{REFERENCES.map(r => <li key={r}>{r}</li>)}</ol>
      </div>

      <h3 className="serif" style={{ color: 'var(--navy)', fontSize: '1.4rem', margin: '36px 0 18px' }}>Similar Articles</h3>
      <div className="similar">
        {similar.map(s => (
          <article key={s.id} className="card" onClick={() => router.push(`/article/${s.id}`)}>
            <span className="cat">{s.cat}</span>
            <h3>{s.title}</h3>
            <div className="authors">{s.authors}</div>
            <div className="meta"><span className="doi">DOI: {s.doi}</span><span>{s.year}</span></div>
          </article>
        ))}
      </div>

      {pdfOpen && (
        <div className="modal-back show" role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget) setPdfOpen(false); }}>
          <div className="modal wide" style={{ background: '#e9e4d6' }}>
            <button className="close" aria-label="Close" onClick={() => setPdfOpen(false)}>✕</button>
            <div className="pdf-page">
              <div className="pdf-journal">
                <div className="jn">Journal of Science &amp; Technology</div>
                <div className="jm">Vol. {a.vol}, Issue {a.issue} ({a.year}) · pp. {a.pages} · DOI: {a.doi} · Open Access (CC BY 4.0)</div>
              </div>
              <h3>{a.title}</h3>
              <div className="pdf-authors">{a.authors}</div>
              <div className="pdf-aff">{a.aff}</div>
              <div className="pdf-abs"><b>Abstract — </b>{a.abs}<br /><br /><b>Keywords:</b> {a.kw.join('; ')}</div>
              <div className="pdf-cols">
                <h4>1. Introduction</h4>
                <p>Sample body text shown to preview the published PDF galley layout. In the live journal,
                the full typeset article appears here in two columns, exactly as it will be archived and cited.</p>
                <p>The introduction motivates the problem, reviews the most relevant prior work, and states the
                contribution of the study in clear terms for readers across disciplines.</p>
                <h4>2. Methods</h4>
                <p>Materials, data sources and procedures are described in enough detail for independent
                replication, including instruments, sample sizes and statistical tests.</p>
                <h4>3. Results</h4>
                <p>Findings are presented with figures and tables, followed by an interpretation that separates
                observation from speculation and acknowledges limitations honestly.</p>
                <h4>4. Conclusion</h4>
                <p>The paper closes with the practical implications of the work and concrete directions for
                future research, funding acknowledgements and data-availability statements.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18, justifyContent: 'center' }}>
              <button type="button" className="btn btn-teal btn-sm" onClick={() => toast('Demo: the PDF file would download here.')}>⬇ Download PDF (Demo)</button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setPdfOpen(false)}>Close Preview</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
