import FadeIn from './FadeIn.jsx'

export default function QuoteSection() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 md:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="stars absolute inset-0 opacity-[0.35]" />
        <div className="absolute inset-0 bg-[radial-gradient(85%_85%_at_50%_25%,rgba(160,220,255,0.10)_0%,rgba(0,0,0,0)_58%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgb(var(--color-background))]/10 to-[rgb(var(--color-background))]" />
      </div>

      <FadeIn className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/4 px-6 py-12 text-center shadow-[var(--shadow-lg)] backdrop-blur-md md:px-10 md:py-16">
        <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">ЦИТАТА</p>
        <blockquote className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-white md:text-6xl">
          «Поехали!»
        </blockquote>
        <p className="mt-6 text-sm font-medium tracking-[0.2em] text-white/60 md:text-base">
          Юрий Гагарин
        </p>
      </FadeIn>
    </section>
  )
}

