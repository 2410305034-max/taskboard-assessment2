const links = [
  {
    label: 'GitHub repository',
    value: 'Source code and issues',
    href: 'https://github.com/2410305034-max/taskboard-assessment2',
  },
  {
    label: 'API health',
    value: '/api/health on the Render backend',
    href: 'https://taskboard-backend-zum2.onrender.com/api/health',
  },
  {
    label: 'Live application',
    value: 'Open the deployed TaskBoard',
    href: 'https://taskboard-a2.vercel.app',
  },
]

export default function Contact() {
  return (
    <main className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Useful links for this submission</h2>
          <p className="intro-copy">This page does not send messages. It collects the project links that reviewers need.</p>
        </div>
      </section>

      <section className="panel contact-panel">
        <ul className="contact-list">
          {links.map((link) => (
            <li className="contact-item" key={link.label}>
              <div>
                <strong>{link.label}</strong>
                <p>{link.value}</p>
              </div>
              <a href={link.href} target="_blank" rel="noreferrer">Open</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
