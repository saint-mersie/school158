import { motion } from 'framer-motion'
import { easePremium } from './motion.js'

const nav = [
  { href: '#top', label: 'Главная' },
  { href: '#mission', label: 'Миссия' },
  { href: '#timeline', label: 'Хронология' },
  { href: '#legacy', label: 'Значение' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#artifacts', label: 'Экспонаты' },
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
              href="https://saint-mersie.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-3 rounded-xl px-2 py-1 text-[11px] font-semibold tracking-[0.18em] text-white/80 hover:text-white/95"
              aria-label="Made by Saint Mersie — перейти на сайт"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/12 bg-white/5 p-1 shadow-[var(--shadow-sm)] backdrop-blur-md text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-19 -19 598 598"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <g fill="currentColor" transform="translate(280 280) scale(0.72) translate(-280 -280)">
                    <rect x="250" y="20" width="60" height="520" />
                    <rect x="20" y="250" width="520" height="60" />
                    <rect x="185" y="20" width="190" height="35" />
                    <rect x="185" y="505" width="190" height="35" />
                    <rect x="20" y="185" width="35" height="190" />
                    <rect x="505" y="185" width="35" height="190" />
                  </g>
                </svg>
              </span>
              <span className="whitespace-nowrap">Made by Saint Mersie</span>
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

            <nav
              className="flex items-center gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
              aria-label="Разделы"
            >
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="focus-ring shrink-0 rounded-full px-3 py-2 text-xs font-medium tracking-wide text-white/70 hover:bg-white/5 hover:text-white/90"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

