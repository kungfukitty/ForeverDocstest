import { Link, NavLink } from 'react-router-dom'

export default function Header(){
  const nav = [
    { to: '/waitlist', label: 'Waitlist' },
    { to: '/ambassador', label: 'Ambassador' },
    { to: '/sponsor', label: 'Sponsor' },
    { to: '/church-outreach', label: 'Church Outreach' },
    { to: '/launch-checklist', label: 'Launch Checklist' },
  ]
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-carbon/70 border-b border-white/10">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold">ForeverDocs</Link>
        <nav className="flex gap-4 whitespace-nowrap overflow-x-auto">
          {nav.map(n => (
            <NavLink key={n.to} to={n.to}
              className={({isActive})=> 'px-3 py-1 rounded-full ' + (isActive ? 'bg-ink text-black' : 'text-ink hover:bg-panel')}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
