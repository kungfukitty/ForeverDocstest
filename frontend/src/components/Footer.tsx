import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-10 grid md:grid-cols-3 gap-6 text-sm text-muted">
        <div>
          <div className="font-semibold text-ink">ForeverDocs</div>
          <p className="mt-2">Safeguarding wills, deeds, and insurance—built for our families.</p>
        </div>
        <div className="grid gap-2">
          <Link to="/waitlist" className="link">Waitlist</Link>
          <Link to="/ambassador" className="link">Ambassador</Link>
          <Link to="/sponsor" className="link">Sponsor</Link>
        </div>
        <div className="grid gap-2">
          <a className="link" href="mailto:racchellkellogg@yahoo.com">Contact</a>
          <a className="link" href="https://www.foreverdocs.org/" target="_blank" rel="noreferrer">foreverdocs.org</a>
        </div>
      </div>
      <div className="text-center text-xs text-muted pb-8">© {new Date().getFullYear()} ForeverDocs</div>
    </footer>
  )
}
