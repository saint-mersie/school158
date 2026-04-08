import { motion } from 'framer-motion'
import { card, easePremium, stagger } from './motion.js'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[rgb(var(--color-background))]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="stars absolute inset-0 opacity-[0.22]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_50%_0%,rgba(120,210,255,0.08)_0%,rgba(0,0,0,0)_60%)]" />
      </div>

      <motion.div
        className="mx-auto max-w-6xl px-4 py-14 md:py-16"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.22 }}
        variants={stagger}
      >
        <div className="grid gap-10 text-center md:grid-cols-12 md:items-start md:text-left">
          <motion.div variants={card} className="md:col-span-4">
            <a
              href="https://saint-mersie.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex w-full flex-col items-center gap-4 rounded-3xl sm:flex-row sm:items-start"
              aria-label="Saint Mersie — перейти на сайт автора"
            >
              <div className="rounded-2xl border border-white/12 bg-white/5 p-3 shadow-[var(--shadow-md)] backdrop-blur-md transition-colors hover:bg-white/6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-19 -19 598 598"
                  className="h-12 w-12 shrink-0 text-white"
                  aria-hidden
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
              </div>

              <div className="text-center sm:text-left">
                <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">DESIGN BY</p>
                <p
                  className="mt-2 break-words optimus-signature text-2xl font-semibold tracking-[0.18em] text-white drop-shadow-[0_0_18px_rgba(140,200,255,0.20)] sm:text-3xl sm:tracking-[0.22em] md:text-4xl"
                  style={{ fontWeight: 600 }}
                >
                  SAINT MERSIE
                </p>
              </div>
            </a>
          </motion.div>

          <motion.div variants={card} className="md:col-span-4 md:text-center">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60">ВОСТОК‑1</p>
            <p className="mt-3 text-sm leading-6 text-white/72">
              Первый полёт человека в космос
              <span className="mx-2 text-white/25">•</span>
              12 апреля 1961
            </p>
            <p className="mt-6 text-[11px] font-medium tracking-[0.2em] text-white/50">
              Made for School №158
            </p>
          </motion.div>

          <motion.div variants={card} className="text-center md:col-span-4 md:text-right">
            <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">DIGITAL ARCHIVE</p>
            <div className="mt-4 space-y-2 text-sm leading-6 text-white/70">
              <p>Space heritage</p>
              <p>Yuri Gagarin mission</p>
              <p>Curated collection</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={card}
          className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center md:flex-row md:justify-between md:text-left"
          transition={{ duration: 1.0, ease: easePremium }}
        >
          <p className="text-xs tracking-wide text-white/55">© Saint Mersie</p>
          <p className="text-xs tracking-wide text-white/50">Rise as the Saint</p>
        </motion.div>
      </motion.div>
    </footer>
  )
}

