import FadeIn from './FadeIn.jsx'

const cards = [
  {
    title: 'Старт миссии',
    text: 'Запуск корабля «Восток‑1» с Байконура стал началом одного из важнейших событий XX века.',
    accent: 'from-[rgba(80,140,255,0.18)] via-transparent to-transparent',
  },
  {
    title: '108 минут в космосе',
    text: 'Полёт Гагарина длился 108 минут: один виток вокруг Земли и возвращение, вошедшее в мировую историю.',
    accent: 'from-[rgba(120,210,255,0.14)] via-transparent to-transparent',
  },
  {
    title: 'Символ новой эпохи',
    text: 'Юрий Гагарин стал не только героем своей страны, но и всемирным символом начала космической эры.',
    accent: 'from-[rgba(160,120,255,0.12)] via-transparent to-transparent',
  },
]

function Card({ title, text, accent }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[var(--shadow-md)] backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none">
      <div className="pointer-events-none absolute inset-0">
        <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
        <div className="stars absolute inset-0 opacity-[0.35]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/55" />
      </div>

      <div className="relative p-6 md:p-7">
        <h3 className="text-pretty text-lg font-semibold tracking-[-0.01em] text-white md:text-xl">
          {title}
        </h3>
        <p className="mt-3 text-pretty text-sm leading-6 text-white/70">{text}</p>
        <div className="mt-6 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
        <p className="mt-4 text-[11px] font-medium tracking-[0.18em] text-white/50">
          «Восток‑1» • 12 апреля 1961
        </p>
      </div>
    </article>
  )
}

export default function CardsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14 md:pb-16">
      <FadeIn className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <Card key={c.title} {...c} />
        ))}
      </FadeIn>
    </section>
  )
}

