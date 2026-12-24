import Link from 'next/link';

export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="foot-grid">
        <div>
          <h4>Journal of Science &amp; Technology</h4>
          <p>An international peer-reviewed, open-access journal publishing research in science,
          engineering and technology since 2015.</p>
          <p style={{ marginTop: 10 }}>ISSN 0000-0000 (Print) · ISSN 0000-0001 (Online)</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/#current-issue">Current Issue</Link>
          <Link href="/archives">Archives</Link>
          <Link href="/#guidelines">Author Guidelines</Link>
          <Link href="/#board">Editorial Board</Link>
          <Link href="/#policies">Ethics &amp; Policies</Link>
          <Link href="/login">Login</Link>
        </div>
        <div>
          <h4>Contact (placeholder)</h4>
          <p>Editorial Office<br />Journal of Science &amp; Technology<br />
          Email: editor@example-journal.org<br />Phone: +880 1XXX-XXXXXX<br />Sylhet, Bangladesh</p>
        </div>
      </div>
      <div className="foot-base">
        <span>© 2026 Journal of Science &amp; Technology. Sample content for demonstration only.</span>
        <span className="credit">Demo built by Santosh Saha · Next.js + NestJS</span>
      </div>
    </div></footer>
  );
}
