import { useEffect } from 'react'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found — Phoenix Engineers' }, [])
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center bg-cream px-6 py-24 text-center">
      <p className="font-display text-7xl font-bold text-ember">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-graphite">This page doesn't exist.</h1>
      <p className="mt-3 max-w-sm text-warmgrey">The link may be old — everything on the site is reachable from the homepage.</p>
      <Button as="link" to="/" className="mt-8">Back to home</Button>
    </section>
  )
}
