'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getIssues } from '@/lib/api';

export default function Archives() {
  const [issues, setIssues] = useState<any[]>([]);
  const [openVol, setOpenVol] = useState<number | null>(12);
  const [selected, setSelected] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    getIssues().then(r => {
      setIssues(r.data);
      setSelected(r.data.find((i: any) => i.vol === 12 && i.issue === 2) || r.data[0]);
    });
  }, []);

  const vols = [...new Map(issues.map(i => [i.vol, i.year])).entries()];

  return (
    <main className="wrap container page-wrap">
      <div className="crumb"><Link href="/">Home</Link> › Archives</div>
      <div className="sec-head">
        <div className="kicker">Archives</div>
        <h2>Past Volumes &amp; Issues</h2>
        <p>Browse every published issue. Open a volume, then select an issue to see its articles.</p>
        <div className="rule"></div>
      </div>
      <div className="arch-grid" style={{ marginBottom: 34 }}>
        {vols.map(([vol, year]) => (
          <div key={vol} className={'vol' + (openVol === vol ? ' open' : '')}>
            <button type="button" onClick={() => setOpenVol(openVol === vol ? null : vol)}>
              <span className="t">Volume {vol}</span><span className="y">{year} ▾</span>
            </button>
            <div className="issues">
              {issues.filter(i => i.vol === vol).map(i => (
                <a key={`${i.vol}-${i.issue}`} href="#" onClick={e => { e.preventDefault(); setSelected(i); }}>
                  Issue {i.issue}<span>{i.count} articles{i.vol === 12 && i.issue === 2 ? ' · Current' : ''}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <>
          <h3 className="serif" style={{ color: 'var(--navy)', fontSize: '1.5rem', marginBottom: 6 }}>
            Volume {selected.vol}, Issue {selected.issue} — {selected.year}
          </h3>
          <p style={{ color: 'var(--muted)', marginBottom: 20 }}>
            {selected.articles?.length
              ? `${selected.articles.length} article${selected.articles.length > 1 ? 's' : ''} in this issue (sample data).`
              : 'Article list for this issue is sample data and not loaded in the demo seed.'}
          </p>
          <div className="grid">
            {(selected.articles || []).map((a: any) => (
              <article key={a.id} className="card" onClick={() => router.push(`/article/${a.id}`)}>
                <span className="cat">{a.cat}</span>
                <h3>{a.title}</h3>
                <div className="authors">{a.authors}</div>
                <p className="abs">{a.abs}</p>
                <div className="meta"><span className="doi">DOI: {a.doi}</span><span>pp. {a.pages}</span></div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
