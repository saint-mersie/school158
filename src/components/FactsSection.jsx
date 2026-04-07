import FadeIn from './FadeIn.jsx'

const facts = [
  {
    title: '108 минут',
    text: 'Длительность полёта «Восток‑1»: время, за которое теория стала практикой.',
  },
  {
    title: 'Один виток',
    text: 'Полёт включал один полный оборот вокруг Земли — и этого хватило, чтобы открыть эпоху.',
  },
  {
    title: '«Поехали!»',
    text: 'Короткая фраза перед стартом стала эмоциональной подписью к научно‑инженерному событию.',
  },
  {
    title: 'Автоматический режим',
    text: 'Корабль был рассчитан на автономное управление: безопасность первых полётов строилась на автоматике.',
  },
  {
    title: 'Катапультирование',
    text: 'Перед приземлением космонавт покидал аппарат и спускался отдельно на парашюте — это часть конструкции миссии.',
  },
  {
    title: 'Реакция мира',
    text: 'Новость мгновенно стала глобальной: первые полосы, радиосводки, заявления и поздравления.',
  },
]

function FactCard({ title, text }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/4 px-5 py-5 shadow-[var(--shadow-sm)] backdrop-blur-md transition-colors hover:bg-white/6">
      <h3 className="text-pretty text-base font-semibold tracking-[-0.01em] text-white">{title}</h3>
      <p className="mt-2 text-pretty text-sm leading-6 text-white/70">{text}</p>
    </article>
  )
}

export default function FactsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 md:pb-20">
      <FadeIn className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
          Интересные факты
        </h2>
        <p className="mt-4 text-pretty text-sm leading-6 text-white/70 md:text-base">
          Короткие, но важные детали, которые добавляют объём к легенде и делают миссию ближе.
        </p>
      </FadeIn>

      <FadeIn className="mt-10 grid gap-4 md:grid-cols-3">
        {facts.map((f) => (
          <FactCard key={f.title} {...f} />
        ))}
      </FadeIn>
    </section>
  )
}

