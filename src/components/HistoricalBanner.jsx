import FadeIn from './FadeIn.jsx'

export default function HistoricalBanner() {
  return (
    <section className="relative overflow-hidden py-14 md:py-16">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/hero/earth-horizon.jpg"
          alt=""
          className="h-full w-full object-cover opacity-55 saturate-[1.05] contrast-[1.05]"
          loading="lazy"
        />
        <div className="stars absolute inset-0 opacity-[0.45] mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgb(var(--color-background))]/10 via-black/55 to-[rgb(var(--color-background))]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-transparent to-black/65" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <FadeIn className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/4 px-6 py-10 shadow-[var(--shadow-lg)] backdrop-blur-md md:px-10">
          <p className="text-[11px] font-medium tracking-[0.24em] text-white/60">ИСТОРИЧЕСКИЙ МОМЕНТ</p>
          <p className="mt-4 text-pretty text-base leading-7 text-white/78 md:text-lg">
            12 апреля 1961 года человечество впервые услышало подтверждение: орбита достижима.
            «Восток‑1» стал не просто полётом — он стал переходом от мечты к инженерной реальности.
          </p>
          <div className="mt-6 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
          <p className="mt-4 text-[11px] font-medium tracking-[0.2em] text-white/55">
            Документальная эпоха • Архивная оптика • Сдержанная подача
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

