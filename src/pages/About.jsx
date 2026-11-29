import { navigate } from '../useHashRoute.js'

const cards = [
  {
    title: 'React + Vite frontend',
    text: 'Four pages share one API data source through a small hash-based router. No routing library is required.',
  },
  {
    title: 'Express API',
    text: 'REST endpoints create, read, update, and delete tasks. The same Express app runs locally and as a Render Web Service.',
  },
  {
    title: 'Two hosted projects',
    text: 'Vercel serves the React pages while Render hosts the API at a separate public URL configured through VITE_API_URL.',
  },
]

export default function About() {
  return (
    <main className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">About</p>
          <h2>A small full-stack project with a clear split</h2>
          <p className="intro-copy">TaskBoard was built for Assessment 2 as a separate project from the Wanderly frontend.</p>
        </div>
      </section>

      <section className="info-grid">
        {cards.map((card) => (
          <article className="panel info-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section className="panel note-panel">
        <h3>Data behaviour</h3>
        <p>Tasks are kept in server memory for this assessment, so the list resets when the API restarts. The frontend reports an API error instead of showing fake data.</p>
        <button className="text-btn" type="button" onClick={() => navigate('tasks')}>Try the task manager</button>
      </section>
    </main>
  )
}
