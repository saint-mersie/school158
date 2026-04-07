import FadeIn from './FadeIn.jsx'

const items = [
  {
    title: 'Подготовка к запуску',
    text: 'Финальные проверки систем корабля и скафандра, медицинский контроль и доклады готовности.',
  },
  {
    title: 'Старт с Байконура',
    text: 'Пуск ракеты‑носителя, выход на траекторию и набор высоты — первые минуты, определившие исход миссии.',
  },
  {
    title: 'Первый виток вокруг Земли',
    text: 'Орбитальный полёт, связь с Землёй и контроль параметров корабля на фоне беспрецедентного эксперимента.',
  },
  {
    title: 'Возвращение и посадка',
    text: 'Торможение, прохождение плотных слоёв атмосферы и благополучное завершение полёта.',
  },
  {
    title: 'Мировая реакция на полёт',
    text: 'Новость мгновенно облетела планету и стала точкой отсчёта для новой эры пилотируемой космонавтики.',
  },
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 pt-4 md:pb-20"
    >
      <FadeIn className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
          Хронология полёта
        </h2>
      </FadeIn>

      <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-2" />
        <FadeIn className="md:col-span-8">
          <ol className="relative space-y-4">
            <div className="pointer-events-none absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-white/18 via-white/8 to-transparent md:block" />
            {items.map((it, idx) => (
              <li
                key={it.title}
                className="group grid gap-4 rounded-2xl border border-white/10 bg-white/4 p-5 shadow-[var(--shadow-sm)] backdrop-blur-md transition-colors hover:bg-white/6 md:grid-cols-[44px_1fr]"
              >
                <div className="hidden md:flex md:items-start md:justify-center">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/6 text-xs font-semibold text-white/75 shadow-[var(--shadow-sm)]">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                </div>
                <div>
                  <h3 className="text-pretty text-base font-semibold tracking-[-0.01em] text-white md:text-lg">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-6 text-white/68">{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </FadeIn>
        <div className="md:col-span-2" />
      </div>
    </section>
  )
}

