import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-white">Lost in space</h1>
      <p className="mt-4 text-slate-400">That page does not exist.</p>
      <Link to="/" className="mt-8 inline-block text-sky-400 hover:underline">
        Return home
      </Link>
    </div>
  )
}
