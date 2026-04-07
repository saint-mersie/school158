import FadeIn from './FadeIn.jsx'

export default function Intro() {
  return (
    <section
      id="mission"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 pb-10 pt-14 md:pb-14 md:pt-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_0%,rgba(80,140,255,0.10)_0%,rgba(0,0,0,0)_60%)]" />
      </div>

      <FadeIn className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
          Что произошло 12 апреля 1961 года?
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-pretty text-sm leading-6 text-white/70 md:text-base md:leading-7">
          Юрий Гагарин на корабле «Восток‑1» стал первым человеком в космосе, совершив орбитальный
          полёт вокруг Земли. Эта миссия открыла новую эпоху в истории науки, техники и всего
          человечества.
        </p>
      </FadeIn>
    </section>
  )
}

