export default function Home(){
  return (
    <section className="grid gap-6">
      <div className="card">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Protect Black family wealth with airtight paperwork</h1>
        <p className="text-muted text-lg">Wills. Deeds. Insurance. One clean, secure, shareable vault—so no court or developer can steal legacy with “missing documents.”</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/waitlist" className="btn">Join the Waitlist</a>
          <a href="/sponsor" className="btn-secondary">Sponsor a Family</a>
        </div>
      </div>

      <div className="card grid md:grid-cols-3 gap-6">
        <div><h3 className="font-semibold text-xl mb-2">The Problem</h3><p className="text-muted">Heirs’ property and lost paperwork enable forced sales—quiet, legal theft of Black-owned land and homes.</p></div>
        <div><h3 className="font-semibold text-xl mb-2">Our Solution</h3><p className="text-muted">A simple digital vault + community partners. Documents stored, shared, and verified when it matters.</p></div>
        <div><h3 className="font-semibold text-xl mb-2">Impact</h3><p className="text-muted">Prevent avoidable probate chaos, keep properties in families, and protect intergenerational wealth.</p></div>
      </div>
    </section>
  )
}
