import FadeIn from './FadeIn.jsx'
import SectionHeader from './SectionHeader.jsx'

const chips = ['1934 — рождение', 'Лётчик ВВС', 'Отряд космонавтов (1960)', 'Полёт: 12 апреля 1961', 'Символ мировой космической эпохи']

export default function GagarinBio() {
  return (
    <section id="gagarin" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-14 md:pb-16">
      <SectionHeader
        title="Юрий Гагарин"
        description="Краткая биография первого человека в космосе."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-stretch">
        <FadeIn className="md:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 shadow-[var(--shadow-lg)] backdrop-blur-md">
            <img
              src="/exhibits/gagarin.jpg"
              alt="Юрий Гагарин"
              className="h-full w-full object-cover opacity-95"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/55" />
          </div>
        </FadeIn>

        <FadeIn className="md:col-span-7">
          <div className="h-full rounded-3xl border border-white/10 bg-white/4 p-6 shadow-[var(--shadow-lg)] backdrop-blur-md md:p-8">
            <p className="text-pretty text-sm leading-7 text-white/72 md:text-base">
              Юрий Алексеевич Гагарин родился в 1934 году. Путь в авиацию привёл его к строгой школе
              дисциплины и ответственности, где ценится спокойствие в сложных условиях. В 1960 году
              он вошёл в первый отряд космонавтов — группу людей, для которых космос был не мечтой, а
              задачей с регламентом, рисками и точными расчётами.
            </p>
            <p className="mt-4 text-pretty text-sm leading-7 text-white/72 md:text-base">
              Его выбор первым был не случайностью и не театром: сочетание подготовки, устойчивости,
              ясной коммуникации и способности работать в системе сделало его идеальной фигурой для
              миссии, где любая ошибка могла стать последней. Полёт «Восток‑1» превратил Гагарина в
              международный символ начала космической эпохи — спокойный, человеческий и очень
              современный образ будущего.
            </p>

            <div className="mt-7 grid gap-3 md:grid-cols-2">
              {[
                ['Дата рождения', '9 марта 1934'],
                ['Происхождение', 'Смоленская область'],
                ['Путь в авиацию', 'Лётная школа и служба'],
                ['Отряд космонавтов', '1960'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">{k}</p>
                  <p className="mt-2 text-sm font-semibold text-white/80">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-white/65"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

