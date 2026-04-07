import { motion } from 'framer-motion'
import { easePremium } from './motion.js'

const nav = [
  { href: '#mission', label: 'Миссия' },
  { href: '#timeline', label: 'Хронология' },
  { href: '#legacy', label: 'Значение' },
  { href: '#gallery', label: 'Галерея' },
]

export default function Header() {
  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: easePremium, delay: 0.35 }}
    >
      <div className="pointer-events-auto mx-auto max-w-6xl px-4 pt-5">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <a
              href="#top"
              className="focus-ring inline-flex items-center gap-2 rounded-xl px-2 py-1 text-[11px] font-semibold tracking-[0.22em] text-white/80"
            >
              ВОСТОК‑1
            </a>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Разделы">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="focus-ring rounded-full px-3 py-2 text-xs font-medium tracking-wide text-white/65 hover:bg-white/5 hover:text-white/90 motion-reduce:transition-none"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="md:hidden">
              <a
                href="#mission"
                className="focus-ring rounded-full px-3 py-2 text-xs font-medium tracking-wide text-white/70 hover:bg-white/5 hover:text-white/90"
              >
                Миссия
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

