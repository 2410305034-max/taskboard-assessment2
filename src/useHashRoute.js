import { useEffect, useState } from 'react'

const pages = ['dashboard', 'tasks', 'about', 'contact']

function readRoute() {
  const value = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return pages.includes(value) ? value : 'dashboard'
}

export default function useHashRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return route
}

export function navigate(page) {
  window.location.hash = `#/${page}`
}
