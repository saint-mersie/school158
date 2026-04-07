import { motion } from 'framer-motion'
import { easePremium, stagger, card } from './motion.js'

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[92svh] overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/hero/earth-horizon.jpg"
          alt=""
          className="h-full w-full object-cover saturate-[1.08] contrast-[1.07]"
          loading="eager"
        />
        <div className="stars absolute inset-0 opacity-[0.55] mix-blend-screen" />

        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_20%,rgba(180,220,255,0.10)_0%,rgba(0,0,0,0)_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_88%,rgba(140,200,255,0.12)_0%,rgba(0,0,0,0)_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-[rgb(var(--color-background))]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/55" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-24 sm:pt-28 md:pb-20 md:pt-32">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          animate="show"
          variants={stagger}
        >
          <motion.p variants={card} className="text-[11px] font-medium tracking-[0.25em] text-white/65">
            12 апреля 1961
          </motion.p>

          <motion.h1
            variants={card}
            className="mt-4 text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl md:text-6xl"
          >
            Добро пожаловать домой, землянин
          </motion.h1>

          <motion.p
            variants={card}
            className="mx-auto mt-5 max-w-2xl text-pretty text-sm leading-6 text-white/72 md:text-base md:leading-7"
          >
            Первый полёт человека в космос, изменивший историю человечества
          </motion.p>

          <motion.div variants={card} className="mx-auto mt-8 w-full max-w-xl">
            <div className="rounded-2xl border border-white/12 bg-white/6 px-4 py-3 shadow-[var(--shadow-md)] backdrop-blur-md">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-white/55 shadow-[0_0_0_6px_rgba(255,255,255,0.06)]" />
                  <a
                    href="https://saint-mersie.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring rounded-md px-1 text-[11px] font-medium tracking-[0.18em] text-white/70 hover:text-white/90"
                  >
                    Design by Saint Mersie
                  </a>
                </div>

                <div className="rounded-xl border border-white/14 bg-white/5 p-2 shadow-[var(--shadow-sm)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="-19 -19 598 598"
                    className="h-6 w-6 text-white/80 sm:h-6 sm:w-6"
                    aria-label="Saint Mersie logo"
                    role="img"
                  >
                    <g transform="translate(280 280) scale(1.068) translate(-280 -280)">
                      <rect
                        x="0.5"
                        y="0.5"
                        width="559"
                        height="559"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                      />
                    </g>
                    <g fill="currentColor" transform="translate(280 280) scale(0.5) translate(-280 -280)">
                      <rect x="250" y="20" width="60" height="520" />
                      <rect x="20" y="250" width="520" height="60" />
                      <rect x="185" y="20" width="190" height="35" />
                      <rect x="185" y="505" width="190" height="35" />
                      <rect x="20" y="185" width="35" height="190" />
                      <rect x="505" y="185" width="35" height="190" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            <motion.p
              variants={card}
              className="mt-4 text-[11px] font-medium tracking-[0.2em] text-white/55"
            >
              Юрий Гагарин • «Восток‑1» • 108 минут
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[rgb(var(--color-background))]" />
    </section>
  )
}

