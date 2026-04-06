/**
 * Site footer — compact legal / attribution strip.
 */
export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-slate-950/50 py-8 text-center text-sm text-slate-500">
      <p>
        Built for learning — NASA data when configured; planets may use demo content when the CMS is offline.
      </p>
      <p className="mt-2">© {new Date().getFullYear()} Cosmic Academy</p>
    </footer>
  )
}
