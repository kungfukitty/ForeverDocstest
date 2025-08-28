export default function Sponsor(){
  return (
    <section className="grid gap-6">
      <h2 className="text-3xl font-bold">Sponsor a Family</h2>
      <p className="text-muted">Fund document prep & vault setup for families at risk of losing property due to missing paperwork.</p>
      <div className="card p-0">
        <div className="p-6">
          <p className="text-sm text-muted">If you have a live sponsor Google Form, replace the URL in <code>src/pages/Sponsor.tsx</code>.</p>
        </div>
        <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSd_dummy_sponsor/viewform?embedded=true" width="100%" height="1100" frameBorder="0" marginHeight="0" marginWidth="0">Loading…</iframe>
      </div>
    </section>
  )
}
