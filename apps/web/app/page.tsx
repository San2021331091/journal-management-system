'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getArticles } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { CATEGORIES } from '@/lib/types';

const FAQS = [
  ['How long does peer review take?', 'First decision is typically within 6–8 weeks. Every manuscript is screened by an editor, then reviewed double-blind by at least two independent reviewers.'],
  ['Is there an article processing charge (APC)?', 'No APC for the current volume. If a charge is introduced later, it will be announced well in advance and waivers will be available for authors from low-income institutions.'],
  ['How do I submit a manuscript?', 'Login as an author, open your dashboard and complete the 4-step submission wizard: article details, authors & affiliations, file upload, then review & submit. You receive a manuscript ID instantly.'],
  ['Can I track my submission?', 'Yes. Your author dashboard shows a live status timeline — Submitted → Screening → Under Review → Revision → Accepted → Published — and reviewer comments when a decision is made.'],
  ['What licence are articles published under?', 'Open access under CC BY 4.0, with a permanent Crossref DOI for every article.'],
];

export default function Home() {
  const [articles, setArticles] = useState<any[]>([]);
  const [live, setLive] = useState<boolean | null>(null);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [year, setYear] = useState('2026');
  const [openFaq, setOpenFaq] = useState(0);
  const { user, login } = useAuth();
  const router = useRouter();

  useEffect(() => { getArticles().then(r => { setArticles(r.data); setLive(r.live); }); }, []);

  const filtered = useMemo(() => articles.filter(a =>
    (cat === 'All' || a.cat === cat) &&
    (!year || a.year === Number(year)) &&
    (!q || (a.title + ' ' + a.authors + ' ' + a.kw.join(' ') + ' ' + a.abs).toLowerCase().includes(q.toLowerCase()))
  ), [articles, q, cat, year]);

  const mostRead = useMemo(() => [...articles].sort((x, y) => y.views - x.views).slice(0, 5), [articles]);
  const mostCited = useMemo(() => [...articles].sort((x, y) => y.citations - x.citations).slice(0, 5), [articles]);
  const subjectCounts = useMemo(() => CATEGORIES.map(c => ({
    name: c, count: articles.filter(a => a.cat === c).length,
  })), [articles]);
  const tocGroups = useMemo(() => CATEGORIES
    .map(c => ({ name: c, items: filtered.filter(a => a.cat === c) }))
    .filter(g => g.items.length), [filtered]);
  const pickSubject = (c: string) => {
    setCat(c); setYear('');
    document.getElementById('current-issue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goSubmit = async () => {
    if (user?.role === 'author') router.push('/submit');
    else { await login('author'); router.push('/submit'); }
  };

  return (
    <main>
      <div className="hero"><div className="wrap">
        <div className="hero-grid">
          <div>
            <h2>Publishing quality research in <em>science, engineering &amp; technology</em></h2>
            <p className="lead">The Journal of Science &amp; Technology welcomes original research articles, reviews and
            short communications from authors worldwide. Every submission goes through a fair double-blind peer
            review, and accepted articles are published open access with a permanent DOI.</p>
            <form className="hero-search" role="search" onSubmit={e => {
              e.preventDefault();
              document.getElementById('current-issue')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <label className="search">🔍 <input type="search" aria-label="Search the journal" placeholder="Search title, author, keyword or DOI…"
                value={q} onChange={e => setQ(e.target.value)} /></label>
              <button type="submit" className="btn btn-teal">Search</button>
            </form>
            <div className="hero-btns mt-18">
              <button type="button" className="btn btn-gold" onClick={goSubmit}>Submit Manuscript</button>
              <a className="btn btn-outline" href="#current-issue">Browse Current Issue</a>
            </div>
            <p className="hero-note">
              Try the full system — use <b>Login</b> above and enter as Author, Reviewer or Editor
              (one-click demo accounts, sample data{live === false ? '' : live ? '; connected to NestJS API' : ''}).
            </p>
          </div>
          <div className="stats">
            <div className="stat gold"><div className="num tabular-nums">12</div><div className="lbl">Volumes published</div></div>
            <div className="stat teal"><div className="num tabular-nums">480+</div><div className="lbl">Articles published</div></div>
            <div className="stat teal"><div className="num tabular-nums">28%</div><div className="lbl">Acceptance rate</div></div>
            <div className="stat gold"><div className="num tabular-nums">6–8 wks</div><div className="lbl">Avg. first decision</div></div>
          </div>
        </div>
        <div className="cfp">
          <span className="tag">CALL FOR PAPERS</span>
          <div>
            <h3>Special Issue: AI for Sustainable Development — Vol. 13, Issue 1 (2027)</h3>
            <p>Submission deadline: 28 February 2027 · No article processing charge for this issue · Double-blind review</p>
          </div>
          <button type="button" className="btn btn-gold btn-sm" onClick={goSubmit}>Submit to Special Issue</button>
        </div>
      </div></div>

      <section id="current-issue"><div className="wrap">
        <div className="sec-head">
          <div className="kicker">Current Issue</div>
          <h2>Volume 12, Issue 2 — 2026</h2>
          <p>Search across all published articles by title, author or keyword, and filter by subject area and year.
          Click any article to open its full article page.</p>
          <div className="rule"></div>
        </div>
        <div className="toolbar">
          <label className="search">🔍 <input type="search" aria-label="Search articles" placeholder="Search articles, authors, keywords…"
            value={q} onChange={e => setQ(e.target.value)} /></label>
          <select className="year-sel" aria-label="Filter by year" value={year} onChange={e => setYear(e.target.value)}>
            <option value="">All years</option><option value="2026">2026</option>
            <option value="2025">2025</option><option value="2024">2024</option>
          </select>
        </div>
        <div className="chips mb-16" role="group" aria-label="Filter by subject area">
          {['All', ...CATEGORIES].map(c => (
            <button key={c} type="button" className={'chip' + (cat === c ? ' active' : '')} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="result-count">
          {filtered.length ? `Showing ${filtered.length} article${filtered.length > 1 ? 's' : ''}${year ? ` from ${year}` : ''}` : ''}
        </div>
        {filtered.length ? tocGroups.map(g => (
          <div key={g.name} className="toc-section">
            <div className="toc-head"><h3>{g.name}</h3>
              <span>{g.items.length} article{g.items.length > 1 ? 's' : ''} in this section</span></div>
            <div className="grid">
              {g.items.map(a => (
                <article key={a.id} className="card" onClick={() => router.push(`/article/${a.id}`)}>
                  <div className="badge-row">
                    <span className="type-badge">{a.type || 'Research Article'}</span>
                    <span className="cat">{a.cat}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <div className="authors">{a.authors}</div>
                  <p className="abs">{a.abs}</p>
                  <div className="kw">{a.kw.map((k: string) => <span key={k}>{k}</span>)}</div>
                  <div className="card-metrics" aria-label="Article metrics">
                    <span>👁 {a.views.toLocaleString()} views</span>
                    <span>⬇ {a.downloads.toLocaleString()} downloads</span>
                    <span>❝ {a.citations} citations</span>
                  </div>
                  <div className="meta">
                    <span className="doi">DOI: {a.doi}</span><span>Vol. {a.vol}({a.issue}) · pp. {a.pages}</span>
                    <span className="btn btn-teal btn-sm">Read Article</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )) : <div className="empty"><b>No articles found.</b><br />Try a different search term, category or year.</div>}
      </div></section>

      <section id="subjects"><div className="wrap">
        <div className="sec-head">
          <div className="kicker">Browse</div>
          <h2>Browse by Subject Area</h2>
          <p>Explore the journal by discipline. Selecting a subject filters the article list above.</p>
          <div className="rule"></div>
        </div>
        <div className="subject-grid">
          {subjectCounts.map(s => (
            <button key={s.name} type="button" className="subject-card" onClick={() => pickSubject(s.name)}>
              <b>{s.name}</b><span>{s.count} sample article{s.count === 1 ? '' : 's'} · View section →</span>
            </button>
          ))}
        </div>
        <div className="most-grid mt-26">
          {[['Most Read Articles', mostRead, 'views'], ['Most Cited Articles', mostCited, 'citations']].map(([title, list, key]: any) => (
            <div key={title} className="most-list">
              <h3 className="serif">{title}</h3>
              {list.map((a: any, i: number) => (
                <div key={a.id} className="most-item">
                  <div className="rank">{i + 1}</div>
                  <div>
                    <Link href={`/article/${a.id}`}>{a.title}</Link>
                    <div className="m-meta">{a.authors} · {a.year} · {a[key].toLocaleString()} {key}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div></section>

      <section id="indexing" className="section-band"><div className="wrap">
        <div className="sec-head">
          <div className="kicker">Visibility</div>
          <h2>Indexing &amp; Abstracting</h2>
          <p>Articles are registered with permanent DOIs and made discoverable through major scholarly services.
          (Sample badges shown for demonstration.)</p>
          <div className="rule"></div>
        </div>
        <div className="index-row">
          {[['Crossref', 'DOI registration'], ['Google Scholar', 'Full-text indexing'], ['DOAJ', 'Open-access directory'],
            ['ORCID', 'Author identification'], ['CC BY 4.0', 'Open licence']].map(([n, s]) => (
            <div key={n} className="index-badge"><div className="b-name">{n}</div><div className="b-sub">{s}</div></div>
          ))}
        </div>
        <div className="stats stats-4">
          <div className="stat gold"><div className="num tabular-nums">3.42</div><div className="lbl">CiteScore (sample)</div></div>
          <div className="stat teal"><div className="num tabular-nums">1,284</div><div className="lbl">Citations in 2026</div></div>
          <div className="stat teal"><div className="num tabular-nums">92k</div><div className="lbl">Article downloads / year</div></div>
          <div className="stat gold"><div className="num tabular-nums">38</div><div className="lbl">Countries of authors</div></div>
        </div>
      </div></section>

      <section id="guidelines"><div className="wrap">
        <div className="sec-head">
          <div className="kicker">For Authors</div>
          <h2>Author Guidelines</h2>
          <p>Everything you need before submitting. Manuscripts are submitted online through the author dashboard.</p>
          <div className="rule"></div>
        </div>
        <div className="two-col">
          <div className="panel">
            <ol className="guide">
              <li><b>Originality:</b> manuscripts must be original, unpublished work and not under review elsewhere.</li>
              <li><b>Format:</b> A4, single column, 11pt serif, 1.5 line spacing; maximum 8,000 words including references.</li>
              <li><b>Structure:</b> title, abstract (150–250 words), 3–6 keywords, introduction, methods, results, discussion, conclusion, references.</li>
              <li><b>References:</b> APA 7th edition style, with DOIs where available.</li>
              <li><b>Figures &amp; tables:</b> minimum 300 dpi, numbered and cited in the text.</li>
              <li><b>Ethics:</b> declare funding, conflicts of interest and ethics approval where applicable.</li>
              <li><b>Review:</b> double-blind peer review by at least two independent reviewers; first decision within 6–8 weeks.</li>
            </ol>
            <div className="note"><b>Article processing charge:</b> none for the current volume. Accepted articles are
            published open access under a CC BY 4.0 licence with a permanent Crossref DOI.</div>
          </div>
          <div className="panel">
            <h3 className="serif panel-title">How submission works</h3>
            <ol className="guide">
              <li><b>Create account / login</b> as an author.</li>
              <li><b>Complete the 4-step wizard:</b> article details, authors &amp; affiliations, file upload, review &amp; submit.</li>
              <li><b>Track your manuscript</b> live: screening → peer review → revision → decision.</li>
              <li><b>Respond to reviewers</b> and upload the revised version from your dashboard.</li>
              <li><b>Publication:</b> accepted articles appear in an issue with DOI and PDF galley.</li>
            </ol>
            <button type="button" className="btn btn-gold mt-18" onClick={goSubmit}>Open Submission Wizard</button>
          </div>
        </div>
      </div></section>

      <section id="board" className="section-band"><div className="wrap">
        <div className="sec-head">
          <div className="kicker">Editorial Board</div>
          <h2>Meet Our Editors</h2>
          <p>Sample board members shown for demonstration — a live journal would list its real editors here.</p>
          <div className="rule"></div>
        </div>
        <div className="board-grid">
          {[['AR', 'av1', 'Prof. Dr. A. Rahman', 'Editor-in-Chief', 'Dept. of Computer Science, Sample University'],
            ['SK', 'av2', 'Prof. Dr. S. Karim', 'Associate Editor — Engineering', 'Dept. of Electrical Engineering, Sample Institute of Technology'],
            ['NH', 'av3', 'Dr. N. Hasan', 'Associate Editor — Life Science', 'Dept. of Biotechnology, Sample Medical College'],
            ['FT', 'av4', 'Dr. F. Tanvir', 'Managing Editor', 'Editorial Office, Journal of Science & Technology']].map(([ini, av, name, role, aff]) => (
            <div key={name} className="editor-card">
              <div className={`avatar ${av}`}>{ini}</div><h3>{name}</h3>
              <div className="role">{role}</div><div className="aff">{aff}</div>
            </div>
          ))}
        </div>
      </div></section>

      <section id="policies"><div className="wrap">
        <div className="sec-head">
          <div className="kicker">Trust &amp; Quality</div>
          <h2>Ethics &amp; Policies</h2>
          <p>Clear editorial policies protect authors, reviewers and readers.</p>
          <div className="rule"></div>
        </div>
        <div className="ethics-grid">
          {[['🛡️', 'Plagiarism Screening', 'Every submission is similarity-checked before review. Manuscripts above the threshold are returned to authors or rejected.'],
            ['👁️', 'Double-Blind Review', 'Author and reviewer identities are hidden from each other. At least two independent expert reviews inform every decision.'],
            ['⚖️', 'Publication Ethics', 'We follow COPE guidance on authorship, conflicts of interest, corrections and retractions, with a clear appeals process.'],
            ['🔓', 'Open Access & APC', 'All articles are free to read under CC BY 4.0. There is currently no article processing charge; any future APC will be announced in advance.'],
            ['🗄️', 'Archiving & DOIs', 'Published articles receive permanent Crossref DOIs and are preserved in long-term digital archives.'],
            ['🤖', 'AI Use Policy', 'Authors must disclose AI-assisted writing or analysis. AI tools cannot be listed as authors; humans remain responsible for the work.']].map(([ic, t, d]) => (
            <div key={t} className="ethic"><div className="ic">{ic}</div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div></section>

      <section id="faq" className="section-band">
        <div className="wrap faq-wrap">
          <div className="sec-head">
            <div className="kicker">Questions</div>
            <h2>Frequently Asked Questions</h2>
            <div className="rule"></div>
          </div>
          {FAQS.map(([q, a], i) => (
            <div key={q} className={'faq-item' + (openFaq === i ? ' open' : '')}>
              <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                <span>{q}</span><span>{openFaq === i ? '−' : '+'}</span>
              </button>
              <div className="faq-body">{a}</div>
            </div>
          ))}
          <p className="center mt-26">
            <Link href="/archives" className="btn btn-outline">Browse Archives →</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
