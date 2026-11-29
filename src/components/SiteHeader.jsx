const links = [
  { page: 'dashboard', label: 'Dashboard' },
  { page: 'tasks', label: 'Tasks' },
  { page: 'about', label: 'About' },
  { page: 'contact', label: 'Contact' },
]

export default function SiteHeader({ route, status, statusLabel }) {
  return (
    <header className="hero">
      <a className="brand" href="#/dashboard" aria-label="TaskBoard home">
        <span className="logo">TB</span>
        <div>
          <h1>TaskBoard</h1>
          <p>Full stack task manager</p>
        </div>
      </a>

      <nav className="page-nav" aria-label="Primary pages">
        {links.map(({ page, label }) => (
          <a
            key={page}
            href={`#/${page}`}
            className={route === page ? 'is-active' : ''}
            aria-current={route === page ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>

      <span className={`status ${status}`}><span className="dot" />{statusLabel}</span>
    </header>
  )
}
