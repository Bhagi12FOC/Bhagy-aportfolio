import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-6">
      <div className="mx-auto flex max-w-content flex-col items-center gap-2 px-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <p className="text-xs text-slate-500">
          © 2026 RM Bhagya Pahansara Sadip Bandara. All rights reserved.
        </p>
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          Built with discipline and innovation
          <Heart size={12} className="fill-purple-500 text-purple-500" aria-hidden="true" />
        </p>
      </div>
    </footer>
  )
}
