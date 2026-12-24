import Link from 'next/link';

export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="foot-grid foot-grid-4">
        <div>
          <h4>Journal of Science &amp; Technology</h4>
          <p>An international peer-reviewed, open-access journal publishing research in science,
          engineering and technology since 2015. Published twice a year (June &amp; December).</p>
          <p className="mt-18">ISSN 0000-0000 (Print) · ISSN 0000-0001 (Online)<br />
          Publisher: Sample Academic Press (placeholder)</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/#current-issue">Current Issue</Link>
          <Link href="/archives">Archives</Link>
          <Link href="/#subjects">Browse by Subject</Link>
          <Link href="/#board">Editorial Board</Link>
          <Link href="/login">Login</Link>
        </div>
        <div>
          <h4>Information</h4>
          <Link href="/#guidelines">For Authors</Link>
          <Link href="/#current-issue">For Readers</Link>
          <Link href="/archives">For Librarians</Link>
          <Link href="/#policies">Ethics &amp; Policies</Link>
          <Link href="/#indexing">Indexing &amp; Abstracting</Link>
          <Link href="/#faq">FAQ</Link>
        </div>
        <div>
          <h4>Contact (placeholder)</h4>
          <p>Editorial Office<br />Journal of Science &amp; Technology<br />
          Email: editor@example-journal.org<br />Phone: +880 1XXX-XXXXXX<br />Sylhet, Bangladesh</p>
          <p className="mt-18">No article processing charge for the current volume.
          Articles are open access under CC BY 4.0.</p>
        </div>
      </div>
      <div className="foot-base">
        <span>© 2026 Journal of Science &amp; Technology. Sample content for demonstration only.</span>
        <span className="credit">Demo built by Santosh Saha · Next.js + NestJS</span>
      </div>
    </div></footer>
  );
}
