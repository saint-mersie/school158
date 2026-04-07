import FadeIn from './FadeIn.jsx'

export default function LegacySection() {
  return (
    <section
      id="legacy"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 md:pb-20"
    >
      <div className="grid gap-6 md:grid-cols-12 md:items-stretch">
        <FadeIn className="md:col-span-6">
          <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
            Почему этот полёт изменил мир
          </h2>
          <p className="mt-4 text-pretty text-sm leading-7 text-white/70 md:text-base">
            Полёт Юрия Гагарина стал доказательством того, что человек способен работать и выживать за
            пределами атмосферы Земли. Он закрепил практическую ценность космической науки, ускорил
            развитие технологий и открыл путь будущим пилотируемым программам — от орбитальных станций
            до межпланетных проектов.
          </p>

          <div className="mt-7 grid gap-3">
            {[
              'Первая подтверждённая орбитальная миссия с человеком на борту',
              'Поворотная точка для инженерии, связи и медицины',
              'Начало глобальной космической эпохи в массовом сознании',
            ].map((t) => (
              <div
                key={t}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/4 px-4 py-3 backdrop-blur-md"
              >
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60 shadow-[0_0_0_8px_rgba(255,255,255,0.06)]" />
                <p className="text-sm leading-6 text-white/68">{t}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="md:col-span-6">
          <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/4 shadow-[var(--shadow-lg)] backdrop-blur-md">
            <div className="pointer-events-none absolute inset-0">
              <img
                src="/hero/earth-horizon.jpg"
                alt=""
                className="h-full w-full object-cover opacity-70 saturate-[1.05] contrast-[1.08]"
                loading="lazy"
              />
              <div className="stars absolute inset-0 opacity-[0.45] mix-blend-screen" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-[rgb(var(--color-background))]" />
            </div>

            <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
              <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">
                НАСЛЕДИЕ МИССИИ
              </p>
              <p className="mt-3 max-w-md text-pretty text-sm leading-6 text-white/72">
                «Восток‑1» стал рубежом, после которого космос перестал быть только теорией — и стал
                частью реальной истории людей.
              </p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
              <p className="mt-4 text-[11px] font-medium tracking-[0.2em] text-white/55">
                12 апреля 1961 • Один виток • 108 минут
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

