import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function NotFound() {
  return (
    <PageTransition className="pt-32 pb-32 flex flex-col items-center justify-center text-center px-4">
      <p className="font-display text-7xl font-bold text-gradient mb-4">404</p>
      <h1 className="font-display text-2xl font-semibold mb-3">This scene doesn't exist.</h1>
      <p className="text-muted max-w-sm mb-8">
        The page you're looking for may have been moved, deleted, or never existed in this universe.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent/90 px-6 py-3 text-sm font-semibold transition-colors shadow-glow"
      >
        <Compass size={16} /> Back to Home
      </Link>
    </PageTransition>
  )
}
